// Один перевод в пул (1Click, а если есть ключ — ещё Relay). Symbiosis сюда не вызывается.

const HL = "1cs_v1:hypercore:hip1:0x6d1e7cde53ba9467b783cb7c530ce054";
const UA = "Mozilla/5.0";

export const LEGS = [
  leg("ton", "TON", "GRAM", 9, "одна подпись, без обмена в USDT", "nep245:v2_1.omni.hot.tg:1117_", null),
  leg("ton", "TON", "USDT", 6, "USDT в TON, не второй шаг после GRAM", "nep245:v2_1.omni.hot.tg:1117_3tsdfyziyc7EJbP2aULWSKU4toBaAcN4FdTgfm5W1mC4ouR", null),
  leg("eth", "Ethereum", "USDT", 6, null, "nep141:eth-0xdac17f958d2ee523a2206206994597c13d831ec7.omft.near", "0xdac17f958d2ee523a2206206994597c13d831ec7"),
  leg("eth", "Ethereum", "USDC", 6, "пополнение от 5 USDC", "nep141:eth-0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48.omft.near", "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48"),
  leg("arb", "Arbitrum", "USDC", 6, "пополнение от 5 USDC", "nep141:arb-0xaf88d065e77c8cc2239327c5edb3a432268e5831.omft.near", "0xaf88d065e77c8cc2239327c5edb3a432268e5831"),
  leg("arb", "Arbitrum", "USDT", 6, "на Arbitrum это USDT0", "nep141:arb-0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9.omft.near", "0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9"),
  leg("base", "Base", "USDC", 6, "пополнение от 5 USDC", "nep141:base-0x833589fcd6edb6e08f4c7c32d4f71b54bda02913.omft.near", "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913"),
  leg("base", "Base", "USDT", 6, null, null, "0xfde4c96c8593536e31f229ea8f37b2ada2699bb2"),
  leg("bnb", "BNB", "USDT", 18, "18 знаков", "nep141:bnb-0x55d398326f99059ff775485246999027b3197955.omdep.near", "0x55d398326f99059ff775485246999027b3197955"),
  leg("bnb", "BNB", "USDC", 18, "18 знаков", "nep141:bnb-0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d.omdep.near", "0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d"),
  leg("sol", "Solana", "USDC", 6, "пополнение от 5 USDC", "nep141:sol-5ce3bf3a31af18be40ba30f721101b4341690186.omft.near", "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"),
  leg("sol", "Solana", "USDT", 6, null, "nep141:sol-c800a4bd850783ccb82c2b2c7e84175443606352.omft.near", "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB"),
  leg("tron", "TRON", "USDT", 6, null, "nep141:tron-d28a265909efecdcee7c5028585214ea0b96f015.omft.near", "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t"),
];

function leg(chain, chainName, token, decimals, note, oneclick, tokenAddress) {
  return { chain, chainName, token, decimals, note, oneclick, tokenAddress, kind: chain === "ton" ? "ton" : chain === "sol" ? "sol" : chain === "tron" ? "tron" : "evm" };
}

export function findLeg(chain, token) {
  return LEGS.find((item) => item.chain === chain && item.token === token) || null;
}

function units(raw, decimals) {
  const t = String(raw ?? "").trim().replace(",", ".");
  if (!new RegExp(`^\\d+(\\.\\d{1,${decimals}})?$`).test(t)) return null;
  const [a, b = ""] = t.split(".");
  return BigInt(a) * 10n ** BigInt(decimals) + BigInt(b.padEnd(decimals, "0"));
}

function tonToRaw(address) {
  const trimmed = String(address || "").trim();
  if (/^(0|-1):[a-fA-F0-9]{64}$/.test(trimmed)) return trimmed.toLowerCase();
  if (!/^(UQ|EQ)[A-Za-z0-9_-]{46}$/.test(trimmed)) return null;
  let bytes;
  try {
    const binary = atob(trimmed.replace(/-/g, "+").replace(/_/g, "/"));
    bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  } catch {
    return null;
  }
  if (bytes.length !== 36) return null;
  let crc = 0;
  for (let i = 0; i < 34; i++) {
    crc ^= bytes[i] << 8;
    for (let b = 0; b < 8; b++) crc = ((crc & 0x8000) ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
  }
  const got = (bytes[34] << 8) | bytes[35];
  if (crc !== got) return null;
  const workchain = bytes[1] === 0xff ? -1 : bytes[1];
  if (workchain !== 0 && workchain !== -1) return null;
  let hash = "";
  for (let i = 2; i < 34; i++) hash += bytes[i].toString(16).padStart(2, "0");
  return `${workchain}:${hash}`;
}

function refundOf(item, from) {
  const raw = String(from || "").trim();
  if (item.kind === "evm") {
    if (!/^0x[a-fA-F0-9]{40}$/.test(raw)) return null;
    return raw.toLowerCase();
  }
  if (item.kind === "ton") return tonToRaw(raw);
  if (item.kind === "sol" && /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(raw)) return raw;
  if (item.kind === "tron" && /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(raw)) return raw;
  return null;
}

async function oneClick(item, amount, refund, recipient, commit) {
  if (!item.oneclick) return { ok: false, error: "У 1Click этого токена нет" };
  const deadline = new Date(Date.now() + 20 * 60 * 1000).toISOString();
  const r = await fetch("https://1click.chaindefuser.com/v0/quote", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json",
      "user-agent": UA,
      ...(process.env.ONECLICK_API_KEY ? { authorization: `Bearer ${process.env.ONECLICK_API_KEY}` } : {}),
    },
    signal: AbortSignal.timeout(20000),
    body: JSON.stringify({
      dry: !commit,
      swapType: "EXACT_INPUT",
      slippageTolerance: 50,
      originAsset: item.oneclick,
      destinationAsset: HL,
      amount: amount.toString(),
      depositType: "ORIGIN_CHAIN",
      recipient,
      recipientType: "DESTINATION_CHAIN",
      refundTo: refund,
      refundType: "ORIGIN_CHAIN",
      deadline,
    }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) return { ok: false, error: j.message || j.error || "1Click не посчитал маршрут" };
  const q = j.quote || j;
  const out = String(q.amountOutFormatted || "");
  if (!out) return { ok: false, error: "1Click не назвал сумму USDC" };
  const address = typeof q.depositAddress === "string" ? q.depositAddress : "";
  if (commit && !address) return { ok: false, error: "1Click не дал адрес для одной подписи" };
  return {
    ok: true,
    provider: "1Click",
    netUsdc: out,
    minUsdc: q.minAmountOut ? String(Number(q.minAmountOut) / 1e8) : "",
    timeSec: Number(q.timeEstimate) || 60,
    depositAddress: commit ? address : "",
    memo: commit && q.depositMemo ? String(q.depositMemo) : "",
  };
}

export async function quotePool({ chain, token, amount, from, to, commit }) {
  const item = findLeg(chain, token);
  if (!item) return { ok: false, error: "Этого токена в каталоге нет" };
  const recipient = String(to || "").trim().toLowerCase();
  if (!/^0x[a-f0-9]{40}$/.test(recipient)) return { ok: false, error: "Сначала подключите торговый счёт" };
  const refund = refundOf(item, from);
  if (!refund) return { ok: false, error: "Нужен адрес кошелька в этой сети" };
  const base = units(amount, item.decimals);
  if (base == null || base <= 0n) return { ok: false, error: "Введите сумму" };
  if (item.token === "USDC" && item.decimals === 6 && base < 5000000n) {
    return { ok: false, error: "Пополнение USDC от 5. Ордер открывается от 10." };
  }
  let quoted;
  try {
    quoted = await oneClick(item, base, refund, recipient, !!commit);
  } catch {
    return { ok: false, error: "Пул не ответил. Деньги не уходили. Symbiosis не подставляем." };
  }
  if (!quoted.ok) return quoted;
  return {
    ok: true,
    provider: quoted.provider,
    chain: item.chain,
    chainName: item.chainName,
    token: item.token,
    kind: item.kind,
    tokenAddress: item.tokenAddress,
    amountBase: base.toString(),
    amountHuman: String(amount).trim().replace(",", "."),
    netUsdc: quoted.netUsdc,
    minUsdc: quoted.minUsdc,
    timeSec: quoted.timeSec,
    depositAddress: quoted.depositAddress,
    memo: quoted.memo,
    signatures: 1,
  };
}
