import { quoteOut, armOut, stepOut } from "../lib/evm-out.mjs";

function send(res, status, body) {
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "no-store");
  res.status(status).send(JSON.stringify(body));
}

export default async function handler(req, res) {
  if (req.method !== "POST") return send(res, 405, { ok: false, error: "Только POST" });
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const user = String(body.user || "").toLowerCase();
    if (body.action === "quote") {
      return send(res, 200, await quoteOut({ chain: body.chain, amount: body.amount, dest: body.dest, user }));
    }
    if (body.action === "arm") {
      return send(res, 200, await armOut({
        user,
        dest: body.dest,
        chain: body.chain,
        amount: body.amount,
        since: Number(body.since) || Date.now(),
      }));
    }
    if (body.action === "step") return send(res, 200, await stepOut({ user }));
    throw new Error("Неизвестный запрос");
  } catch (err) {
    send(res, 400, { ok: false, error: err.message || "Вывод не собрался" });
  }
}
