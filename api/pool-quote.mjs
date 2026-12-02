import { LEGS, quotePool } from "../lib/pool-quote.mjs";

function bodyOf(req) {
  let b = req.body;
  if (!b || typeof b !== "object") {
    try { b = JSON.parse(req.body || "{}"); } catch { b = {}; }
  }
  return b || {};
}

export default async function handler(req, res) {
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "no-store");
  if (req.method === "GET") {
    return res.status(200).send(JSON.stringify({
      ok: true,
      legs: LEGS.map((item) => ({
        chain: item.chain,
        chainName: item.chainName,
        token: item.token,
        note: item.note,
        kind: item.kind,
      })),
    }));
  }
  if (req.method !== "POST") return res.status(405).send('{"error":"method"}');
  const b = bodyOf(req);
  const quoted = await quotePool({
    chain: b.chain,
    token: b.token,
    amount: b.amount,
    from: b.from,
    to: b.to,
    commit: !!b.commit,
  });
  res.status(quoted.ok ? 200 : 422).send(JSON.stringify(quoted));
}
