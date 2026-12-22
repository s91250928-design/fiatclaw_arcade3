// Места основателей. Сервер сам читает сделки Hyperliquid и сам выдаёт номер.
// Клиент не может назначить себе место. Номер не снимается и не передаётся.
// Первые 50 кошельков, у которых после первой отметки была сделка от $15.
import { timingSafeEqual } from "node:crypto";

export const CAP = 50;
export const MIN_NTL = 15;

const env = (end) => process.env[`KV_${end}`] || Object.entries(process.env).find(([k]) => k.endsWith(`_${end}`) && !k.includes("READ_ONLY"))?.[1];
const hits = new Map();

function limited(key, max, windowMs) {
  const now = Date.now();
  const row = (hits.get(key) || []).filter((t) => now - t < windowMs);
  if (row.length >= max) return true;
  row.push(now);
  hits.set(key, row);
  return false;
}

export function qualify(fills, sinceMs) {
  let max = 0, vol = 0, ok = false, at = 0;
  const since = Number(sinceMs) || 0;
  const cut = since > 0 ? since - 120000 : 0;
  if (!Array.isArray(fills)) return { ok, max, vol, at };
  for (const f of fills) {
    const px = Math.abs(Number(f && f.px));
    const sz = Math.abs(Number(f && f.sz));
    if (!(px > 0) || !(sz > 0) || px > 1e12 || sz > 1e12) continue;
    const ntl = px * sz;
    if (!Number.isFinite(ntl)) continue;
    vol += ntl;
    if (ntl > max) max = ntl;
    const tm0 = Number(f && f.time) || 0;
    const tm = tm0 > 0 && tm0 < 1e12 ? tm0 * 1000 : tm0;
    if (ntl + 1e-6 >= MIN_NTL && tm >= cut) {
      ok = true;
      if (tm > at) at = tm;
    }
  }
  return { ok, max, vol, at };
}

// 0 — мест нет. Иначе следующий номер, если счётчик ещё не дошёл до 50.
export function claimSeat(seq) {
  const n = Number(seq) || 0;
  if (n >= CAP) return 0;
  const grant = n + 1;
  return grant >= 1 && grant <= CAP ? grant : 0;
}

export function cleanNick(s) {
  const t = String(s || "").replace(/[\u0000-\u001f]/g, "").replace(/\s+/g, " ").trim();
  if (t.length < 2 || t.length > 16) return "";
  if (!/^[\p{L}\p{N} _.+\-]{2,16}$/u.test(t)) return "";
  return t;
}

export function cleanPhoto(s) {
  const t = String(s || "");
  if (/^data:image\/jpeg;base64,[A-Za-z0-9+/]{80,48000}={0,2}$/.test(t)) return t;
  if (/^https:\/\/[a-z0-9.-]{1,120}\/[^\s]{1,240}$/i.test(t) && t.length <= 300) return t;
  return "";
}

function cleanTg(s) {
  const t = String(s || "").replace(/\D/g, "");
  return t.length >= 3 && t.length <= 20 ? t : "";
}

function cleanUser(s) {
  const t = String(s || "").replace(/^@/, "").slice(0, 32);
  return /^[A-Za-z0-9_]{3,32}$/.test(t) ? t : "";
}

function addrOk(s) {
  return /^0x[0-9a-f]{40}$/.test(s);
}

function round2(n) {
  return Math.round(Number(n) * 100) / 100;
}

function seatsFrom(seq) {
  const taken = Math.max(0, Math.min(CAP, Number(seq) || 0));
  return { cap: CAP, taken, left: CAP - taken };
}

function pubMe(row) {
  if (!row) return null;
  return {
    founder: Number(row.founder) || 0,
    nick: row.nick || "",
    photo: row.photo || "",
    vol: Number(row.vol) || 0,
    maxFill: Number(row.maxFill) || 0,
    early: !!row.early,
    created: row.created || "",
    qualifiedAt: row.qualifiedAt || "",
  };
}

async function kv(commands) {
  const URL_ = env("REST_API_URL"), TOKEN = env("REST_API_TOKEN");
  if (!URL_ || !TOKEN) return null;
  const r = await fetch(`${URL_}/pipeline`, {
    method: "POST",
    headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify(commands),
    signal: AbortSignal.timeout(12000),
  });
  if (!r.ok) throw new Error("kv " + r.status);
  const j = await r.json();
  return Array.isArray(j) ? j : [];
}

function cell(res, i) {
  const row = res && res[i];
  if (!row) return null;
  return row.result !== undefined ? row.result : row;
}

async function loadAcct(user) {
  const res = await kv([["HGET", "totum:acct", user]]);
  const raw = cell(res, 0);
  if (!raw || typeof raw !== "string") return null;
  try { return JSON.parse(raw); } catch { return null; }
}

async function saveAcct(user, row) {
  await kv([["HSET", "totum:acct", user, JSON.stringify(row)]]);
}

async function seqNow() {
  const res = await kv([["GET", "totum:founder:seq"]]);
  return Number(cell(res, 0)) || 0;
}

async function fillsOf(user) {
  const r = await fetch("https://api.hyperliquid.xyz/info", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ type: "userFills", user }),
    signal: AbortSignal.timeout(12000),
  });
  if (!r.ok) throw new Error("hl " + r.status);
  const j = await r.json();
  return Array.isArray(j) ? j : [];
}

function keyState(got) {
  const want = String(process.env.FOUNDER_KEY || "");
  if (want.length < 8) return "missing";
  const a = Buffer.from(String(got || ""));
  const b = Buffer.from(want);
  if (a.length !== b.length) return "no";
  return timingSafeEqual(a, b) ? "ok" : "no";
}

function blank(user) {
  return {
    addr: user,
    nick: "",
    photo: "",
    tg: "",
    tgUser: "",
    created: new Date().toISOString(),
    seenAt: Date.now(),
    vol: 0,
    maxFill: 0,
    founder: 0,
    early: false,
    qualifiedAt: "",
  };
}

function applyProfile(row, b) {
  const nick = cleanNick(b.nick);
  if (nick) row.nick = nick;
  else if (!row.nick) {
    const suggest = cleanNick(b.suggest);
    if (suggest) row.nick = suggest;
  }
  const photo = cleanPhoto(b.photo);
  if (photo) row.photo = photo;
  else if (!row.photo) {
    const suggest = cleanPhoto(b.photoSuggest);
    if (suggest) row.photo = suggest;
  }
  const tg = cleanTg(b.tg);
  if (tg) row.tg = tg;
  const tgUser = cleanUser(b.tgUser);
  if (tgUser) row.tgUser = tgUser;
  if (!row.seenAt) row.seenAt = Date.now();
  if (!row.created) row.created = new Date().toISOString();
  row.addr = row.addr || "";
}

async function withLock(fn) {
  const token = Math.random().toString(36).slice(2) + Date.now().toString(36);
  for (let i = 0; i < 6; i++) {
    const got = await kv([["SET", "totum:founder:lock", token, "NX", "EX", "8"]]);
    if (cell(got, 0) === "OK") {
      try { return await fn(); }
      finally {
        const cur = await kv([["GET", "totum:founder:lock"]]);
        if (cell(cur, 0) === token) await kv([["DEL", "totum:founder:lock"]]);
      }
    }
    await new Promise((r) => setTimeout(r, 160 + i * 50));
  }
  return null;
}

function send(res, code, body) {
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "no-store");
  res.status(code).send(JSON.stringify(body));
}

function ipOf(req) {
  return String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "").split(",")[0].trim() || "x";
}

async function adminList(req, res) {
  const ip = ipOf(req);
  if (limited("adm:" + ip, 20, 10 * 60 * 1000)) return send(res, 429, { error: "Слишком часто" });
  const q = new URL(req.url || "", "http://x").searchParams.get("k") || "";
  const header = req.headers["x-founder-key"] || "";
  const state = keyState(header || q);
  if (state === "missing") return send(res, 503, { error: "База закрыта: на сервере не задан ключ." });
  if (state !== "ok") return send(res, 401, { error: "Неверный ключ." });
  const db = await kv([["HGETALL", "totum:acct"], ["GET", "totum:founder:seq"]]);
  if (!db) return send(res, 503, { error: "База не подключена" });
  const raw = cell(db, 0);
  const rows = [];
  const push = (addr, value) => {
    let row = null;
    try { row = JSON.parse(value); } catch { row = null; }
    if (!row || typeof row !== "object") return;
    rows.push({
      addr: addrOk(String(addr || row.addr || "").toLowerCase()) ? String(addr || row.addr).toLowerCase() : "",
      nick: row.nick || "",
      photo: row.photo ? 1 : 0,
      tg: row.tg || "",
      tgUser: row.tgUser || "",
      created: row.created || "",
      qualifiedAt: row.qualifiedAt || "",
      vol: Number(row.vol) || 0,
      maxFill: Number(row.maxFill) || 0,
      founder: Number(row.founder) || 0,
    });
  };
  if (Array.isArray(raw)) {
    for (let i = 0; i + 1 < raw.length; i += 2) push(raw[i], raw[i + 1]);
  } else if (raw && typeof raw === "object") {
    for (const [k, v] of Object.entries(raw)) push(k, v);
  }
  rows.sort((a, b) => (a.founder || 99) - (b.founder || 99) || String(a.created).localeCompare(String(b.created)));
  const seats = seatsFrom(cell(db, 1));
  return send(res, 200, { ...seats, rows });
}

export default async function handler(req, res) {
  res.setHeader("cache-control", "no-store");
  if (req.method === "GET" && (req.headers["x-founder-key"] || new URL(req.url || "", "http://x").searchParams.has("k"))) {
    try { return await adminList(req, res); }
    catch { return send(res, 500, { error: "Не вышло открыть базу" }); }
  }
  const URL_ = env("REST_API_URL"), TOKEN = env("REST_API_TOKEN");
  if (!URL_ || !TOKEN) return send(res, 503, { error: "База не подключена", cap: CAP, taken: null, left: null });
  const ip = ipOf(req);
  try {
    if (req.method === "GET") {
      if (limited("gip:" + ip, 90, 60 * 1000)) return send(res, 429, { error: "Слишком часто" });
      const user = String(new URL(req.url || "", "http://x").searchParams.get("user") || "").toLowerCase();
      const seats = seatsFrom(await seqNow());
      if (!user) return send(res, 200, seats);
      if (!addrOk(user)) return send(res, 400, { error: "адрес" });
      const row = await loadAcct(user);
      return send(res, 200, { ...seats, me: pubMe(row) });
    }
    if (req.method !== "POST") return send(res, 405, { error: "method" });
    const len = Number(req.headers["content-length"] || 0);
    if (len > 80000) return send(res, 413, { error: "Фото большое" });
    if (limited("pip:" + ip, 120, 10 * 60 * 1000)) return send(res, 429, { error: "Слишком часто" });
    const b = typeof req.body === "object" && req.body ? req.body : JSON.parse(req.body || "{}");
    const user = String(b.user || "").toLowerCase();
    if (!addrOk(user)) return send(res, 400, { error: "адрес" });
    if (limited("pu:" + user, 24, 10 * 60 * 1000)) return send(res, 429, { error: "Слишком часто" });
    let row = await loadAcct(user);
    if (!row) row = blank(user);
    row.addr = user;
    const already = Number(row.founder) || 0;
    applyProfile(row, b);
    let note = "";
    let q = null;
    try {
      q = qualify(await fillsOf(user), row.seenAt);
      row.vol = round2(q.vol);
      row.maxFill = round2(q.max);
    } catch {
      note = "Сделки Hyperliquid сейчас не прочитались. Нажмите «Проверить сделку» ещё раз.";
      q = { ok: false, max: Number(row.maxFill) || 0, vol: Number(row.vol) || 0, at: 0 };
    }
    if (already >= 1) {
      row.founder = already;
      row.early = true;
      await saveAcct(user, row);
      return send(res, 200, { ...seatsFrom(await seqNow()), me: pubMe(row), note });
    }
    if (q.ok) {
      const granted = await withLock(async () => {
        const fresh = (await loadAcct(user)) || row;
        applyProfile(fresh, b);
        fresh.addr = user;
        fresh.vol = row.vol;
        fresh.maxFill = row.maxFill;
        if (Number(fresh.founder) >= 1) {
          fresh.founder = Number(fresh.founder);
          fresh.early = true;
          await saveAcct(user, fresh);
          return fresh;
        }
        const grant = claimSeat(await seqNow());
        if (!grant) {
          fresh.founder = 0;
          await saveAcct(user, fresh);
          return fresh;
        }
        const n = Number(cell(await kv([["INCR", "totum:founder:seq"]]), 0));
        if (n === grant && n >= 1 && n <= CAP) {
          fresh.founder = n;
          fresh.early = true;
          fresh.qualifiedAt = new Date(q.at || Date.now()).toISOString();
        }
        await saveAcct(user, fresh);
        return fresh;
      });
      if (granted && typeof granted === "object") row = granted;
      else if (granted === null) note = note || "Место ещё считается. Нажмите «Проверить сделку» через несколько секунд.";
    }
    if (Number(row.founder) >= 1) row.early = true;
    await saveAcct(user, row);
    return send(res, 200, { ...seatsFrom(await seqNow()), me: pubMe(row), note });
  } catch {
    return send(res, 500, { error: "Не вышло записать" });
  }
}
