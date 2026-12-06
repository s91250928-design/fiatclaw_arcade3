// Сколько нативного USDC и ETH уже лежит на торговом адресе в Arbitrum.
// Ничего не отправляет. Адрес только читаем.

import { quoteOut, armOut, stepOut } from "../lib/evm-out.mjs";
import { LEGS, quotePool, listLegs, quoteWithdraw, withdrawStatus } from "../lib/pool-quote.mjs";

const USDC = "0xaf88d065e77c8cc2239327c5edb3a432268e5831";
const USDT_RAW = "0:b113a994b5024a16719f69139328eb759596c38a25f59028b146fecdc3621dfe";
const RPCS = ["https://arb1.arbitrum.io/rpc", "https://arbitrum-one.publicnode.com"];

function dec(amount, decimals) {
  const n = BigInt(amount);
  const d = 10n ** BigInt(decimals);
  const w = n / d;
  const f = (n % d).toString().padStart(decimals, "0").slice(0, 6).replace(/0+$/, "");
  return f ? `${w}.${f}` : `${w}`;
}

async function rpc(method, params) {
  let last = "сеть не ответила";
  for (const url of RPCS) {
    try {
      const r = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        signal: AbortSignal.timeout(8e3),
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
      });
      const j = await r.json();
      if (typeof j.result === "string") return j.result;
      last = j.error?.message || last;
    } catch { /* следующий узел */ }
  }
  throw new Error(last);
}

export default async function handler(req, res) {
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "no-store");
  if (req.method === "POST") {
    try {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
      const user = String(body.user || "").toLowerCase();
      if (body.action === "quote") {
        return res.status(200).send(JSON.stringify(await quoteOut({ chain: body.chain, amount: body.amount, dest: body.dest, user })));
      }
      if (body.action === "arm") {
        return res.status(200).send(JSON.stringify(await armOut({
          user, dest: body.dest, chain: body.chain, amount: body.amount, since: Number(body.since) || Date.now(),
        })));
      }
      if (body.action === "pool") {
        const quoted = await quotePool({
          chain: body.chain,
          token: body.token,
          amount: body.amount,
          from: body.from,
          to: body.to,
          commit: !!body.commit,
          id: body.id,
        });
        return res.status(quoted.ok ? 200 : 422).send(JSON.stringify(quoted));
      }
      if (body.action === "wd") {
        const quoted = await quoteWithdraw({
          chain: body.chain,
          token: body.token,
          amount: body.amount,
          dest: body.dest,
          from: body.from || user,
          commit: !!body.commit,
          id: body.id,
        });
        return res.status(quoted.ok ? 200 : 422).send(JSON.stringify(quoted));
      }
      if (body.action === "wd-status") {
        const st = await withdrawStatus(body.depositAddress, { reindex: !!body.reindex, chain: body.chain });
        return res.status(st.ok ? 200 : 422).send(JSON.stringify(st));
      }
      if (body.action === "step") return res.status(200).send(JSON.stringify(await stepOut({ user })));
      return res.status(400).send(JSON.stringify({ ok: false, error: "Неизвестный запрос" }));
    } catch (err) {
      return res.status(400).send(JSON.stringify({ ok: false, error: err.message || "Вывод не собрался" }));
    }
  }
  const url = new URL(req.url || "/", "http://local");
  if (req.query?.catalog === "1" || url.searchParams.get("catalog") === "1") {
    let legs = LEGS;
    try { legs = await listLegs(); } catch { legs = LEGS; }
    return res.status(200).send(JSON.stringify({
      ok: true,
      legs: legs.map((item) => ({
        id: item.id || item.oneclick || `${item.chain}:${item.token}`,
        chain: item.chain,
        chainName: item.chainName,
        token: item.token,
        note: item.note || "",
        kind: item.kind,
        icon: item.icon || "",
        tokenAddress: item.tokenAddress || "",
        decimals: item.decimals,
      })),
    }));
  }
  const ton = String(req.query?.ton || url.searchParams.get("ton") || "").trim();
  if (/^(EQ|UQ)[A-Za-z0-9_-]{46}$/.test(ton)) {
    try {
      const r = await fetch(`https://tonapi.io/v2/accounts/${encodeURIComponent(ton)}/jettons`, { signal: AbortSignal.timeout(8e3) });
      const j = await r.json();
      const row = (j.balances || []).find(x => String(x.jetton?.address || "").toLowerCase() === USDT_RAW);
      const bal = BigInt(row?.balance || "0");
      return res.status(200).send(JSON.stringify({ ok: true, usdt: dec(bal, 6), usdtOk: bal >= 10n * 1000000n }));
    } catch {
      return res.status(502).send('{"error":"Баланс кошелька не прочитался"}');
    }
  }
  const address = String(req.query?.address || url.searchParams.get("address") || "").toLowerCase();
  if (!/^0x[0-9a-f]{40}$/.test(address)) return res.status(400).send('{"error":"адрес"}');
  try {
    const [eth, usdc] = await Promise.all([
      rpc("eth_getBalance", [address, "latest"]),
      rpc("eth_call", [{ to: USDC, data: "0x70a08231" + address.slice(2).padStart(64, "0") }, "latest"]),
    ]);
    const ethWei = BigInt(eth);
    const usdcUnits = BigInt(usdc);
    res.status(200).send(JSON.stringify({
      ok: true,
      eth: dec(ethWei, 18),
      usdc: dec(usdcUnits, 6),
      ethOk: ethWei >= 50000000000000n,
      usdcOk: usdcUnits >= 5000000n,
    }));
  } catch (e) {
    res.status(502).send(JSON.stringify({ error: e.message || "не прочиталось" }));
  }
}
