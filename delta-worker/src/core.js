/* Ядро сборщика: сделки → минутные корзины «куплено / продано / сделок» по каждой монете.
   Отдельно от Cloudflare, чтобы проверять обычными тестами.

   Экономия записей (бесплатный лимит Cloudflare — 100 000 записей в сутки):
   - текущий час живёт в памяти (buf);
   - в базу пишем раз в час: одна строка на монету, внутри все её минуты этого часа;
   - раз в минуту — одна страховочная строка с тем, что в памяти (на случай перезапуска). */
export const MIN = 60, HOUR = 3600;
export function addTrades(buf, seen, trades, notBefore = 0) {
  let n = 0;
  for (const t of trades || []) {
    if (t.time < notBefore) continue; /* уже учтено до перезапуска */
    const id = t.tid ?? `${t.time}|${t.px}|${t.sz}|${t.side}`;
    if (seen.has(id)) continue;
    seen.add(id);
    const m = Math.floor(t.time / 6e4) * MIN, k = `${t.coin}|${m}`, usd = +t.px * +t.sz;
    if (!(usd > 0)) continue;
    const o = buf.get(k) || { coin: t.coin, t: m, b: 0, s: 0, n: 0 };
    t.side === "B" ? (o.b += usd) : (o.s += usd);
    o.n++;
    const oi = +t.oi;
    if (oi > 0) { if (!(o.o0 > 0)) o.o0 = oi; o.o1 = oi; }
    buf.set(k, o);
    n++;
  }
  if (seen.size > 2e5) { const keep = [...seen].slice(-5e4); seen.clear(); keep.forEach((x) => seen.add(x)); }
  return n;
}
export const SCHEMA = [
  /* h — час монеты: d = {"минута_от_начала_часа": [куплено, продано, сделок]} */
  "CREATE TABLE IF NOT EXISTS h (coin TEXT NOT NULL, h INTEGER NOT NULL, d TEXT NOT NULL, PRIMARY KEY (coin, h)) WITHOUT ROWID",
  /* ck — одна страховочная строка: всё, что сейчас в памяти */
  "CREATE TABLE IF NOT EXISTS ck (id INTEGER PRIMARY KEY, at INTEGER NOT NULL, d TEXT NOT NULL)",
];
export function setup(sql) {
  for (const q of SCHEMA) sql.exec(q);
  migrateOld(sql);
}
const hasTable = (sql, name) => sql.exec("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?", name).toArray().length > 0;
/* старая таблица m (одна строка на минуту) → новые часовые строки, порциями, чтобы не уронить сборщик */
function migrateOld(sql) {
  if (!hasTable(sql, "m")) return 0;
  const rows = sql.exec("SELECT coin, t, b, s, n FROM m LIMIT 2000").toArray();
  if (!rows.length) { sql.exec("DROP TABLE m"); return 0; }
  const tmp = new Map();
  for (const r of rows) tmp.set(`${r.coin}|${r.t}`, { coin: r.coin, t: r.t, b: r.b, s: r.s, n: r.n });
  writeHours(sql, tmp, () => true);
  for (const r of rows) sql.exec("DELETE FROM m WHERE coin = ? AND t = ?", r.coin, r.t);
  if (rows.length < 2000) sql.exec("DROP TABLE m");
  return rows.length;
}
/* пишет в базу минуты, для которых pick(час) = true, и убирает их из памяти; уже записанный час дополняется.
   events — точки «крупный счёт»: уезжают в ту же часовую строку, отдельной записи нет. */
function writeHours(sql, buf, pick, events) {
  const groups = new Map();
  for (const [k, o] of buf) {
    const h = Math.floor(o.t / HOUR) * HOUR;
    if (!pick(h)) continue;
    const g = `${o.coin}|${h}`;
    groups.has(g) || groups.set(g, { coin: o.coin, h, list: [] });
    groups.get(g).list.push(o);
    buf.delete(k);
  }
  if (events) {
    const keep = [];
    for (const e of events) {
      const h = Math.floor(e.t / HOUR) * HOUR;
      if (!pick(h)) { keep.push(e); continue; }
      const g = `${e.coin}|${h}`;
      groups.has(g) || groups.set(g, { coin: e.coin, h, list: [] });
      (groups.get(g).ev || (groups.get(g).ev = [])).push([e.t, Math.round(e.usd), e.n, e.side === "A" ? "A" : "B"]);
    }
    events.length = 0;
    for (const e of keep) events.push(e);
  }
  for (const { coin, h, list, ev } of groups.values()) {
    const old = sql.exec("SELECT d FROM h WHERE coin = ? AND h = ?", coin, h).toArray()[0];
    const d = old ? JSON.parse(old.d) : {};
    for (const o of list || []) {
      const m = (o.t - h) / MIN, x = d[m] || [0, 0, 0];
      const row = [Math.round(x[0] + o.b), Math.round(x[1] + o.s), x[2] + o.n];
      if (x[3] > 0 || o.o0 > 0) row[3] = x[3] > 0 ? x[3] : Math.round(o.o0 * 1e4) / 1e4;
      if (o.o1 > 0 || x[4] > 0) row[4] = o.o1 > 0 ? Math.round(o.o1 * 1e4) / 1e4 : x[4];
      d[m] = row;
    }
    if (ev?.length) {
      const prev = Array.isArray(d.e) ? d.e : [];
      const seen = new Set(prev.map((x) => `${x[0]}|${x[3]}`));
      for (const e of ev) seen.has(`${e[0]}|${e[3]}`) || prev.push(e);
      d.e = prev.slice(-40);
    }
    sql.exec("INSERT INTO h (coin, h, d) VALUES (?, ?, ?) ON CONFLICT (coin, h) DO UPDATE SET d = excluded.d", coin, h, JSON.stringify(d));
  }
  return groups.size;
}
/* закрытые часы (раньше текущего) — в базу */
export function flushHours(sql, buf, nowSec, events) {
  const cur = Math.floor(nowSec / HOUR) * HOUR;
  return writeHours(sql, buf, (h) => h < cur, events);
}
export function checkpoint(sql, buf, atMs, events) {
  const m = [...buf.values()].map((o) => [o.coin, o.t, Math.round(o.b), Math.round(o.s), o.n, o.o0 || 0, o.o1 || 0]);
  const payload = events?.length ? { m, e: events } : m;
  sql.exec("INSERT INTO ck (id, at, d) VALUES (1, ?, ?) ON CONFLICT (id) DO UPDATE SET at = excluded.at, d = excluded.d", atMs, JSON.stringify(payload));
}
/* после перезапуска: вернуть в память то, что было; вернёт время страховки (сделки раньше — уже учтены) */
export function restore(sql, buf, events) {
  let r;
  try { r = sql.exec("SELECT at, d FROM ck WHERE id = 1").toArray()[0]; } catch { return 0; }
  if (!r) return 0;
  try {
    const parsed = JSON.parse(r.d);
    const rows = Array.isArray(parsed) ? parsed : parsed.m || [];
    for (const [coin, t, b, s, n, o0, o1] of rows) {
      const k = `${coin}|${t}`, o = buf.get(k) || { coin, t, b: 0, s: 0, n: 0 };
      o.b += b; o.s += s; o.n += n;
      if (o0 > 0 && !(o.o0 > 0)) o.o0 = o0;
      if (o1 > 0) o.o1 = o1;
      buf.set(k, o);
    }
    if (events && parsed && !Array.isArray(parsed) && Array.isArray(parsed.e)) {
      events.length = 0;
      for (const e of parsed.e) events.push(e);
    }
    return r.at;
  } catch { return 0; }
}
export function prune(sql, beforeSec) {
  sql.exec("DELETE FROM h WHERE h < ?", Math.floor(beforeSec / HOUR) * HOUR);
}
/* корзины под свечу интервала i секунд. Закрытые часы можно передать в cache, чтобы не читать базу снова.
   Один SELECT на весь диапазон: по часу на монету раньше выходило до 720 чтений и сборщик упирался в лимит. */
export function query(sql, buf, coin, i, from, to, cache, marks) {
  i = Math.max(60, Math.floor(i / 60) * 60);
  const acc = new Map(), add = (t, b, s, n, o0, o1) => {
    if (t < from || t >= to) return;
    const k = Math.floor(t / i) * i, x = acc.get(k) || [k, 0, 0, 0, 0, 0];
    x[1] += b; x[2] += s; x[3] += n;
    if (o0 > 0 && !(x[4] > 0)) x[4] = o0;
    if (o1 > 0) x[5] = o1;
    acc.set(k, x);
  };
  const cur = Math.floor(Date.now() / 1000 / HOUR) * HOUR;
  const h0 = Math.floor(from / HOUR) * HOUR;
  if (h0 < to) {
    const h1 = Math.floor((to - 1) / HOUR) * HOUR;
    const key = (h) => `${coin}|${h}`;
    let allCached = !!cache;
    if (cache) for (let h = h0; h <= h1; h += HOUR) if (!cache.has(key(h))) { allCached = false; break; }
    const local = new Map();
    if (!allCached) {
      for (const row of sql.exec("SELECT h, d FROM h WHERE coin = ? AND h >= ? AND h <= ?", coin, h0, h1).toArray()) local.set(row.h, JSON.parse(row.d));
      if (cache) for (let h = h0; h <= h1 && h < cur; h += HOUR) cache.set(key(h), local.has(h) ? local.get(h) : null);
    }
    for (let h = h0; h < to; h += HOUR) {
      const d = cache && h < cur ? cache.get(key(h)) : local.get(h);
      if (!d) continue;
      for (const [m, v] of Object.entries(d)) {
        if (m === "e" || !Array.isArray(v)) continue;
        add(h + Number(m) * MIN, v[0], v[1], v[2], v[3], v[4]);
      }
      if (marks && Array.isArray(d.e)) for (const e of d.e) e[0] >= from && e[0] < to && marks.push(e);
    }
  }
  for (const o of buf.values()) o.coin === coin && add(o.t, o.b, o.s, o.n, o.o0, o.o1);
  return [...acc.values()].sort((a, b) => a[0] - b[0]).slice(-50000).map((x) => x[4] > 0 ? [x[0], Math.round(x[1]), Math.round(x[2]), x[3], x[4], x[5] || x[4]] : [x[0], Math.round(x[1]), Math.round(x[2]), x[3]]);
}
/* Один и тот же адрес, один и тот же размер, ровный промежуток — не «фонд по имени», а крупный счёт.
   Сливку короче 2.5 с и пыль не считаем. В базу уходит одна точка, не лента сделок. */
function steady(gaps) {
  if (gaps.length < 4) return false;
  let s = 0;
  for (const g of gaps) s += g;
  const m = s / gaps.length;
  if (m < 5000 || m > 120000) return false;
  let v = 0;
  for (const g of gaps) v += (g - m) ** 2;
  return Math.sqrt(v / gaps.length) / m <= 0.35;
}
export function noteWhales(book, events, trades) {
  if (!book || !events) return 0;
  let added = 0;
  for (const t of trades || []) {
    const users = t.users;
    if (!users || users.length < 2) continue;
    const usd = +t.px * +t.sz;
    if (!(usd >= 800)) continue;
    const who = String(t.side === "B" ? users[0] : users[1] || "").toLowerCase();
    if (!/^0x[0-9a-f]{40}$/.test(who)) continue;
    const sz = String(+t.sz), key = `${t.coin}|${who}|${t.side}|${sz}`;
    const fresh = () => ({ coin: t.coin, side: t.side === "A" ? "A" : "B", n: 1, usd, t0: t.time, t1: t.time, gaps: [], ev: null });
    let p = book.get(key);
    if (!p) { book.set(key, fresh()); continue; }
    const gap = t.time - p.t1;
    if (!(gap >= 2500)) continue;
    if (gap > 180000) { book.set(key, fresh()); continue; }
    p.gaps.push(gap); p.n++; p.usd += usd; p.t1 = t.time;
    if (p.n >= 5 && p.usd >= 25000 && steady(p.gaps)) {
      if (!p.ev) {
        p.ev = { coin: t.coin, t: Math.floor(p.t0 / 1000), usd: Math.round(p.usd), n: p.n, side: p.side };
        events.push(p.ev);
        added++;
      } else { p.ev.usd = Math.round(p.usd); p.ev.n = p.n; }
    }
  }
  if (book.size > 8000) {
    const drop = [...book.entries()].sort((a, b) => a[1].t1 - b[1].t1);
    for (let i = 0; i < drop.length - 4000; i++) book.delete(drop[i][0]);
  }
  if (events.length > 2000) events.splice(0, events.length - 1500);
  return added;
}
export function stats(sql) {
  const [{ c, oldest }] = sql.exec("SELECT COUNT(*) AS c, MIN(h) AS oldest FROM h").toArray();
  return { hourRows: c, since: oldest };
}
