// Один перевод в пул (1Click, а если есть ключ — ещё Relay). Symbiosis сюда не вызывается.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HL = "1cs_v1:hypercore:hip1:0x6d1e7cde53ba9467b783cb7c530ce054";
const UA = "Mozilla/5.0";
const POOL_DEADLINE_MS = 6 * 60 * 60 * 1000;
const CHAIN_NAMES = {
  eth: "Ethereum", bsc: "BNB", arb: "Arbitrum", base: "Base", pol: "Polygon", op: "Optimism",
  avax: "Avalanche", gnosis: "Gnosis", scroll: "Scroll", bera: "Berachain", monad: "Monad",
  xlayer: "X Layer", plasma: "Plasma", abs: "Abstract", hood: "Hood", ton: "TON", sol: "Solana",
  tron: "TRON", near: "NEAR", sui: "Sui", aptos: "Aptos", btc: "Bitcoin", starknet: "Starknet",
  stellar: "Stellar", zec: "Zcash", doge: "Dogecoin", xrp: "XRP", cardano: "Cardano", ltc: "Litecoin",
  bch: "Bitcoin Cash", dash: "Dash", aleo: "Aleo", movement: "Movement", miden: "Miden", qtc: "QTC",
  prl: "Pearl", fogo: "Fogo", adi: "ADI",
};
const EVM_CHAINS = new Set(["eth", "bsc", "arb", "base", "pol", "op", "avax", "gnosis", "scroll", "bera", "monad", "xlayer", "plasma", "abs", "hood"]);
const PIN = ["USDT", "USDC", "ETH", "WETH", "BNB", "WBNB", "SOL", "TRX", "GRAM", "TON", "BTC", "WBTC"];
const STABLE = new Set(["USDT", "USDC", "DAI", "USDH"]);

function moneyTrim(n) {
  if (!(n > 0)) return "0";
  return String(Math.round(n * 1e6) / 1e6);
}

function practicalSec(chain, estimate) {
  const est = Number(estimate) > 0 ? Number(estimate) : 0;
  const floor = chain === "ton" ? 360 : chain === "btc" || chain === "zec" ? 20 * 60 : 120;
  return Math.max(est || floor, floor);
}

function feeOf(tokenIn, amountIn, tokenOut, amountOut) {
  const a = Number(amountIn);
  const b = Number(amountOut);
  if (!(a > 0) || !(b > 0)) return "";
  if (!STABLE.has(String(tokenIn || "").toUpperCase()) || !STABLE.has(String(tokenOut || "").toUpperCase())) return "";
  const fee = a - b;
  if (fee <= 0.000001) return "около 0";
  const pct = ((fee / a) * 100).toFixed(2).replace(".", ",");
  return `≈ ${moneyTrim(fee)} USDC · ${pct} %`;
}

export const LEGS = [
  leg("ton", "TON", "GRAM", 9, "одна подпись, без обмена в USDT", "nep245:v2_1.omni.hot.tg:1117_", null),
  leg("ton", "TON", "USDT", 6, "USDT в TON, не второй шаг после GRAM", "nep245:v2_1.omni.hot.tg:1117_3tsdfyziyc7EJbP2aULWSKU4toBaAcN4FdTgfm5W1mC4ouR", null),
  leg("eth", "Ethereum", "USDT", 6, null, "nep141:eth-0xdac17f958d2ee523a2206206994597c13d831ec7.omft.near", "0xdac17f958d2ee523a2206206994597c13d831ec7"),
  leg("eth", "Ethereum", "USDC", 6, "пополнение от 5 USDC", "nep141:eth-0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48.omft.near", "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48"),
  leg("arb", "Arbitrum", "USDC", 6, "пополнение от 5 USDC", "nep141:arb-0xaf88d065e77c8cc2239327c5edb3a432268e5831.omft.near", "0xaf88d065e77c8cc2239327c5edb3a432268e5831"),
  leg("arb", "Arbitrum", "USDT", 6, "на Arbitrum это USDT0", "nep141:arb-0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9.omft.near", "0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9"),
  leg("base", "Base", "USDC", 6, "пополнение от 5 USDC", "nep141:base-0x833589fcd6edb6e08f4c7c32d4f71b54bda02913.omft.near", "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913"),
  leg("base", "Base", "USDT", 6, null, null, "0xfde4c96c8593536e31f229ea8f37b2ada2699bb2"),
  leg("bsc", "BNB", "USDT", 18, "", "nep141:bnb-0x55d398326f99059ff775485246999027b3197955.omdep.near", "0x55d398326f99059ff775485246999027b3197955"),
  leg("bsc", "BNB", "USDC", 18, "", "nep141:bnb-0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d.omdep.near", "0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d"),
  leg("sol", "Solana", "USDC", 6, "пополнение от 5 USDC", "nep141:sol-5ce3bf3a31af18be40ba30f721101b4341690186.omft.near", "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"),
  leg("sol", "Solana", "USDT", 6, null, "nep141:sol-c800a4bd850783ccb82c2b2c7e84175443606352.omft.near", "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB"),
  leg("tron", "TRON", "USDT", 6, null, "nep141:tron-d28a265909efecdcee7c5028585214ea0b96f015.omft.near", "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t"),
];

function leg(chain, chainName, token, decimals, note, oneclick, tokenAddress) {
  return {
    id: oneclick || `${chain}:${token}`,
    chain, chainName, token, decimals, note, oneclick, tokenAddress, icon: "",
    kind: chain === "ton" ? "ton" : chain === "sol" ? "sol" : chain === "tron" ? "tron" : "evm",
  };
}

export function findLeg(chain, token) {
  return LEGS.find((item) => item.chain === chain && item.token === token) || null;
}

function kindOf(chain) {
  if (chain === "ton") return "ton";
  if (chain === "sol") return "sol";
  if (chain === "tron") return "tron";
  if (EVM_CHAINS.has(chain)) return "evm";
  return "other";
}

function noteOf(chain, token) {
  if (token === "USDC") return "пополнение от 5 USDC";
  if (chain === "ton" && token === "GRAM") return "одна подпись, без обмена в USDT";
  if (chain === "ton" && token === "USDT") return "USDT в сети TON";
  if (chain === "arb" && token === "USDT") return "на Arbitrum это USDT0";
  return "";
}

function iconSet() {
  try {
    const file = join(dirname(fileURLToPath(import.meta.url)), "..", "icons.json");
    const names = JSON.parse(readFileSync(file, "utf8")).names;
    return new Set(Array.isArray(names) ? names : []);
  } catch {
    return new Set();
  }
}

let catalogCache = { at: 0, legs: null };

export async function listLegs() {
  if (catalogCache.legs && Date.now() - catalogCache.at < 10 * 60 * 1000) return catalogCache.legs;
  const r = await fetch("https://1click.chaindefuser.com/v0/tokens", {
    headers: { accept: "application/json", "user-agent": UA },
    signal: AbortSignal.timeout(12000),
  });
  if (!r.ok) throw new Error("Пул не отдал каталог");
  const rows = await r.json();
  if (!Array.isArray(rows)) throw new Error("Пул не отдал каталог");
  const icons = iconSet();
  const legs = [];
  const seen = new Set();
  for (const row of rows) {
    const token = String(row?.symbol || "").trim();
    const asset = String(row?.assetId || "");
    const chain = String(row?.blockchain || "");
    const decimals = Number(row?.decimals);
    if (!token || !asset || !chain || chain === "hypercore" || asset === HL) continue;
    if (/deprecated/i.test(token)) continue;
    if (!Number.isInteger(decimals) || decimals < 0 || decimals > 36) continue;
    if (seen.has(asset)) continue;
    seen.add(asset);
    const safe = /^[A-Za-z0-9._-]{1,32}$/.test(token) ? token : "";
    legs.push({
      id: asset,
      chain,
      chainName: CHAIN_NAMES[chain] || chain.toUpperCase(),
      token,
      decimals,
      note: noteOf(chain, token),
      oneclick: asset,
      tokenAddress: row.contractAddress || null,
      kind: kindOf(chain),
      icon: safe && icons.has(safe) ? `/icons/${encodeURIComponent(safe)}.svg` : "",
    });
  }
  if (legs.length < 20) throw new Error("Каталог пула слишком короткий");
  const pin = (item) => {
    const i = PIN.indexOf(item.token.toUpperCase());
    return i < 0 ? PIN.length : i;
  };
  legs.sort((a, b) => pin(a) - pin(b) || a.token.localeCompare(b.token) || a.chainName.localeCompare(b.chainName));
  catalogCache = { at: Date.now(), legs };
  return legs;
}

async function resolveLeg(chain, token, id) {
  try {
    const legs = await listLegs();
    if (id) {
      const hit = legs.find((item) => item.id === id || item.oneclick === id);
      if (hit) return hit;
    }
    const hit = legs.find((item) => item.chain === chain && item.token === token);
    if (hit) return hit;
  } catch { /* остаётся короткий список */ }
  return findLeg(chain, token);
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

const HL_PERPS = "0x00000000000000000000000000000000";
const RELAY_CHAIN = {
  eth: 1, op: 10, bsc: 56, pol: 137, arb: 42161, base: 8453,
  gnosis: 100, scroll: 534352, bera: 80094, monad: 143,
  ton: 224235520, sol: 792703809, tron: 728126428, btc: 8253038,
};
const ZERO = "0x0000000000000000000000000000000000000000";
const RELAY_ASSET = {
  "eth:ETH": [ZERO, 18],
  "eth:USDC": ["0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", 6],
  "eth:USDT": ["0xdac17f958d2ee523a2206206994597c13d831ec7", 6],
  "op:ETH": [ZERO, 18],
  "op:USDC": ["0x0b2c639c533813f4aa9d7837caf62653d097ff85", 6],
  "bsc:BNB": [ZERO, 18],
  "bsc:USDC": ["0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d", 18],
  "bsc:USDT": ["0x55d398326f99059ff775485246999027b3197955", 18],
  "pol:USDC": ["0x3c499c542cef5e3811e1192ce70d8cc03d5c3359", 6],
  "pol:USDT": ["0xc2132d05d31c914a87c6611c10748aeb04b58e8f", 6],
  "base:ETH": [ZERO, 18],
  "base:USDC": ["0x833589fcd6edb6e08f4c7c32d4f71b54bda02913", 6],
  "base:USDT": ["0xfde4c96c8593536e31f229ea8f37b2ada2699bb2", 6],
  "arb:ETH": [ZERO, 18],
  "arb:USDC": ["0xaf88d065e77c8cc2239327c5edb3a432268e5831", 6],
  "arb:USDT": ["0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9", 6],
  "ton:GRAM": ["EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c", 9],
  "sol:SOL": ["11111111111111111111111111111111", 9],
  "sol:USDC": ["EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", 6],
  "sol:USDT": ["Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", 6],
  "tron:TRX": ["T9yD14Nj9j7xAB4dbGeiX9h8unkKHxuWwb", 6],
  "tron:USDT": ["TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t", 6],
  "btc:BTC": ["bc1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqmql8k8", 8],
};

function sameAsset(a, b) {
  const x = String(a || "");
  const y = String(b || "");
  if (!x || !y) return false;
  return x.startsWith("0x") || y.startsWith("0x") ? x.toLowerCase() === y.toLowerCase() : x === y;
}

function relayAsset(item) {
  const chainId = RELAY_CHAIN[item.chain];
  const row = RELAY_ASSET[`${item.chain}:${String(item.token || "").toUpperCase()}`];
  if (!chainId || !row) return null;
  const [currency, decimals] = row;
  if (Number(item.decimals) !== decimals) return null;
  const own = String(item.tokenAddress || "").trim();
  if (own && !sameAsset(own, currency)) return null;
  if (!own && currency.startsWith("0x") && currency.toLowerCase() !== ZERO) return null;
  return { chainId, currency, decimals };
}

function relayRefund(item, from) {
  const raw = String(from || "").trim();
  if (item.kind === "ton" && /^(UQ|EQ)[A-Za-z0-9_-]{46}$/.test(raw)) return raw;
  return refundOf(item, from);
}

function humanUnits(amount, decimals) {
  try {
    const n = BigInt(String(amount || "").trim());
    if (n <= 0n) return "";
    const scale = 10n ** BigInt(decimals);
    const whole = n / scale;
    let frac = (n % scale).toString().padStart(Number(decimals), "0").replace(/0+$/, "");
    if (frac.length > 6) frac = frac.slice(0, 6).replace(/0+$/, "");
    const text = frac ? `${whole}.${frac}` : `${whole}`;
    return text === "0" ? "" : text;
  } catch {
    return "";
  }
}

function relayHuman(box, decimals) {
  const fromUnits = humanUnits(box?.amount, decimals);
  if (fromUnits) return fromUnits;
  const formatted = String(box?.amountFormatted || "");
  if (/^\d+(\.\d+)?$/.test(formatted) && Number(formatted) > 0) return formatted;
  return "";
}

function relayUsd(j) {
  const fees = j?.fees || {};
  let usd = 0;
  for (const key of ["execution", "swap", "platform", "app", "gas", "relayer"]) {
    const n = Number(fees[key]?.usd ?? fees[key]?.amountUsd);
    if (n > 0) usd += n;
  }
  if (!(usd > 0.0001)) return "";
  return `≈ ${moneyTrim(usd)} USDC`;
}

function relayTime(j, chain) {
  const est = Number(j?.details?.timeEstimate);
  const quote = Number.isFinite(est) && est > 0 ? Math.round(est) : 0;
  return { timeSec: practicalSec(chain, quote), timeQuote: quote };
}

function relayDepositAddress(j) {
  for (const step of j?.steps || []) {
    const direct = step?.depositAddress?.address;
    if (typeof direct === "string" && direct) return direct;
    for (const item of step?.items || []) {
      const nested = item?.depositAddress?.address;
      if (typeof nested === "string" && nested) return nested;
    }
  }
  return "";
}

function depositOk(item, address) {
  const s = String(address || "");
  if (item.kind === "evm") return /^0x[a-fA-F0-9]{40}$/.test(s);
  if (item.kind === "ton") return /^(EQ|UQ)[A-Za-z0-9_-]{46}$/.test(s) || /^(0|-1):[a-fA-F0-9]{64}$/.test(s);
  if (item.kind === "sol") return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(s);
  if (item.kind === "tron") return /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(s);
  if (item.chain === "btc") return /^(bc1[ac-hj-np-z02-9]{11,87}|[13][1-9A-HJ-NP-Za-km-z]{24,33})$/i.test(s);
  return s.length >= 8 && s.length <= 180 && !/\s/.test(s);
}

async function relayPost(body) {
  const key = String(process.env.RELAY_API_KEY || "").trim();
  if (!key) return null;
  const r = await fetch("https://api.relay.link/quote/v3", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json",
      "x-api-key": key,
    },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify(body),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) return null;
  return j;
}

async function relayIn(item, amount, from, recipient, commit) {
  const asset = relayAsset(item);
  const refund = relayRefund(item, from);
  if (!asset || !refund) return { ok: false };
  const body = {
    user: refund,
    recipient,
    refundTo: refund,
    originChainId: asset.chainId,
    destinationChainId: 1337,
    originCurrency: asset.currency,
    destinationCurrency: HL_PERPS,
    amount: amount.toString(),
    tradeType: "EXACT_INPUT",
  };
  let j = await relayPost(commit ? { ...body, useDepositAddress: true } : body);
  if (!commit && !relayHuman(j?.details?.currencyOut, 8)) {
    j = await relayPost({ ...body, useDepositAddress: true });
  }
  const out = relayHuman(j?.details?.currencyOut, 8);
  if (!j || !out) return { ok: false };
  const address = relayDepositAddress(j);
  if (commit && !depositOk(item, address)) return { ok: false };
  const amountIn = relayHuman(j.details?.currencyIn, asset.decimals);
  return {
    ok: true,
    provider: "Relay",
    netUsdc: out,
    minUsdc: "",
    amountIn,
    fee: feeOf(item.token, amountIn, "USDC", out) || relayUsd(j),
    ...relayTime(j, item.chain),
    depositAddress: commit ? address : "",
    memo: "",
  };
}

async function oneClick(item, amount, refund, recipient, commit) {
  if (!item.oneclick) return { ok: false, error: "У 1Click этого токена нет" };
  const deadline = new Date(Date.now() + POOL_DEADLINE_MS).toISOString();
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
    amountIn: String(q.amountInFormatted || ""),
    fee: feeOf(item.token, q.amountInFormatted, "USDC", out),
    timeQuote: Number(q.timeEstimate) || 0,
    timeSec: practicalSec(item.chain, q.timeEstimate),
    depositAddress: commit ? address : "",
    memo: commit && q.depositMemo ? String(q.depositMemo) : "",
  };
}

export async function quotePool({ chain, token, amount, from, to, commit, id }) {
  const item = await resolveLeg(chain, token, id);
  if (!item) return { ok: false, error: "Этого токена в каталоге нет" };
  const recipient = String(to || "").trim().toLowerCase();
  if (!/^0x[a-f0-9]{40}$/.test(recipient)) return { ok: false, error: "Сначала подключите торговый счёт" };
  const refund = recipientOf(item, from);
  if (!refund) return { ok: false, error: "Нужен адрес в этой сети. На него пул вернёт монеты, если перевод не дойдёт." };
  const base = units(amount, item.decimals);
  if (base == null || base <= 0n) return { ok: false, error: "Введите сумму" };
  if (/usdc|usdt|dai|usd1/i.test(item.token)) {
    const min = 15n * 10n ** BigInt(item.decimals);
    if (base < min) return { ok: false, error: "Меньше 15 $ не принимаем. Вывод от 12 $." };
  }
  let quoted = { ok: false };
  if (process.env.RELAY_API_KEY) {
    try { quoted = await relayIn(item, base, from, recipient, !!commit); }
    catch { quoted = { ok: false }; }
  }
  if (!quoted.ok) {
    try {
      quoted = await oneClick(item, base, refund, recipient, !!commit);
    } catch {
      return { ok: false, error: "Пул не ответил. Деньги не уходили. Symbiosis не подставляем." };
    }
  }
  if (!quoted.ok) return quoted;
  const net = Number(quoted.netUsdc);
  if (Number.isFinite(net) && net > 0 && net < 15) {
    return { ok: false, error: "На счёт придёт меньше 15 $. Вывод от 12 $ — пополните больше." };
  }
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
    amountIn: quoted.amountIn,
    fee: quoted.fee,
    timeQuote: quoted.timeQuote,
    timeSec: quoted.timeSec,
    depositAddress: quoted.depositAddress,
    trackAddress: quoted.depositAddress,
    memo: quoted.memo,
    signatures: 1,
  };
}

function hex0x(raw, bytes, pad) {
  const m = String(raw || "").trim().match(/^0x([0-9a-fA-F]+)$/);
  if (!m || m[1].length < 1 || m[1].length > bytes * 2 || /^0+$/i.test(m[1])) return null;
  const body = pad ? m[1].toLowerCase().padStart(bytes * 2, "0") : m[1].toLowerCase();
  return `0x${body}`;
}

function passAddress(raw) {
  const s = String(raw || "").trim();
  if (s.length < 8 || s.length > 180 || /\s/.test(s) || /[\u0000-\u001f<>"'\\]/.test(s)) return null;
  return s;
}

function recipientOf(item, dest) {
  const chain = item.chain;
  if (item.kind === "evm" || chain === "ton" || chain === "sol" || chain === "tron") return refundOf(item, dest);
  if (chain === "aptos" || chain === "movement" || chain === "sui") return hex0x(dest, 32, true);
  if (chain === "starknet") return hex0x(dest, 32, false);
  if (chain === "fogo") {
    const raw = String(dest || "").trim();
    return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(raw) ? raw : null;
  }
  if (chain === "near") {
    const raw = String(dest || "").trim();
    if (/^[a-f0-9]{64}$/.test(raw)) return raw;
    if (/^[a-z0-9]([a-z0-9._-]{0,62}[a-z0-9])?$/.test(raw) && (raw.includes(".") || raw.length >= 2)) return raw;
    return null;
  }
  if (chain === "btc") {
    const raw = String(dest || "").trim();
    if (/^bc1[ac-hj-np-z02-9]{11,87}$/i.test(raw)) return raw.toLowerCase();
    if (/^[13][1-9A-HJ-NP-Za-km-z]{24,33}$/.test(raw)) return raw;
    return null;
  }
  if (chain === "doge") {
    const raw = String(dest || "").trim();
    return /^D[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(raw) ? raw : null;
  }
  if (chain === "xrp") {
    const raw = String(dest || "").trim();
    return /^r[1-9A-HJ-NP-Za-km-z]{24,34}$/.test(raw) ? raw : null;
  }
  if (chain === "cardano") {
    const raw = String(dest || "").trim();
    return /^addr1[0-9a-z]{20,200}$/.test(raw) ? raw : null;
  }
  if (chain === "bch") {
    const raw = String(dest || "").trim();
    return /^(bitcoincash:)?[qp][0-9a-z]{20,100}$/i.test(raw) ? raw : null;
  }
  if (chain === "stellar") {
    const raw = String(dest || "").trim();
    return /^G[A-Z2-7]{55}$/.test(raw) ? raw : null;
  }
  if (chain === "aleo") {
    const raw = String(dest || "").trim();
    return /^aleo1[0-9a-z]{20,80}$/.test(raw) ? raw : null;
  }
  return passAddress(dest);
}

function sendText(base) {
  const scale = 100000000n;
  const whole = base / scale;
  let frac = (base % scale).toString().padStart(8, "0").replace(/0+$/, "");
  if (frac.length > 6) {
    if (/[1-9]/.test(frac.slice(6))) return "";
    frac = frac.slice(0, 6).replace(/0+$/, "");
  }
  const text = frac ? `${whole}.${frac}` : `${whole}`;
  return text === "0" ? "" : text;
}

async function oneClickOut(item, base, refundTo, recipient, commit) {
  const deadline = new Date(Date.now() + POOL_DEADLINE_MS).toISOString();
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
      slippageTolerance: 100,
      originAsset: HL,
      destinationAsset: item.oneclick,
      amount: base.toString(),
      depositType: "ORIGIN_CHAIN",
      recipient,
      recipientType: "DESTINATION_CHAIN",
      refundTo,
      refundType: "ORIGIN_CHAIN",
      deadline,
    }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    let error = j.message || j.error || "Пул не посчитал вывод";
    if (Array.isArray(error)) error = error.map((x) => x?.message || x).join(", ");
    if (typeof error !== "string") error = "Пул не посчитал вывод";
    if (/recipient is not valid/i.test(error)) error = `Адрес не подходит для сети ${item.chainName}`;
    return { ok: false, error };
  }
  const q = j.quote || j;
  const echoed = j.quoteRequest?.recipient;
  if (echoed) {
    const a = String(echoed);
    const b = String(recipient);
    const same = /^0x/i.test(a) || /^0x/i.test(b) ? a.toLowerCase() === b.toLowerCase() : a === b;
    if (!same) return { ok: false, error: "Пул подставил другой адрес. Деньги не уходили." };
  }
  const out = String(q.amountOutFormatted || "");
  if (!out) return { ok: false, error: "Пул не назвал, сколько придёт" };
  let got;
  try { got = BigInt(String(q.amountIn || "").trim()); }
  catch { return { ok: false, error: "Пул не назвал сумму списания" }; }
  const diff = got > base ? got - base : base - got;
  if (diff > 1n) return { ok: false, error: "Пул изменил сумму. Деньги не уходили." };
  if (q.depositMemo) return { ok: false, error: "Пул просит комментарий к переводу. Одной подписью так не отправляем." };
  const address = typeof q.depositAddress === "string" ? q.depositAddress : "";
  if (commit) {
    if (!/^0x[a-fA-F0-9]{40}$/.test(address)) return { ok: false, error: "Пул не дал адрес одной подписи" };
    if (address.toLowerCase() === "0x2df1c51e09aecf9cacb7bc98cb1742757f163df7") return { ok: false, error: "Этот адрес не пул вывода" };
  }
  return {
    ok: true,
    net: out,
    min: q.minAmountOut ? String(q.minAmountOut) : "",
    fee: feeOf("USDC", q.amountInFormatted, item.token, out),
    timeQuote: Number(q.timeEstimate) || 0,
    timeSec: practicalSec(item.chain, q.timeEstimate),
    depositAddress: commit ? address : "",
  };
}

export async function quoteWithdraw({ chain, token, amount, dest, from, commit, id }) {
  const item = await resolveLeg(chain, token, id);
  if (!item) return { ok: false, error: "Этого токена в каталоге нет" };
  const hl = String(from || "").trim().toLowerCase();
  if (!/^0x[a-f0-9]{40}$/.test(hl)) return { ok: false, error: "Сначала подключите торговый счёт" };
  const base = units(amount, 8);
  const amountSend = base == null ? "" : sendText(base);
  if (base == null || base <= 0n || !amountSend) return { ok: false, error: "Введите сумму" };
  if (base <= 100000000n) return { ok: false, error: "Сумма должна быть больше 1 USDC" };
  const shownDest = item.kind === "evm" ? "" : String(dest || "").trim();
  if (item.chain === "arb" && item.token === "USDC") {
    const to = refundOf(item, dest);
    if (!to) return { ok: false, error: "Нужен адрес в сети Arbitrum" };
    return {
      ok: true,
      mode: "native",
      provider: "Hyperliquid",
      chain: item.chain,
      chainName: item.chainName,
      token: item.token,
      kind: item.kind,
      id: item.id,
      amountSend,
      amountBase: base.toString(),
      dest: to,
      net: "",
      fee: "удерживает Hyperliquid, точную сумму покажет кошелёк",
      timeQuote: 240,
      timeSec: 240,
      depositAddress: "",
      signatures: 1,
    };
  }
  if (!item.oneclick) return { ok: false, error: "Этот токен одной подписью из Hyperliquid не выводится" };
  const recipient = recipientOf(item, dest);
  if (!recipient) return { ok: false, error: "Нужен адрес кошелька в этой сети" };
  let quoted;
  try {
    quoted = await oneClickOut(item, base, hl, recipient, !!commit);
  } catch {
    return { ok: false, error: "Пул не ответил. Деньги не уходили." };
  }
  if (!quoted.ok) return quoted;
  return {
    ok: true,
    mode: "pool",
    provider: "1Click",
    chain: item.chain,
    chainName: item.chainName,
    token: item.token,
    kind: item.kind,
    id: item.id,
    amountSend,
    amountBase: base.toString(),
    dest: item.kind === "evm" ? recipient : shownDest,
    net: quoted.net,
    min: quoted.min,
    fee: quoted.fee,
    timeQuote: quoted.timeQuote,
    timeSec: quoted.timeSec,
    depositAddress: quoted.depositAddress,
    signatures: 1,
  };
}

function relayUi(status) {
  const s = String(status || "").toLowerCase();
  if (s === "success") return { status: "SUCCESS", done: true, failed: false };
  if (s === "refund") return { status: "REFUNDED", done: false, failed: true };
  if (s === "failure") return { status: "FAILED", done: false, failed: true };
  if (s === "depositing") return { status: "KNOWN_DEPOSIT_TX", done: false, failed: false };
  if (s === "pending" || s === "submitted") return { status: "PROCESSING", done: false, failed: false };
  return { status: "PENDING_DEPOSIT", done: false, failed: false };
}

async function relayTrack(address) {
  const key = String(process.env.RELAY_API_KEY || "").trim();
  if (!key) return null;
  const r = await fetch(`https://api.relay.link/requests/v3?depositAddress=${encodeURIComponent(address)}&limit=5`, {
    headers: { accept: "application/json", "x-api-key": key },
    signal: AbortSignal.timeout(8000),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !Array.isArray(j.requests)) return null;
  if (!j.requests.length) return { known: false };
  const row = j.requests.find((item) => item?.status && item.status !== "waiting") || j.requests[0];
  return { known: true, ...relayUi(row.status) };
}

async function oneClickStatus(address) {
  const r = await fetch(`https://1click.chaindefuser.com/v0/status?depositAddress=${encodeURIComponent(address)}`, {
    headers: { accept: "application/json", "user-agent": UA },
    signal: AbortSignal.timeout(12000),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) return { ok: false, error: j.message || "Статус пула не прочитался" };
  const status = String(j.status || "");
  const details = j.swapDetails || {};
  return {
    ok: true,
    status,
    done: status === "SUCCESS",
    failed: status === "FAILED" || status === "REFUNDED",
    incomplete: status === "INCOMPLETE_DEPOSIT",
    out: details.amountOutFormatted || "",
    refunded: details.refundedAmountFormatted || "",
  };
}

async function relayReindex(chain, depositAddress) {
  const key = String(process.env.RELAY_API_KEY || "").trim();
  const chainId = RELAY_CHAIN[chain];
  const address = String(depositAddress || "").trim();
  if (!key || !chainId || address.length < 8) return false;
  const r = await fetch("https://api.relay.link/transactions/deposit-address/reindex", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json",
      "x-api-key": key,
    },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({ chainId, depositAddress: address }),
  });
  return r.ok;
}

export async function withdrawStatus(depositAddress, extra = {}) {
  const address = String(depositAddress || "").trim();
  if (!/^[A-Za-z0-9:._-]{8,180}$/.test(address)) return { ok: false, error: "Нет адреса отправки" };
  let relay = await relayTrack(address).catch(() => null);
  const unseen = !relay?.known || relay.status === "PENDING_DEPOSIT";
  if (extra.reindex && unseen) {
    await relayReindex(extra.chain, address).catch(() => {});
    relay = await relayTrack(address).catch(() => relay);
  }
  const one = await oneClickStatus(address).catch(() => ({ ok: false, error: "Статус пула не прочитался" }));
  if (relay?.known) {
    return {
      ok: true,
      status: relay.status,
      done: relay.done,
      failed: relay.failed,
      incomplete: false,
      out: "",
      refunded: relay.failed ? "1" : "",
    };
  }
  if (one.ok && one.status) return one;
  if (relay) {
    return { ok: true, status: "PENDING_DEPOSIT", done: false, failed: false, incomplete: false, out: "", refunded: "" };
  }
  return one.ok ? one : { ok: false, error: one.error || "Статус пула не прочитался" };
}
