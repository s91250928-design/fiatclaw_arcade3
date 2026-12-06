import { relayer, usdcBalance, recentUsdcIn, sendCall, estimateGas } from "./fund-credit.mjs";

const ORIGIN = "0xaf88d065e77c8cC2239327C5EDb3A432268e5831";
const BLOCKED = new Set([
  "0xa02a1872ebbf3a5d2f0d8b236ef16f0fe62b16d0",
  "0x2df1c51e09aecf9cacb7bc98cb1742757f163df7",
]);
export const NETS = {
  base: { id: 8453, name: "Base", usdc: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" },
  op: { id: 10, name: "Optimism", usdc: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85" },
  eth: { id: 1, name: "Ethereum", usdc: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48" },
  pol: { id: 137, name: "Polygon", usdc: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359" },
};

function kvEnv() {
  const pick = (end) => process.env[`KV_${end}`] || Object.entries(process.env).find(([k]) => k.endsWith(`_${end}`) && !k.includes("READ_ONLY"))?.[1];
  const url = pick("REST_API_URL");
  const token = pick("REST_API_TOKEN");
  return url && token ? { url, token } : null;
}

async function kv(cmds) {
  const k = kvEnv();
  if (!k) throw new Error("Запись моста не настроена");
  const r = await fetch(`${k.url}/pipeline`, {
    method: "POST",
    headers: { authorization: `Bearer ${k.token}`, "content-type": "application/json" },
    body: JSON.stringify(cmds),
    signal: AbortSignal.timeout(8e3),
  });
  const j = await r.json().catch(() => null);
  if (!r.ok || !Array.isArray(j)) throw new Error("Запись моста не ответила");
  return j.map((row) => row?.result);
}

function addr(raw) {
  const s = String(raw || "").trim();
  if (!/^0x[0-9a-fA-F]{40}$/.test(s) || /^0x0{40}$/i.test(s)) throw new Error("Нужен адрес 0x той сети, куда выводите");
  return s;
}

function micros(raw) {
  const t = String(raw ?? "").trim().replace(",", ".");
  if (!/^\d+(\.\d{1,6})?$/.test(t)) return null;
  const [a, b = ""] = t.split(".");
  return BigInt(a) * 1000000n + BigInt(b.padEnd(6, "0"));
}

function dec(n) {
  const w = n / 1000000n;
  const f = (n % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return f ? `${w}.${f}` : `${w}`;
}

function usd(n) {
  const v = Math.round(Number(n) * 1e6) / 1e6;
  if (!(v > 0)) return "0";
  return v.toFixed(6).replace(/0+$/, "").replace(/\.$/, "");
}

function guard(dest, gas) {
  const who = addr(dest);
  const low = who.toLowerCase();
  if (BLOCKED.has(low) || low === String(gas.address || "").toLowerCase()) {
    throw new Error("Этот адрес нельзя указать получателем");
  }
  return who;
}

function sameWallet(dest, user) {
  const who = addr(dest);
  const owner = addr(user);
  if (who.toLowerCase() !== owner.toLowerCase()) {
    throw new Error("На Base, Optimism, Ethereum и Polygon вывод идёт только на этот же кошелёк. Чужой адрес — сеть Arbitrum.");
  }
  return who;
}

async function relayQuote(chain, amount, recipient) {
  const net = NETS[chain];
  if (!net) throw new Error("Эту сеть вывести нельзя");
  const gas = relayer();
  const key = String(process.env.RELAY_API_KEY || "").trim();
  const r = await fetch(key ? "https://api.relay.link/quote/v3" : "https://api.relay.link/quote/v2", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json",
      ...(key ? { "x-api-key": key } : {}),
    },
    signal: AbortSignal.timeout(12e3),
    body: JSON.stringify({
      user: gas.address,
      recipient,
      originChainId: 42161,
      destinationChainId: net.id,
      originCurrency: ORIGIN,
      destinationCurrency: net.usdc,
      amount: amount.toString(),
      tradeType: "EXACT_INPUT",
    }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !Array.isArray(j.steps)) throw new Error(j.message || "Мост не посчитал эту сеть");
  const out = BigInt(j.details?.currencyOut?.amount || "0");
  if (out <= 0n) throw new Error("Мост не назвал сумму");
  const calls = [];
  let check = "";
  for (const step of j.steps) {
    for (const item of step.items || []) {
      const box = item.data && typeof item.data === "object" ? item.data : item;
      const calldata = typeof item.data === "string" ? item.data : box.data;
      const value = BigInt(box.value || item.value || 0);
      if (value !== 0n) throw new Error("Этот маршрут просит ETH. Выберите другую сеть");
      const from = String(box.from || item.from || "");
      if (from.toLowerCase() !== gas.address.toLowerCase()) throw new Error("Мост собрал чужую транзакцию");
      if (!/^0x[0-9a-fA-F]{40}$/.test(String(box.to || item.to || "")) || !String(calldata || "").startsWith("0x")) {
        throw new Error("Мост прислал пустой перевод");
      }
      if (!check && item.check?.endpoint) check = String(item.check.endpoint);
      calls.push({ to: box.to || item.to, data: calldata, id: step.id });
    }
  }
  if (!calls.length) throw new Error("Мост не собрал перевод");
  const fee = amount > out ? amount - out : 0n;
  return {
    out: dec(out),
    fee: dec(fee),
    seconds: Number(j.details?.timeEstimate || j.details?.time) || 60,
    requestId: String(j.requestId || ""),
    calls,
    check,
  };
}

export async function quoteOut({ chain, amount, dest, user }) {
  const gas = relayer();
  const who = sameWallet(guard(dest, gas), user);
  const whole = micros(amount);
  if (whole == null || whole <= 2000000n) throw new Error("Минимум больше 2 USDC: 1 забирает Hyperliquid, остальное уходит мостом");
  const q = await relayQuote(chain, whole - 1000000n, who);
  return { ok: true, desk: gas.address, receive: q.out, feeBridge: q.fee, feeHl: "1", net: NETS[chain].name, seconds: q.seconds };
}

async function jobOf(user) {
  const raw = (await kv([["GET", `totum:evmout:${user}`]]))[0];
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

async function saveJob(user, job) {
  await kv([["SET", `totum:evmout:${user}`, JSON.stringify(job)]]);
}

async function poolHolds(user, amount) {
  const raw = (await kv([["GET", `totum:pool:${user}`]]))[0];
  if (!raw) return false;
  try {
    const job = JSON.parse(raw);
    if (!job || job.status === "done") return false;
    return Math.abs(Number(job.amount) - Number(amount)) < 0.2;
  } catch { return false; }
}

async function claimWithdraw(user, amount, since) {
  const r = await fetch("https://api.hyperliquid.xyz/info", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ type: "userNonFundingLedgerUpdates", user, startTime: Date.now() - 24 * 60 * 60 * 1000 }),
    signal: AbortSignal.timeout(12e3),
  });
  const rows = r.ok ? await r.json() : [];
  const [poolSeen, evmSeen] = await kv([["SMEMBERS", "totum:pool:seen"], ["SMEMBERS", "totum:evmout:seen"]]);
  const seen = new Set([...(poolSeen || []), ...(evmSeen || [])]);
  const hits = [];
  for (const row of rows || []) {
    const d = row.delta || {};
    if (d.type !== "withdraw") continue;
    if (Number(row.time) + 15000 < Number(since)) continue;
    const id = row.hash || String(row.time);
    if (seen.has(id)) continue;
    const left = Math.abs(Number(d.usdc));
    const fee = Math.abs(Number(d.fee || 0)) || 1;
    const gross = Math.abs(left - amount) <= 0.05;
    const net = Math.abs(left + fee - amount) <= 0.05;
    if (!gross && !net) continue;
    const got = gross ? Math.max(0, left - fee) : left;
    if (!(got > 0)) continue;
    hits.push({ id, got, time: Number(row.time) });
  }
  hits.sort((a, b) => b.time - a.time);
  return hits[0] || null;
}

async function relayStatus(job) {
  const path = job.check || (job.requestId ? `/intents/status/v3?requestId=${encodeURIComponent(job.requestId)}` : "");
  if (!path) return "";
  const url = path.startsWith("http") ? path : `https://api.relay.link${path.startsWith("/") ? path : `/${path}`}`;
  const key = String(process.env.RELAY_API_KEY || "").trim();
  const r = await fetch(url, {
    headers: key ? { accept: "application/json", "x-api-key": key } : { accept: "application/json" },
    signal: AbortSignal.timeout(8e3),
  });
  const j = await r.json().catch(() => ({}));
  return String(j.status || j.state || "").toLowerCase();
}

async function push(call) {
  let limit = 250000n;
  try { limit = await estimateGas({ from: relayer().address, to: call.to, data: call.data }); } catch { /* запас */ }
  return sendCall({ to: call.to, data: call.data, gasLimit: limit });
}

export async function armOut({ user, dest, chain, amount, since }) {
  if (!/^0x[0-9a-f]{40}$/.test(user)) throw new Error("Сначала подключите кошелёк");
  const gas = relayer();
  const who = sameWallet(guard(dest, gas), user);
  if (!NETS[chain]) throw new Error("Эту сеть вывести нельзя");
  const whole = Number(amount);
  if (!(whole > 2)) throw new Error("Минимум больше 2 USDC");
  const prev = await jobOf(user);
  const age = Date.now() - Number(prev?.started || 0);
  if (prev && prev.status !== "done" && age < 30 * 60 * 1000 && (prev.hl || prev.deposited || ["sending", "bridging", "approve", "failed"].includes(prev.status))) {
    return { ok: true, fresh: false, desk: gas.address, step: prev.step || "Вывод уже идёт" };
  }
  const job = {
    status: "wait",
    dest: who,
    chain,
    amount: whole,
    since: Number(since) || Date.now(),
    started: Date.now(),
    step: "Hyperliquid выпускает USDC. Обычно 3–5 минут",
  };
  await saveJob(user, job);
  return { ok: true, fresh: true, desk: gas.address, step: job.step };
}

export async function stepOut({ user }) {
  if (!/^0x[0-9a-f]{40}$/.test(user)) throw new Error("Сначала подключите кошелёк");
  let job = await jobOf(user);
  if (!job) return { ok: true, idle: true, step: "" };
  if (job.status === "done") return { ok: true, done: true, got: job.got, step: job.step || "Готово" };
  if (job.status === "failed") return { ok: true, failed: true, step: job.step || "Мост вернул перевод" };
  const [locked] = await kv([["SET", `totum:evmout:lock:${user}`, "1", "NX", "EX", "90"]]);
  if (locked !== "OK") return { ok: true, step: job.step || "Вывод идёт" };
  try {
    const gas = relayer();
    const net = NETS[job.chain];
    if (!net) throw new Error("Сеть вывода больше не поддерживается");
    sameWallet(job.dest, user);
    if (!job.hl) {
      if (await poolHolds(user, job.amount)) return { ok: true, step: "Сначала закончится обмен в TON Swap" };
      const hit = await claimWithdraw(user, Number(job.amount), job.since);
      if (!hit) return { ok: true, step: "Hyperliquid выпускает USDC. Обычно 3–5 минут" };
      const marked = await kv([["SADD", "totum:evmout:seen", hit.id], ["SADD", "totum:pool:seen", hit.id]]);
      if (marked.some((n) => Number(n) === 0)) return { ok: true, step: "Hyperliquid выпускает USDC. Обычно 3–5 минут" };
      job = { ...job, hl: hit.id, gotUsd: usd(hit.got), step: "USDC пришли. Собираем мост" };
      await saveJob(user, job);
    }
    if (!job.inHash) {
      const want = micros(String(job.gotUsd));
      if (want == null || want < 500000n) throw new Error("Сумма после комиссии слишком мала");
      const bal = await usdcBalance(gas.address);
      if (bal + 20000n < want) return { ok: true, step: "USDC ещё идут на мост" };
      const used = new Set((await kv([["SMEMBERS", "totum:evmout:in"]]))[0] || []);
      const logs = await recentUsdcIn(gas.address);
      let pick = null;
      for (const log of logs) {
        if (!log.hash || used.has(log.hash)) continue;
        if (log.amount > want + 80000n) continue;
        if (want > log.amount + 80000n) continue;
        pick = log;
      }
      if (!pick) return { ok: true, step: "USDC ещё идут на мост" };
      const sendAmt = pick.amount > want ? want : pick.amount;
      const cap = micros(usd(Math.max(0, Number(job.amount) - 1)));
      job = { ...job, inHash: pick.hash, sendAmt: (cap != null && sendAmt > cap ? cap : sendAmt).toString(), step: "Отправляем в сеть " + net.name };
      await saveJob(user, job);
      await kv([["SADD", "totum:evmout:in", pick.hash]]);
    }
    if (!job.deposited) {
      const bal = await usdcBalance(gas.address);
      const alreadyLeft = job.requestId && job.sendAmt && bal + 50000n < BigInt(job.sendAmt);
      if (alreadyLeft) {
        job = { ...job, deposited: true, status: "bridging", step: "Мост отправляет USDC в сеть " + net.name };
        await saveJob(user, job);
      } else if (job.status === "sending" && Date.now() - Number(job.sentAt || 0) < 90000) {
        return { ok: true, step: job.step || "Отправляем" };
      } else {
        const q = await relayQuote(job.chain, BigInt(job.sendAmt), job.dest);
        job = { ...job, status: "sending", requestId: q.requestId, check: q.check, out: q.out, sentAt: Date.now(), step: "Отправляем в сеть " + net.name };
        await saveJob(user, job);
        for (const call of q.calls) {
          const sent = await push(call);
          const deposited = call.id === "deposit" || call === q.calls[q.calls.length - 1];
          job = {
            ...job,
            status: deposited ? "bridging" : "sending",
            deposited: deposited || job.deposited,
            depHash: sent.hash,
            sentAt: Date.now(),
            step: "Мост отправляет USDC в сеть " + net.name,
          };
          await saveJob(user, job);
        }
        if (!job.deposited) {
          job = { ...job, deposited: true, status: "bridging" };
          await saveJob(user, job);
        }
      }
    }
    const st = await relayStatus(job);
    if (st === "success" || st === "complete" || st === "filled") {
      job = { ...job, status: "done", got: job.out, step: `Готово: ${job.out} USDC в сети ${net.name}` };
      await saveJob(user, job);
      return { ok: true, done: true, got: job.got, step: job.step };
    }
    if (st === "refund" || st === "refunded" || st === "failure" || st === "failed") {
      job = { ...job, status: "failed", step: "Мост вернул перевод. Деньги не ушли в выбранную сеть. Напишите в поддержку и не подписывайте вывод второй раз." };
      await saveJob(user, job);
      return { ok: true, failed: true, step: job.step };
    }
    return { ok: true, step: job.step || "Мост отправляет USDC" };
  } finally {
    await kv([["DEL", `totum:evmout:lock:${user}`]]).catch(() => {});
  }
}
