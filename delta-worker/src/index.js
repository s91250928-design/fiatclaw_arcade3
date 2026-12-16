/* Totum: сборщик покупок/продаж для графика Original.
   Один «вечно живой» объект (Durable Object) держит WebSocket к Hyperliquid, слушает сделки
   самых торгуемых монет и складывает их по минутам: текущий час — в памяти, закрытые часы —
   во встроенную базу SQLite (30 дней), раз в минуту — страховочная копия памяти.
   GET /delta?coin=BTC&i=900&from=...&to=...  →  [[начало свечи, куплено $, продано $, сделок], ...] */
import { DurableObject } from "cloudflare:workers";
import { addTrades, flushHours, checkpoint, restore, prune, query, setup, stats, noteWhales } from "./core.js";

const HL = "https://api.hyperliquid.xyz";
const ALWAYS = ["BTC", "ETH", "SOL", "HYPE"], TOP = 60, KEEP_DAYS = 30;

export class Collector extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.buf = new Map();
    this.notBefore = 0;
    this.dirty = false;
    this.ckAt = Date.now();
    this.seen = new Set();
    this.ws = null;
    this.coins = [];
    this.coinsAt = 0;
    this.prunedAt = 0;
    this.lastMsg = 0;
    this.sql = null;
    this.booted = null;
    this.bootErr = "";
    this.sqlBlockedUntil = 0;
    this.hours = new Map();
    this.oi = Object.create(null);
    this.names = [];
    this.wbook = new Map();
    this.ev = [];
  }
  noteSql(e) {
    const m = String(e?.message || e);
    this.bootErr = m;
    if (/rows read|rows written|spending cap|quota/i.test(m)) {
      this.sql = null;
      this.booted = null;
      this.sqlBlockedUntil = Date.now() + 20 * 60 * 1000;
    }
  }
  boot() {
    if (this.sql || this.sqlBlockedUntil > Date.now()) return Promise.resolve();
    if (!this.booted) this.booted = (async () => {
      const sql = this.ctx.storage.sql;
      setup(sql);
      this.notBefore = restore(sql, this.buf, this.ev);
      this.sql = sql;
      this.bootErr = "";
    })().catch((e) => { this.booted = null; this.noteSql(e); });
    return this.booted;
  }
  async pickCoins() {
    try {
      const r = await fetch(`${HL}/info`, { method: "POST", headers: { "content-type": "application/json" }, body: '{"type":"metaAndAssetCtxs"}' });
      const [meta, ctx] = await r.json();
      this.names = meta.universe.map((u) => u.name);
      for (let k = 0; k < this.names.length; k++) {
        const oi = Number(ctx[k]?.openInterest || 0);
        if (oi > 0) this.oi[this.names[k]] = oi;
      }
      const list = meta.universe.map((u, k) => ({ c: u.name, v: Number(ctx[k]?.dayNtlVlm || 0), d: u.isDelisted })).filter((x) => !x.d).sort((a, b) => b.v - a.v).slice(0, TOP).map((x) => x.c);
      this.coins = [...new Set([...ALWAYS, ...list])];
      this.coinsAt = Date.now();
    } catch {
      this.coins.length || (this.coins = ALWAYS);
    }
  }
  async connect() {
    if (this.ws && this.ws.readyState <= 1 && Date.now() - this.lastMsg < 9e4) return;
    try { this.ws?.close(); } catch {}
    this.ws = null;
    if (!this.coins.length || Date.now() - this.coinsAt > 36e5) await this.pickCoins();
    const r = await fetch(`${HL}/ws`, { headers: { Upgrade: "websocket" } });
    const ws = r.webSocket;
    if (!ws) throw new Error(`нет WebSocket: ${r.status}`);
    ws.accept();
    ws.addEventListener("message", (e) => {
      this.lastMsg = Date.now();
      try {
        const m = JSON.parse(e.data);
        if (m.channel === "assetCtxs") {
          const ctxs = Array.isArray(m.data) ? m.data : m.data?.ctxs;
          if (Array.isArray(ctxs)) for (let k = 0; k < ctxs.length && k < this.names.length; k++) {
            const oi = +ctxs[k]?.openInterest;
            if (oi > 0) this.oi[this.names[k]] = oi;
          }
          return;
        }
        if (m.channel === "trades" && Array.isArray(m.data)) {
          for (const t of m.data) { const oi = this.oi[t.coin]; if (oi > 0) t.oi = oi; }
          addTrades(this.buf, this.seen, m.data, this.notBefore) && (this.dirty = true);
          noteWhales(this.wbook, this.ev, m.data);
        }
      } catch {}
    });
    const drop = () => this.ws === ws && (this.ws = null);
    ws.addEventListener("close", drop);
    ws.addEventListener("error", drop);
    for (const coin of this.coins) ws.send(JSON.stringify({ method: "subscribe", subscription: { type: "trades", coin } }));
    ws.send(JSON.stringify({ method: "subscribe", subscription: { type: "assetCtxs" } }));
    this.ws = ws;
    this.lastMsg = Date.now();
  }
  async tick() {
    await this.boot();
    const now = Date.now();
    if (this.sql) {
      try {
        const closed = flushHours(this.sql, this.buf, now / 1e3, this.ev);
        if (closed) this.hours.clear();
        if (closed || (this.dirty && now - this.ckAt >= 6e4)) {
          checkpoint(this.sql, this.buf, now, this.ev);
          this.ckAt = now;
          this.dirty = false;
        }
        /* раз в сутки: удаление старых часов читает всю таблицу, почаще упирается в лимит чтений */
        if (now - this.prunedAt > 864e5) {
          prune(this.sql, Math.floor(now / 1e3) - KEEP_DAYS * 86400);
          this.prunedAt = now;
          this.hours.clear();
        }
      } catch (e) { this.noteSql(e); }
    }
    try { this.ws?.readyState === 1 && this.ws.send('{"method":"ping"}'); } catch {}
    await this.connect().catch(() => {});
    try {
      const a = await this.ctx.storage.getAlarm();
      (!a || a < Date.now()) && (await this.ctx.storage.setAlarm(Date.now() + 5e4));
    } catch (e) { this.noteSql(e); }
  }
  async alarm() {
    await this.tick();
    await this.ctx.storage.setAlarm(Date.now() + 5e4);
  }
  async fetch(req) {
    const u = new URL(req.url);
    const empty = { exec: () => ({ toArray: () => [] }) };
    if (u.pathname === "/delta") {
      const coin = u.searchParams.get("coin") || "", i = Number(u.searchParams.get("i") || 60), now = Math.floor(Date.now() / 1e3);
      const from = Number(u.searchParams.get("from") || now - 86400), to = Number(u.searchParams.get("to") || now + 60);
      if (!/^[A-Za-z0-9:@._-]{1,30}$/.test(coin)) return Response.json({ error: "coin" }, { status: 400 });
      const ck = `${coin}|${i}|${from}|${to}`, hit = this.qmem?.get(ck);
      if (hit && hit.exp > Date.now()) return Response.json(hit.body);
      try { await this.boot(); } catch (e) { this.noteSql(e); }
      this.connect().catch(() => {});
      let rows, marks = [];
      try { rows = query(this.sql || empty, this.buf, coin, i, from, to, this.sql ? this.hours : null, marks); }
      catch (e) { this.noteSql(e); marks = []; rows = query(empty, this.buf, coin, i, from, to, null, marks); }
      const seen = new Set(marks.map((e) => `${e[0]}|${e[3]}`));
      for (const e of this.ev) {
        if (e.coin !== coin || e.t < from || e.t >= to) continue;
        const k = `${e.t}|${e.side === "A" ? "A" : "B"}`;
        if (seen.has(k)) continue;
        seen.add(k);
        marks.push([e.t, Math.round(e.usd), e.n, e.side === "A" ? "A" : "B"]);
      }
      const body = { coin, i, rows, marks, tracked: this.coins.includes(coin) };
      (this.qmem ||= new Map()).set(ck, { exp: Date.now() + 6e4, body });
      if (this.qmem.size > 48) this.qmem.delete(this.qmem.keys().next().value);
      return Response.json(body);
    }
    try { await this.tick(); } catch (e) { this.noteSql(e); }
    let st = this.stCache;
    /* полный пересчёт строк тоже раз в сутки. Каждые 10 минут это больше бесплатных 5 млн чтений */
    if (this.sql && (!st || Date.now() - st.at >= 864e5)) {
      try { st = { ...stats(this.sql), at: Date.now() }; this.stCache = st; } catch (e) { this.noteSql(e); }
    }
    st ||= { hourRows: null, since: null };
    const all = [st.since, ...[...this.buf.values()].map((o) => o.t)].filter((x) => x != null);
    return Response.json({ ok: true, coins: this.coins.length, ws: this.ws?.readyState === 1, lastMsgAgo: Math.round((Date.now() - this.lastMsg) / 1e3), memMinutes: this.buf.size, hourRows: st.hourRows, since: all.length ? Math.min(...all) : null, err: this.bootErr || "" });
  }
}

const cors = { "access-control-allow-origin": "*", "access-control-allow-methods": "GET" };
export default {
  async fetch(req, env, ctx) {
    if (req.method !== "GET") return new Response(null, { status: 405, headers: cors });
    const u = new URL(req.url);
    if (!["/delta", "/status"].includes(u.pathname)) return new Response("Totum delta", { headers: cors });
    /* ответ кешируем на минуту — график не будит базу на каждый чих */
    const cache = caches.default, key = new Request(u.toString());
    if (u.pathname === "/delta") { const hit = await cache.match(key); if (hit) return hit; }
    const stub = env.COLLECTOR.get(env.COLLECTOR.idFromName("main"));
    const r = await stub.fetch(req);
    const out = new Response(r.body, { status: r.status, headers: { ...cors, "content-type": "application/json", "cache-control": u.pathname === "/delta" ? "public, max-age=60" : "no-store" } });
    u.pathname === "/delta" && r.ok && ctx.waitUntil(cache.put(key, out.clone()));
    return out;
  },
  /* раз в минуту будим сборщик — если соединение оборвалось, он переподключится */
  async scheduled(ev, env) {
    await env.COLLECTOR.get(env.COLLECTOR.idFromName("main")).fetch("https://do/status");
  },
};
