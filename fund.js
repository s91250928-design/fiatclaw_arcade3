/* Пополнение: каталог токена и сети, одна подпись, USDC на торговый счёт.
   Старый обмен GRAM → USDT и вторая подпись отсюда не вызываются.
   TON — официальное окно TON Connect UI 5: Telegram Wallet первым, остальные кошельки на месте. */

const { TonConnectUI, toUserFriendlyAddress } = window.TON_CONNECT_UI;

const BRIDGE = "0x2df1c51e09aecf9cacb7bc98cb1742757f163df7";
const fundDlg = document.getElementById("fundDialog");
const tonui = new TonConnectUI({
  manifestUrl: location.origin + "/api/ton-manifest",
  language: "ru",
});
let fundAsset = "gram";
let fundLeg = null;
let fundMode = "wallet";
let fundQuoted = null;
const fundExtra = {};
let fundSpot = null;
let fundAs = "usdc";
let creditGen = 0;
let fundBusy = 0;
let fundShield = 0;
let fundShownFor = "";
let fundQuoting = false;
let fundTimer = 0;
let tonAddr = "";
let solAddr = "";
let tronAddr = "";
let run = 0;
let crediting = 0;

function fundAddr() {
  const live = window.totumWallet?.addr?.();
  if (typeof live === "string" && /^0x[0-9a-fA-F]{40}$/.test(live)) return live.toLowerCase();
  if (!document.body.classList.contains("connected")) return "";
  try {
    const a = JSON.parse(localStorage.getItem("totum.conn") || "{}").addr || "";
    return /^0x[0-9a-fA-F]{40}$/.test(a) ? a.toLowerCase() : "";
  } catch { return ""; }
}

function fundShort(a) {
  return a ? `${a.slice(0, 6)}…${a.slice(-4)}` : "кошелёк не подключён";
}

function units(raw) {
  const t = String(raw ?? "").trim().replace(",", ".");
  if (!/^\d+(\.\d{1,6})?$/.test(t)) return null;
  const [a, b = ""] = t.split(".");
  return BigInt(a) * 1000000n + BigInt(b.padEnd(6, "0"));
}

function setTon(wallet) {
  const raw = wallet?.account?.address || "";
  tonAddr = raw ? toUserFriendlyAddress(raw) : "";
  const btn = document.getElementById("fundTon");
  if (btn) btn.textContent = tonAddr ? fundShort(tonAddr) : "Подключить кошелёк";
  const box = document.getElementById("fundWallets");
  if (box) box.hidden = true;
  if (fundLeg) fundDescribe();
  try { if (document.getElementById("withdrawDialog")?.open) { wdOwnText(); wdGate(); } } catch { /* окно вывода ещё не собрано */ }
}

tonui.onStatusChange(setTon);

let reopenFund = false;
let reopenWd = false;
let viewHold = null;
const RESUME_KEY = "totum.fund.resume";

function viewSnap() {
  const pane = document.querySelector("#pgAssets [data-azpane]:not([hidden])");
  return {
    app: document.body.dataset.app || "",
    az: pane?.dataset.azpane || "",
    scroll: document.scrollingElement ? document.scrollingElement.scrollTop : 0,
  };
}
function viewRestore(snap) {
  if (!snap) return;
  const app = /^[a-z]{2,16}$/.test(snap.app || "") ? snap.app : "";
  const az = /^[a-z]{2,12}$/.test(snap.az || "") ? snap.az : "";
  if (app && document.body.dataset.app !== app) {
    document.querySelector(`#mnav [data-app="${app}"]`)?.click();
  }
  if (az) {
    const pane = document.querySelector("#pgAssets [data-azpane]:not([hidden])");
    if ((pane?.dataset.azpane || "") !== az) document.querySelector(`#pgAssets [data-az="${az}"]`)?.click();
  }
  const top = Number(snap.scroll);
  if (document.scrollingElement && top > 0 && top < 100000) document.scrollingElement.scrollTop = top;
}
function armClickLock(ms) {
  fundShield = Math.max(fundShield, Date.now() + ms);
  if (armClickLock.on) return;
  armClickLock.on = true;
  const stop = (e) => {
    if (!fundBusy && Date.now() > fundShield) return;
    if (!e.isTrusted) return;
    const path = typeof e.composedPath === "function" ? e.composedPath() : [];
    const inside = path.some((n) => {
      if (!n) return false;
      const name = n.nodeName || "";
      return n.id === "fundDialog" || n.id === "withdrawDialog" || n.id === "walletPick" || name === "WCM-MODAL" || name.startsWith("W3M-") || name.startsWith("WUI-");
    });
    if (inside) return;
    e.preventDefault();
    e.stopPropagation();
  };
  document.addEventListener("pointerdown", stop, true);
  document.addEventListener("pointerup", stop, true);
  document.addEventListener("click", stop, true);
}
function pageShield() {
  armClickLock(1000);
  return new Promise((r) => setTimeout(r, 0));
}
function saveResume(leg, snap) {
  try {
    const row = {
      app: snap?.app || "",
      az: snap?.az || "",
      scroll: snap?.scroll || 0,
      at: Date.now(),
    };
    if (leg?.id && leg.token && leg.chain) {
      row.id = leg.id;
      row.chain = leg.chain;
      row.token = leg.token;
      row.kind = leg.kind || "other";
      row.chainName = leg.chainName || leg.chain;
      row.tokenAddress = leg.tokenAddress || "";
      row.icon = leg.icon || "";
      row.note = leg.note || "";
    }
    sessionStorage.setItem(RESUME_KEY, JSON.stringify(row));
  } catch { /* приватное окно без хранилища */ }
}
function clearResume() {
  try { sessionStorage.removeItem(RESUME_KEY); } catch { /* уже пусто */ }
}
function restoreSheets() {
  viewRestore(viewHold);
  clearResume();
  if (reopenFund) {
    reopenFund = false;
    if (fundDlg && !fundDlg.open) {
      fundDlg.showModal();
      pinDlg(fundDlg);
      fundDescribe();
    }
  }
  if (reopenWd) {
    reopenWd = false;
    const dlg = document.getElementById("withdrawDialog");
    if (dlg && !dlg.open) {
      dlg.showModal();
      pinDlg(dlg);
      try { wdOwnText(); wdGate(); } catch { /* окно вывода ещё не собрано */ }
    }
  }
}
tonui.onModalStateChange((state) => {
  if (state.status !== "closed") return;
  armClickLock(500);
  fundBusy = Math.max(0, fundBusy - 1);
  restoreSheets();
});

async function openTonWallets() {
  reopenFund = !!(fundDlg && fundDlg.open);
  reopenWd = !!document.getElementById("withdrawDialog")?.open;
  viewHold = viewSnap();
  if (reopenFund && fundLeg) saveResume(fundLeg, viewHold);
  else saveResume(null, viewHold);
  fundBusy += 1;
  let opened = false;
  try {
    await pageShield();
    if (reopenFund && fundDlg?.open) fundDlg.close();
    if (reopenWd) document.getElementById("withdrawDialog")?.close();
    try { if (tonui.connected) await tonui.disconnect(); } catch { /* нет сессии */ }
    await tonui.openModal();
    opened = true;
  } catch (e) {
    restoreSheets();
    throw e;
  } finally {
    if (!opened) {
      armClickLock(500);
      fundBusy = Math.max(0, fundBusy - 1);
    }
  }
}
window.totumOpenTon = openTonWallets;

document.getElementById("fundTon")?.addEventListener("click", () => {
  if (tonAddr) { tonui.disconnect(); setTon(null); return; }
  openTonWallets();
});

document.getElementById("fundAssets")?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-asset]");
  if (!b) return;
  fundAsset = b.dataset.asset;
  for (const n of document.querySelectorAll("#fundAssets button")) n.classList.toggle("on", n === b);
  const min = document.getElementById("fundMin");
  if (min) min.textContent = fundAsset === "gram" ? "Минимум 1 GRAM. На бирже ордер открывается от 10 USDC." : "Минимум 10 USDT. На бирже ордер открывается от 10 USDC.";
});

function fundAck(prefix) {
  return {
    addr: !!document.getElementById(prefix + "AddrOk")?.checked,
    floor: !!document.getElementById(prefix + "MinOk")?.checked,
  };
}
function fundResetAck(prefix) {
  for (const id of [prefix + "AddrOk", prefix + "MinOk"]) {
    const box = document.getElementById(id);
    if (box) box.checked = false;
  }
}
function fundNum(id) {
  const n = Number(String(document.getElementById(id)?.value || "").replace(",", ".").trim());
  return Number.isFinite(n) ? n : NaN;
}
function fundDollar(leg) {
  return !leg || /usdc|usdt|dai|usd1/i.test(String(leg.token || ""));
}
function fundBlock(prefix, amtId, leg) {
  const c = fundAck(prefix);
  const fromWallet = prefix === "fund" && fundMode === "wallet";
  if (!fromWallet && !c.addr) return "Отметьте, что адрес ваш.";
  if (!c.floor) return "Отметьте: пополнение от 15 $, вывод от 12 $.";
  const n = fundNum(amtId);
  if (!(n > 0)) return "Введите сумму.";
  if (fundDollar(leg) && n < 15) return "Меньше 15 $ не принимаем. Вывод от 12 $.";
  return "";
}
function fundQuoteBlock(j) {
  const net = Number(String(j?.netUsdc ?? "").replace(",", "."));
  if (Number.isFinite(net) && net > 0 && net < 15) return "На счёт придёт меньше 15 $. Вывод от 12 $ — пополните больше.";
  return "";
}
function fundGate() {
  const ex = document.getElementById("fundExGo");
  if (ex) ex.disabled = !!fundBlock("fund", "fundAmt", fundLeg);
  const hl = document.getElementById("fundHl");
  if (hl) hl.disabled = !!fundBlock("fundHl", "fundHlAmt", { token: "USDC" });
  const go = document.getElementById("fundGo");
  if (go && !(fundLeg && fundLinked(fundLeg))) go.disabled = false;
  if (go && fundLeg && fundLinked(fundLeg)) go.disabled = !!fundBlock("fund", "fundAmt", fundLeg);
}
function paintFullAddr(inputId, outId) {
  const raw = String(document.getElementById(inputId)?.value || "").trim();
  const out = document.getElementById(outId);
  if (!out) return;
  out.hidden = raw.length < 8;
  out.textContent = raw;
}

function fundHide(id) {
  if (id === "fundErr" || id === "fundOut") {
    document.querySelectorAll("[data-fund-err],[data-fund-ok]").forEach((n) => { n.hidden = true; });
    return;
  }
  const n = document.getElementById(id);
  if (n) n.hidden = true;
}

let fundSnd;
function fundSilence() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  try {
    const ctx = fundSilence.ctx || (fundSilence.ctx = new Ctx());
    if (ctx.state === "suspended") ctx.resume();
    const buf = ctx.createBuffer(1, 1, 22050);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    src.start(0);
  } catch { /* без звука тоже можно нажать */ }
}
function fundUnlock() {
  fundSilence();
}
function fundChime() {
  try {
    fundSnd ||= new Audio("fund-ok.wav?v=1795123000");
    fundSnd.volume = 0.9;
    fundSnd.currentTime = 0;
    const play = fundSnd.play();
    if (play) play.catch(() => {});
  } catch { /* звук не обязателен */ }
}
document.addEventListener("pointerdown", () => fundSilence(), { once: true });

function focusAmt(el) {
  if (!el) return;
  const scroller = el.closest(".dlg-body") || el.closest("dialog");
  if (scroller && innerWidth <= 900) {
    const box = scroller.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const room = Math.min(box.bottom, innerHeight * 0.46);
    if (r.bottom > room) scroller.scrollTop += r.bottom - room;
    else if (r.top < box.top) scroller.scrollTop += r.top - box.top;
  }
  try { el.focus({ preventScroll: true }); }
  catch { try { el.focus(); } catch { /* поле ещё не на экране */ } }
}

function fundArm() {
  for (const id of ["fundHlAmt", "fundAmt", "wdAmt"]) {
    const amt = document.getElementById(id);
    if (!amt || amt.dataset.arm) continue;
    amt.dataset.arm = "1";
    amt.readOnly = false;
  }
}

async function fundLook() {
  const hl = document.getElementById("fundHlBox");
  const to = fundAddr();
  if (hl) hl.hidden = !to;
  if (!to) return;
  try {
    const r = await fetch("/api/fund-status?address=" + to);
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ok) return;
    const amt = document.getElementById("fundHlAmt");
    if (j.usdcOk && amt && !amt.value) amt.value = j.usdc;
  } catch { /* сеть ещё не ответила */ }
}

function fundWatch() {
  clearInterval(fundTimer);
  fundLook();
  fundTimer = setInterval(fundLook, 15000);
}

function keeperTrade() {
  if (/Keeper|Tonkeeper/i.test(navigator.userAgent || "")) return true;
  const eth = window.ethereum;
  if (eth && (eth.isKeeper || eth.isTonkeeper || /keeper|tonkeeper/i.test(String(eth.name || "")))) return true;
  try {
    const rdns = JSON.parse(localStorage.getItem("totum.conn") || "{}").rdns || "";
    return /keeper|tonkeeper/i.test(rdns);
  } catch { return false; }
}

function fundKeeperNote() {
  const box = document.getElementById("fundKeeper");
  const go = document.getElementById("fundKeeperGo");
  const addr = fundAddr();
  if (box) box.textContent = addr ? "Подтвердите в кошельке. Спишется только введённая сумма." : "Сначала подключите кошелёк.";
  if (go) go.hidden = !!addr;
}

const FUND_LEGS = [
  { id: "gram", chain: "ton", chainName: "TON", token: "GRAM", kind: "ton", note: "одна подпись, без обмена в USDT", icon: "/icons/GRAM.svg", tokenAddress: "" },
  { id: "ton-usdt", chain: "ton", chainName: "TON", token: "USDT", kind: "ton", note: "USDT в сети TON", icon: "/icons/USDT.svg", tokenAddress: "" },
  { id: "eth-usdt", chain: "eth", chainName: "Ethereum", token: "USDT", kind: "evm", note: "", icon: "/icons/USDT.svg", tokenAddress: "0xdac17f958d2ee523a2206206994597c13d831ec7" },
  { id: "eth-usdc", chain: "eth", chainName: "Ethereum", token: "USDC", kind: "evm", note: "пополнение от 5 USDC", icon: "/icons/USDC.svg", tokenAddress: "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48" },
  { id: "bnb", chain: "bsc", chainName: "BNB", token: "BNB", kind: "evm", note: "", icon: "/icons/BNB.svg", tokenAddress: "" },
];
const TW = {
  eth: "ethereum", bsc: "smartchain", arb: "arbitrum", base: "base", pol: "polygon", op: "optimism",
  avax: "avalanchec", gnosis: "xdai", scroll: "scroll", bera: "berachain", sol: "solana", tron: "tron",
  ton: "ton", near: "near", sui: "sui", aptos: "aptos", btc: "bitcoin",
};
const EVM_NETS = {
  eth: { id: "0x1", name: "Ethereum", native: "ETH", rpc: "https://ethereum.publicnode.com", scan: "https://etherscan.io" },
  arb: { id: "0xa4b1", name: "Arbitrum One", native: "ETH", rpc: "https://arb1.arbitrum.io/rpc", scan: "https://arbiscan.io" },
  base: { id: "0x2105", name: "Base", native: "ETH", rpc: "https://mainnet.base.org", scan: "https://basescan.org" },
  bsc: { id: "0x38", name: "BNB Smart Chain", native: "BNB", rpc: "https://bsc-dataseed.binance.org", scan: "https://bscscan.com" },
  pol: { id: "0x89", name: "Polygon", native: "POL", rpc: "https://polygon-rpc.com", scan: "https://polygonscan.com" },
  op: { id: "0xa", name: "Optimism", native: "ETH", rpc: "https://mainnet.optimism.io", scan: "https://optimistic.etherscan.io" },
  avax: { id: "0xa86a", name: "Avalanche", native: "AVAX", rpc: "https://api.avax.network/ext/bc/C/rpc", scan: "https://snowtrace.io" },
  gnosis: { id: "0x64", name: "Gnosis", native: "xDAI", rpc: "https://rpc.gnosischain.com", scan: "https://gnosisscan.io" },
  scroll: { id: "0x82750", name: "Scroll", native: "ETH", rpc: "https://rpc.scroll.io", scan: "https://scrollscan.com" },
  bera: { id: "0x138de", name: "Berachain", native: "BERA", rpc: "https://rpc.berachain.com", scan: "https://berascan.com" },
};

function fundLegs() {
  return FUND_LEGS;
}

function fundAlias(chain) {
  return {
    ton: "тон gram грам toncoin",
    eth: "эфир ethereum",
    bsc: "bnb бнб binance",
    tron: "трон trx trc",
    sol: "солана solana",
    arb: "арбитрум arbitrum",
    base: "base бейс",
    pol: "полигон polygon matic",
    op: "optimism оптицизм",
    avax: "avalanche авакс",
    btc: "биткоин bitcoin",
  }[chain] || "";
}

const TOKEN_PIN = ["USDT", "USDC", "ETH", "WETH", "BNB", "WBNB", "SOL", "TRX", "GRAM", "TON", "BTC", "WBTC"];
let fundView = "tokens";
let fundSym = "";
let wdView = "tokens";
let wdSym = "";
let fundWcWarm = 0;

function tokenKey(leg) {
  return String(leg?.token || "").toUpperCase();
}
function ruCount(k, one, few, many) {
  const a = k % 10;
  const b = k % 100;
  if (a === 1 && b !== 11) return one;
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return few;
  return many;
}
function groupTokens(legs) {
  const map = new Map();
  for (const leg of legs) {
    const key = tokenKey(leg);
    if (!key) continue;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(leg);
  }
  const groups = [...map.values()];
  groups.sort((a, b) => {
    const pa = TOKEN_PIN.indexOf(tokenKey(a[0]));
    const pb = TOKEN_PIN.indexOf(tokenKey(b[0]));
    const da = pa < 0 ? 99 : pa;
    const db = pb < 0 ? 99 : pb;
    if (da !== db) return da - db;
    return tokenKey(a[0]).localeCompare(tokenKey(b[0]));
  });
  for (const group of groups) group.sort((a, b) => String(a.chainName).localeCompare(String(b.chainName), "ru"));
  return groups;
}
function fundChainAvatar(leg) {
  const tw = TW[leg.chain];
  const urls = tw ? [`https://assets-cdn.trustwallet.com/blockchains/${tw}/info/logo.png`] : [];
  if (!urls.length) {
    const letter = document.createElement("span");
    letter.className = "fund-letter";
    letter.textContent = String(leg.chainName || "?").slice(0, 1).toUpperCase();
    return letter;
  }
  const img = document.createElement("img");
  img.className = "fund-ico";
  img.alt = "";
  img.referrerPolicy = "no-referrer";
  img.addEventListener("error", () => {
    const letter = document.createElement("span");
    letter.className = "fund-letter";
    letter.textContent = String(leg.chainName || "?").slice(0, 1).toUpperCase();
    img.replaceWith(letter);
  });
  img.src = urls[0];
  return img;
}
function fundRow(opts) {
  const b = document.createElement("button");
  b.type = "button";
  if (opts.id) b.dataset.id = opts.id;
  if (opts.token) b.dataset.token = opts.token;
  if (opts.back) b.dataset.back = opts.back;
  if (opts.back) b.className = "fund-back";
  const main = document.createElement("span");
  main.className = "fund-main";
  const text = document.createElement("span");
  const name = document.createElement("b");
  name.textContent = opts.title;
  const sub = document.createElement("small");
  sub.textContent = opts.sub || "";
  text.append(name, sub);
  main.append(opts.avatar, text);
  b.append(main);
  if (opts.side) {
    const net = document.createElement("span");
    net.className = "fund-net";
    net.textContent = opts.side;
    b.append(net);
  }
  return b;
}
function fundCount(shown, total, query, kind) {
  const n = document.getElementById("fundCount");
  if (!n) return;
  if (kind === "net") {
    n.textContent = query ? `Найдено ${shown}` : `${total} ${ruCount(total, "сеть", "сети", "сетей")}`;
    return;
  }
  n.textContent = query ? `Найдено ${shown}` : `${total} ${ruCount(total, "токен", "токена", "токенов")}`;
}

function fundAvatar(leg) {
  const urls = [];
  if (leg.icon) urls.push(leg.icon);
  else if (/^[A-Za-z0-9._-]{1,32}$/.test(leg.token || "")) urls.push(`/icons/${leg.token}.svg`);
  const tw = TW[leg.chain];
  if (tw && leg.tokenAddress && /^0x[a-fA-F0-9]{40}$/.test(leg.tokenAddress)) urls.push(`https://assets-cdn.trustwallet.com/blockchains/${tw}/assets/${checksumAddress(leg.tokenAddress)}/logo.png`);
  else if (tw && leg.tokenAddress) urls.push(`https://assets-cdn.trustwallet.com/blockchains/${tw}/assets/${leg.tokenAddress}/logo.png`);
  else if (tw) urls.push(`https://assets-cdn.trustwallet.com/blockchains/${tw}/info/logo.png`);
  if (!urls.length) {
    const letter = document.createElement("span");
    letter.className = "fund-letter";
    letter.textContent = String(leg.token || "?").slice(0, 1).toUpperCase();
    return letter;
  }
  const img = document.createElement("img");
  img.className = "fund-ico";
  img.alt = "";
  img.referrerPolicy = "no-referrer";
  let step = 0;
  img.addEventListener("error", () => {
    step += 1;
    if (step < urls.length) { img.src = urls[step]; return; }
    const letter = document.createElement("span");
    letter.className = "fund-letter";
    letter.textContent = String(leg.token || "?").slice(0, 1).toUpperCase();
    img.replaceWith(letter);
  });
  img.src = urls[0];
  return img;
}

function fundPaint() {
  const box = document.getElementById("fundList");
  if (!box) return;
  const q = String(document.getElementById("fundSearch")?.value || "").trim().toLowerCase();
  const all = fundLegs();
  box.replaceChildren();
  if (fundView === "nets" && fundSym) {
    const nets = all.filter((leg) => tokenKey(leg) === fundSym);
    const rows = nets.filter((leg) => !q || `${leg.chainName} ${leg.chain} ${fundAlias(leg.chain)}`.toLowerCase().includes(q));
    fundCount(rows.length, nets.length, q, "net");
    const frag = document.createDocumentFragment();
    frag.appendChild(fundRow({ back: "tokens", title: "Все токены", sub: fundSym, avatar: fundAvatar(nets[0] || { token: fundSym }) }));
    if (!rows.length) {
      const p = document.createElement("p");
      p.className = "muted small";
      p.style.padding = "12px";
      p.textContent = "Такой сети нет";
      frag.appendChild(p);
    } else {
      for (const leg of rows) {
        frag.appendChild(fundRow({
          id: leg.id,
          title: leg.chainName,
          sub: fundLaneShort(leg),
          avatar: fundChainAvatar(leg),
        }));
      }
    }
    box.appendChild(frag);
    return;
  }
  const groups = groupTokens(all).filter((group) => !q || group.some((leg) => `${leg.token} ${leg.chainName} ${leg.chain} ${fundAlias(leg.chain)}`.toLowerCase().includes(q)));
  fundCount(groups.length, groupTokens(all).length, q, "token");
  if (!groups.length) {
    const p = document.createElement("p");
    p.className = "muted small";
    p.style.padding = "12px";
    p.textContent = "Такого токена в каталоге нет";
    box.appendChild(p);
    return;
  }
  const frag = document.createDocumentFragment();
  for (const group of groups) {
    const leg = group[0];
    frag.appendChild(fundRow({
      token: tokenKey(leg),
      title: leg.token,
      sub: `${group.length} ${ruCount(group.length, "сеть", "сети", "сетей")}`,
      avatar: fundAvatar(leg),
    }));
  }
  box.appendChild(frag);
}

function fundCatalog() {
  fundLeg = null;
  fundView = "tokens";
  fundSym = "";
  const pick = document.getElementById("fundPick");
  const pay = document.getElementById("fundPay");
  if (pick) pick.hidden = false;
  if (pay) pay.hidden = true;
  fundHideSend();
  fundPaint();
}

function fundLinked(leg) {
  if (!leg) return "";
  if (leg.kind === "ton") return tonAddr || "";
  if (leg.kind === "evm") return fundAddr();
  if (leg.kind === "sol") return solAddr || fundExtra.sol || "";
  if (leg.kind === "tron") return tronAddr || "";
  return fundExtra[leg.chain] || "";
}

const WC_NS = {
  aptos: { ns: "aptos", chains: ["aptos:1"], methods: ["aptos_signAndSubmitTransaction", "aptos_signTransaction"], events: ["accountsChanged"] },
  sui: { ns: "sui", chains: ["sui:mainnet"], methods: ["sui_signTransaction", "sui_signAndExecuteTransaction", "sui_signAndExecuteTransactionBlock", "sui_signPersonalMessage"], events: ["accountChanged"] },
  sol: { ns: "solana", chains: ["solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp"], methods: ["solana_signTransaction", "solana_signAndSendTransaction", "solana_signMessage"], events: [] },
  near: { ns: "near", chains: ["near:mainnet"], methods: ["near_signTransaction", "near_signTransactions", "near_signMessage"], events: [] },
};
const wcSessions = {};
function wcSpec(leg) {
  if (!leg) return null;
  if (WC_NS[leg.chain]) return WC_NS[leg.chain];
  if (leg.kind !== "evm") return null;
  const net = EVM_NETS[leg.chain];
  const id = Number.parseInt(net?.id || "", 16);
  if (!net || !Number.isInteger(id)) return null;
  return {
    ns: "eip155",
    chains: [`eip155:${id}`],
    methods: ["eth_sendTransaction", "personal_sign", "eth_signTypedData_v4", "wallet_switchEthereumChain", "wallet_addEthereumChain"],
    events: ["chainChanged", "accountsChanged"],
  };
}
function fundNoInject(leg) {
  if (!leg) return false;
  if (leg.kind === "ton" || leg.kind === "evm" || leg.kind === "sol" || leg.kind === "tron") return false;
  return !chainProvider(leg);
}
function fundUseWc(leg) {
  if (!wcSpec(leg) || leg.kind === "evm") return false;
  if (leg.kind === "sol") return !solProvider();
  if (leg.kind === "ton" || leg.kind === "tron") return false;
  return !chainProvider(leg);
}
function fundSource() {
  return fundLinked(fundLeg);
}

function fundWalletKind(leg) {
  return !!leg && (leg.kind === "ton" || leg.kind === "evm" || leg.kind === "sol" || leg.kind === "tron");
}

function fundModeDefault() {
  return "wallet";
}

function fundHideSend() {
  const box = document.getElementById("fundSend");
  if (box) box.hidden = true;
  fundQuoted = null;
}

function fundPlaceholder(leg) {
  const chain = leg?.chain || "";
  if (chain === "ton" || leg?.kind === "ton") return "UQ…";
  if (chain === "sol" || chain === "fogo" || leg?.kind === "sol") return "Адрес Solana";
  if (chain === "tron" || leg?.kind === "tron") return "T…";
  if (chain === "btc") return "bc1…";
  if (chain === "near") return "имя.near";
  if (chain === "xrp") return "r…";
  if (leg?.kind === "evm" || chain === "aptos" || chain === "movement" || chain === "sui" || chain === "starknet") return "0x…";
  return "Адрес в этой сети";
}

function fundRefundCheck(raw) {
  const prev = wdLeg;
  wdLeg = fundLeg;
  try { return wdAddressState(raw); }
  finally { wdLeg = prev; }
}

function fundPaintRefund() {
  const state = fundRefundCheck(document.getElementById("fundFrom")?.value || "");
  const line = document.getElementById("fundRefundState");
  if (!line) return state;
  line.classList.remove("pos", "neg");
  if (state.empty) { line.textContent = ""; return state; }
  line.textContent = state.text;
  line.classList.add(state.ok ? "pos" : "neg");
  return state;
}

function fundApplyMode() {
  const wallet = document.getElementById("fundWalletPane");
  const ex = document.getElementById("fundExPane");
  document.querySelectorAll("#fundMode button").forEach((b) => b.classList.toggle("on", b.dataset.mode === fundMode));
  if (wallet) wallet.hidden = fundMode !== "wallet";
  if (ex) ex.hidden = fundMode !== "exchange";
  const addrAck = document.getElementById("fundAddrAck");
  if (addrAck) addrAck.hidden = fundMode !== "exchange";
  if (fundMode !== "exchange") {
    const box = document.getElementById("fundAddrOk");
    if (box) box.checked = false;
  }
  fundDescribe();
}

function fundDescribe() {
  const leg = fundLeg;
  const go = document.getElementById("fundGo");
  const other = document.getElementById("fundOtherWallet");
  const choice = document.getElementById("fundChoice");
  const min = document.getElementById("fundMin");
  const line = document.getElementById("fundFromLine");
  const note = document.getElementById("fundRefundNote");
  const label = document.getElementById("fundFromLabel");
  const input = document.getElementById("fundFrom");
  if (!leg) return;
  fundSyncCredit();
  if (choice) choice.textContent = `${leg.token} · ${leg.chainName}`;
  const minText = "Пополнение от 15 $. Вывод от 12 $.";
  if (min) min.textContent = minText;
  fundPaintLive(fundLane(leg));
  fundSchedulePreview();
  if (label) label.textContent = `Адрес возврата в сети ${leg.chainName}`;
  if (note) note.textContent = `Если пул не доведёт обмен, монеты вернутся сюда. Укажите свой адрес в сети ${leg.chainName} — тот, с которого отправляете. На чужой адрес возврат не вернуть.`;
  if (input) input.placeholder = fundPlaceholder(leg);
  const src = fundLinked(leg);
  const otherNote = document.getElementById("fundOtherNote");
  const crediting = fundAs === "token" && fundSpot;
  if (other) {
    other.hidden = !src;
    other.textContent = "Сменить кошелёк";
  }
  if (otherNote) {
    const trading = leg.kind === "evm" && !!src;
    otherNote.hidden = !trading;
    otherNote.textContent = "Смена кошелька тем же окном, что вход.";
  }
  if (src && crediting) {
    if (line) line.textContent = `Одна отправка ${fundSpot.name} с торгового счёта. Обмена в USDC нет, разрешения на всё не просим.`;
    if (go) go.textContent = `Зачислить ${fundSpot.name}`;
    fundGate();
    return;
  }
  if (src) {
    if (line) line.textContent = `С кошелька ${fundShort(src)}. Одно подтверждение — USDC идёт на торговый счёт. Адрес возврата подставим сами.`;
    if (go) go.textContent = "Пополнить";
    fundGate();
    return;
  }
  if (fundUseWc(leg)) {
    if (!fundWcWarm) {
      fundWcWarm = 1;
      import("./wc-pick.js?v=1797709600").then((m) => m.warmup()).catch(() => {});
    }
    if (line) line.textContent = crediting
      ? `Сначала подключите торговый счёт: ${fundSpot.name} зачисляется только с него.`
      : `WalletConnect: любой кошелёк, в котором есть сеть ${leg.chainName}.`;
    if (go) go.textContent = crediting ? "Подключить торговый счёт" : "Подключить кошелёк";
    fundGate();
    return;
  }
  if (fundNoInject(leg)) {
    if (line) line.textContent = `Кошельки ${leg.chainName} WalletConnect не отдают. Вкладка «С биржи»: сумма от 15 $, обе галочки, свой адрес.`;
    if (go) go.textContent = "Адрес и QR";
    fundGate();
    return;
  }
  if (line) line.textContent = crediting
    ? `Подключите торговый счёт. ${fundSpot.name} уйдёт с него на спот, без обмена.`
    : `Подключите кошелёк сети ${leg.chainName}. Одно подтверждение, адрес возврата вписывать не нужно.`;
  if (go) go.textContent = leg.kind === "ton" ? "TON Connect" : (crediting ? "Подключить торговый счёт" : "Подключить кошелёк");
  fundGate();
}

function fundOpenLeg(leg) {
  fundLeg = leg;
  fundMode = fundModeDefault(leg);
  fundAs = "usdc";
  fundSpot = null;
  const miss = document.getElementById("fundCreditMiss");
  if (miss) miss.hidden = true;
  const credit = document.getElementById("fundCredit");
  if (credit) credit.hidden = true;
  fundHide("fundOut");
  fundHide("fundErr");
  fundHideSend();
  const from = document.getElementById("fundFrom");
  if (from) from.value = "";
  paintFullAddr("fundFrom", "fundFromFull");
  fundResetAck("fund");
  const pick = document.getElementById("fundPick");
  const pay = document.getElementById("fundPay");
  if (pick) pick.hidden = true;
  if (pay) pay.hidden = false;
  const wallets = document.getElementById("fundWallets");
  if (wallets) wallets.hidden = true;
  fundApplyMode();
  fundPaintRefund();
  focusAmt(document.getElementById("fundAmt"));
  paintCredit();
}

function fundShow() {
  if (fundBusy || Date.now() < fundShield) return;
  fundHide("fundOut");
  fundHide("fundErr");
  const search = document.getElementById("fundSearch");
  if (search) search.value = "";
  fundCatalog();
  fundDlg.showModal();
  pinDlg(fundDlg);
  fundArm();
  if (document.activeElement === search) search.blur();
  try { fundDlg.focus({ preventScroll: true }); } catch { try { fundDlg.focus(); } catch { /* диалог уже на экране */ } }
  requestAnimationFrame(() => {
    if (document.activeElement === search) search.blur();
  });
  fetch("/api/fund-status?catalog=1").then((r) => r.json()).then((j) => {
    if (!fundDlg?.open || !Array.isArray(j.legs) || j.legs.length < 20) return;
    const fresh = j.legs.filter((leg) => leg?.token && !/deprecated/i.test(leg.token));
    if (fresh.length < 20) return;
    FUND_LEGS.splice(0, FUND_LEGS.length, ...fresh.map((leg) => ({
      id: String(leg.id || `${leg.chain}:${leg.token}`),
      chain: leg.chain,
      chainName: leg.chainName || leg.chain,
      token: leg.token,
      kind: leg.kind || "other",
      note: leg.note || "",
      icon: leg.icon || "",
      tokenAddress: leg.tokenAddress || "",
    })));
    if (!fundLeg) fundPaint();
  }).catch(() => {});
}

window.addEventListener("focus", () => { if (fundLeg && fundDlg?.open) fundDescribe(); });
document.getElementById("fundList")?.addEventListener("click", (e) => {
  const back = e.target.closest("button[data-back]");
  if (back) {
    fundView = "tokens";
    fundSym = "";
    const search = document.getElementById("fundSearch");
    if (search) search.value = "";
    fundPaint();
    return;
  }
  const tok = e.target.closest("button[data-token]");
  if (tok) {
    fundSym = tok.dataset.token || "";
    fundView = "nets";
    const search = document.getElementById("fundSearch");
    if (search) search.value = "";
    fundPaint();
    return;
  }
  const b = e.target.closest("button[data-id]");
  if (!b) return;
  const leg = fundLegs().find((item) => item.id === b.dataset.id);
  if (!leg) return;
  fundOpenLeg(leg);
});
document.getElementById("fundBack")?.addEventListener("click", () => {
  fundHide("fundOut");
  fundHide("fundErr");
  fundLeg = null;
  fundView = fundSym ? "nets" : "tokens";
  const pick = document.getElementById("fundPick");
  const pay = document.getElementById("fundPay");
  if (pick) pick.hidden = false;
  if (pay) pay.hidden = true;
  fundHideSend();
  fundPaint();
});
document.getElementById("fundSearch")?.addEventListener("input", () => { if (!fundLeg) fundPaint(); });
document.getElementById("fundFrom")?.addEventListener("input", () => {
  fundPaintRefund();
  paintFullAddr("fundFrom", "fundFromFull");
  fundSchedulePreview();
  fundGate();
});
document.getElementById("fundAmt")?.addEventListener("input", () => {
  const now = `${String(document.getElementById("fundAmt")?.value || "").trim()}|${String(document.getElementById("fundFrom")?.value || "").trim()}`;
  if (now !== fundShownFor) fundHideSend();
  fundSchedulePreview();
  fundGate();
});
for (const id of ["fundAddrOk", "fundMinOk", "fundHlAddrOk", "fundHlMinOk"]) {
  document.getElementById(id)?.addEventListener("change", fundGate);
}
document.getElementById("fundHlAmt")?.addEventListener("input", fundGate);
fundGate();
document.getElementById("fundAsToken")?.addEventListener("change", () => {
  fundPickAs(document.getElementById("fundAsToken")?.checked ? "token" : "usdc");
});
document.getElementById("fundAsUsdc")?.addEventListener("change", () => {
  fundPickAs(document.getElementById("fundAsUsdc")?.checked ? "usdc" : "token");
});
document.getElementById("fundSpotCopy")?.addEventListener("click", () => {
  copyText(document.getElementById("fundSpotCopy")?.dataset.addr || "", document.getElementById("fundSpotCopy"));
});
document.getElementById("fundMode")?.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-mode]");
  if (!b || b.dataset.mode === fundMode) return;
  if (fundAs === "token" && fundSpot) return;
  fundMode = b.dataset.mode;
  fundApplyMode();
});

async function copyText(text, btn) {
  if (!text || !btn) return;
  try { await navigator.clipboard.writeText(text); } catch {
    const t = document.createElement("textarea");
    t.value = text;
    document.body.appendChild(t);
    t.select();
    try { document.execCommand("copy"); } catch {}
    t.remove();
  }
  const prev = btn.dataset.prev || btn.textContent;
  btn.dataset.prev = prev;
  btn.textContent = "Скопировано";
  setTimeout(() => { if (btn.textContent === "Скопировано") btn.textContent = btn.dataset.prev || prev; }, 1600);
}

document.getElementById("fundCopy")?.addEventListener("click", () => copyText(document.getElementById("fundCopy")?.dataset.addr || "", document.getElementById("fundCopy")));
document.getElementById("fundMemo")?.addEventListener("click", () => copyText(document.getElementById("fundMemo")?.dataset.addr || "", document.getElementById("fundMemo")));
document.getElementById("fundCopyAmt")?.addEventListener("click", () => {
  const amt = document.getElementById("fundAmt")?.value || "";
  const token = fundLeg?.token || "";
  copyText(`${String(amt).trim()} ${token}`.trim(), document.getElementById("fundCopyAmt"));
});
document.getElementById("fundWalletOpen")?.addEventListener("click", () => {
  const open = () => fundWalletShow();
  if (fundDlg?.open) {
    fundDlg.addEventListener("close", open, { once: true });
    fundDlg.close();
    return;
  }
  open();
});
function fundWalletShow() {
  const to = document.getElementById("fundWalletTo");
  const addr = fundAddr();
  if (to) to.textContent = addr ? `Счёт ${fundShort(addr)}` : "Сначала подключите кошелёк";
  fundHide("fundOut");
  fundHide("fundErr");
  const other = document.getElementById("fundOtherBox");
  if (other) other.hidden = true;
  const hl = document.getElementById("fundHlBox");
  if (hl) hl.hidden = !addr;
  fundKeeperNote();
  fundResetAck("fundHl");
  fundGate();
  const dlg = document.getElementById("fundWalletDlg");
  dlg?.showModal();
  pinDlg(dlg);
  fundArm();
  fundWatch();
}

document.getElementById("fundWalletClose")?.addEventListener("click", () => {
  clearInterval(fundTimer);
  run++;
  document.getElementById("fundWalletDlg")?.close();
});
document.getElementById("fundWalletDlg")?.addEventListener("close", () => { clearInterval(fundTimer); run++; });
document.getElementById("fundKeeperGo")?.addEventListener("click", () => {
  document.getElementById("fundWalletDlg")?.close();
  fundDlg.close();
  document.getElementById("btnConnect")?.click();
});
document.getElementById("fundOther")?.addEventListener("click", () => {
  const box = document.getElementById("fundOtherBox");
  if (!box) return;
  const show = box.hidden;
  box.hidden = !box.hidden;
  if (show) focusAmt(document.getElementById("fundAmt"));
});
document.getElementById("fundClose")?.addEventListener("click", () => { clearInterval(fundTimer); run++; fundDlg.close(); });
fundDlg?.addEventListener("close", () => { clearInterval(fundTimer); run++; });

function say(text, bad) {
  const root = document.getElementById("fundWalletDlg")?.open ? document.getElementById("fundWalletDlg") : fundDlg;
  const out = root?.querySelector(bad ? "[data-fund-err]" : "[data-fund-ok]");
  const other = root?.querySelector(bad ? "[data-fund-ok]" : "[data-fund-err]");
  if (other) other.hidden = true;
  if (!out) return;
  out.hidden = false;
  const ok = !bad && text === "Успешно";
  out.classList.remove("ok");
  if (ok) {
    out.innerHTML = '<span class="fund-mark" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13"/><path d="M10 16.5l4 4 8-9"/></svg></span><span>Успешно</span>';
    void out.offsetWidth;
    out.classList.add("ok");
  } else {
    out.textContent = text;
  }
  if (bad) out.scrollIntoView({ block: "nearest" });
}

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}


function hexQty(amount) {
  const n = BigInt(amount);
  if (n <= 0n) throw new Error("Сумма неверная. Деньги не уходили.");
  return "0x" + n.toString(16);
}

function rejected(e) {
  return /reject|denied|cancel|отклон|user disapproved/i.test(String(e?.message || e || ""));
}

const TRUST_NATIVE = {
  btc: "c0", ltc: "c2", doge: "c3", dash: "c5", zec: "c133", xrp: "c144", bch: "c145",
  sol: "c501", tron: "c195",
};
const TRUST_COIN = { aptos: 637, sui: 784, near: 397 };

function trustToken(chain, token) {
  const id = String(token || "").trim();
  if (!id) return "";
  if (chain === "near") return /^[a-z0-9][a-z0-9._-]{0,62}[a-z0-9]$/.test(id) ? id : "";
  return /^0x[0-9a-fA-F]{1,64}$/.test(id) ? id : "";
}

function trustAsset(leg) {
  if (!leg) return "";
  if (leg.kind === "sol") return leg.tokenAddress ? `c501_t${leg.tokenAddress}` : "c501";
  if (leg.kind === "tron") return leg.tokenAddress ? `c195_t${leg.tokenAddress}` : "c195";
  const coin = TRUST_COIN[leg.chain];
  if (coin) {
    const token = trustToken(leg.chain, leg.tokenAddress);
    if (leg.tokenAddress && !token) return "";
    return token ? `c${coin}_t${token}` : `c${coin}`;
  }
  if (!leg.tokenAddress && TRUST_NATIVE[leg.chain]) return TRUST_NATIVE[leg.chain];
  return "";
}

function openWallet(url) {
  const tg = window.Telegram?.WebApp;
  if (tg?.openLink && /^https:/.test(url)) {
    tg.openLink(url, { try_instant_view: false });
    return;
  }
  const opened = window.open(url, "_blank", "noopener");
  if (!opened) location.href = url;
}

function openTrust(quoted) {
  const asset = trustAsset(quoted);
  const addr = String(quoted.depositAddress || "");
  const amount = String(quoted.amountHuman || "");
  if (!asset || !addr || !/^\d+(\.\d+)?$/.test(amount)) throw new Error("Кошелёк этой сети не открылся. Деньги не уходили.");
  openWallet(`https://link.trustwallet.com/send?asset=${encodeURIComponent(asset)}&address=${encodeURIComponent(addr)}&amount=${encodeURIComponent(amount)}`);
  return { pending: true };
}

function erc20Data(to, amount) {
  const addr = String(to).toLowerCase().replace(/^0x/, "").padStart(64, "0");
  const amt = BigInt(amount).toString(16).padStart(64, "0");
  return "0xa9059cbb" + addr + amt;
}

function tonFriendly(addr) {
  const s = String(addr || "").trim();
  if (/^(EQ|UQ)[A-Za-z0-9_-]{46}$/.test(s)) return s;
  if (!/^(0|-1):[a-fA-F0-9]{64}$/.test(s)) return "";
  try { return toUserFriendlyAddress(s.toLowerCase()); }
  catch { return ""; }
}

async function poolQuote(fromOverride) {
  const leg = fundLeg;
  const to = fundAddr();
  if (!leg) throw new Error("Сначала выберите токен в каталоге");
  if (!to) throw new Error("Подключите торговый счёт.");
  const from = fromOverride || fundSource();
  if (!from) throw new Error(leg.kind === "ton" ? "Подключите кошелёк TON" : "Нужен адрес в этой сети");
  const amount = document.getElementById("fundAmt")?.value || "";
  const r = await fetch("/api/fund-status", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action: "pool", chain: leg.chain, token: leg.token, id: leg.id, amount, from, to, commit: true }),
    signal: AbortSignal.timeout(22000),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.ok) throw new Error(j.error || "Пул не посчитал маршрут. Старый обмен не подставляем.");
  if (j.signatures !== 1) throw new Error("Маршрут просит больше одной подписи. Отменено.");
  if (leg.kind === "ton" && j.depositAddress) {
    j.trackAddress = j.trackAddress || j.depositAddress;
    const nice = tonFriendly(j.depositAddress);
    if (!nice) throw new Error("Пул прислал адрес TON, который кошелёк не примет. Деньги не уходили. Нажмите ещё раз.");
    j.depositAddress = nice;
  }
  return j;
}

function showCopy(text, addr) {
  const box = document.getElementById("fundSign");
  const note = document.getElementById("fundSignText");
  const btn = document.getElementById("fundCopy");
  if (note) note.textContent = text;
  if (btn) {
    btn.dataset.addr = addr || "";
    btn.textContent = addr || "";
  }
  if (box) box.hidden = false;
}

async function switchEvm(net) {
  const w = window.totumWallet;
  if (!w?.req) throw new Error("Подключите кошелёк");
  try {
    await w.req("wallet_switchEthereumChain", [{ chainId: net.id }]);
  } catch (e) {
    const m = String(e?.message || e || "");
    if (e?.code === 4902 || /4902|unrecognized|not added|not configured/i.test(m)) {
      await w.req("wallet_addEthereumChain", [{
        chainId: net.id,
        chainName: net.name,
        nativeCurrency: { name: net.native, symbol: net.native, decimals: 18 },
        rpcUrls: [net.rpc],
        blockExplorerUrls: [net.scan],
      }]);
      return;
    }
    if (/reject|denied|cancel|отклон/i.test(m)) throw e;
    throw new Error(`Переключите кошелёк на сеть ${net.name} и подтвердите ещё раз.`);
  }
}

async function sendEvm(quoted) {
  const net = EVM_NETS[quoted.chain];
  const from = fundAddr();
  const call = window.totumWallet?.req || null;
  if (!call || !from) throw new Error("Подключите кошелёк");
  if (!net) throw new Error("Эта сеть из кошелька не отправляется");
  if (!/^0x[a-fA-F0-9]{40}$/.test(quoted.depositAddress || "")) throw new Error("Пул не дал адрес. Деньги не уходили.");
  const token = String(quoted.tokenAddress || "");
  const native = !/^0x[a-fA-F0-9]{40}$/.test(token);
  await switchEvm(net);
  await call("eth_sendTransaction", [native ? {
    from,
    to: quoted.depositAddress,
    data: "0x",
    value: hexQty(quoted.amountBase),
  } : {
    from,
    to: token,
    data: erc20Data(quoted.depositAddress, quoted.amountBase),
    value: "0x0",
  }]);
}

async function sendGram(quoted) {
  if (!tonAddr) throw new Error("Подключите кошелёк TON");
  if (quoted.memo) throw new Error("Пул просит комментарий. Автоотправка отменена, чтобы не списать GRAM зря.");
  const addr = String(quoted.depositAddress || "");
  if (!/^(EQ|UQ)[A-Za-z0-9_-]{46}$/.test(addr) && !/^(0|-1):[a-fA-F0-9]{64}$/.test(addr)) {
    throw new Error("Пул не дал адрес TON. Деньги не уходили.");
  }
  await tonui.sendTransaction({
    validUntil: Math.floor(Date.now() / 1000) + 600,
    messages: [{ address: addr, amount: String(quoted.amountBase) }],
  });
}

function tonOk(addr) {
  return /^(EQ|UQ)[A-Za-z0-9_-]{46}$/.test(addr) || /^(0|-1):[a-fA-F0-9]{64}$/.test(addr);
}

async function sendTonJetton(quoted) {
  if (!tonAddr) throw new Error("Подключите кошелёк TON");
  const master = String(quoted.tokenAddress || "");
  const dest = String(quoted.depositAddress || "");
  if (!tonOk(master)) throw new Error("Это не жетон. Монеты TON вместо него не отправляем.");
  if (!tonOk(dest)) throw new Error("Пул не дал адрес TON. Деньги не уходили.");
  if (quoted.memo) throw new Error("Пул просит комментарий к жетону. Автоотправка отменена, чтобы не списать не тот актив.");
  const amount = String(quoted.amountBase || "");
  if (!/^[1-9][0-9]*$/.test(amount)) throw new Error("Сумма жетона неверная. Деньги не уходили.");
  await tonui.sendTransaction({
    validUntil: Math.floor(Date.now() / 1000) + 300,
    items: [{ type: "jetton", master, destination: dest, amount }],
  });
}

function solProvider() {
  return [window.phantom?.solana, window.solana, window.okxwallet?.solana, window.trustwallet?.solana]
    .find((p) => p && (p.request || p.connect)) || null;
}

async function connectSol() {
  const p = solProvider();
  if (!p) return "";
  try {
    if (!p.publicKey && p.connect) await p.connect();
  } catch (e) {
    if (rejected(e)) throw e;
    return "";
  }
  const key = p.publicKey?.toString?.() || (typeof p.publicKey === "string" ? p.publicKey : "");
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(key) ? key : "";
}

async function sendSol(quoted) {
  const to = String(quoted.depositAddress || "");
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(to)) throw new Error("Пул не дал адрес Solana. Деньги не уходили.");
  if (quoted.memo) throw new Error("Пул просит комментарий. Автоотправка отменена, чтобы не отправить не туда.");
  return openTrust(quoted);
}

function tronInjected() {
  return window.tronLink?.tronWeb || window.tronWeb || window.tron?.tronWeb || null;
}

async function connectTron() {
  const link = window.tronLink;
  if (link?.request) {
    try { await link.request({ method: "tron_requestAccounts" }); }
    catch (e) { if (rejected(e)) throw e; }
  }
  const addr = tronInjected()?.defaultAddress?.base58 || "";
  return /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(addr) ? addr : "";
}

async function sendTron(quoted) {
  const to = String(quoted.depositAddress || "");
  if (!/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(to)) throw new Error("Пул не дал адрес TRON. Деньги не уходили.");
  if (quoted.memo) throw new Error("Пул просит комментарий. Автоотправка отменена.");
  const from = fundSource();
  const tw = tronInjected();
  if (!(tw?.transactionBuilder && /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(from))) return openTrust(quoted);
  const amount = BigInt(quoted.amountBase);
  if (amount <= 0n || amount > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error("Сумма TRON неверная. Деньги не уходили.");
  let tx;
  if (!quoted.tokenAddress) {
    tx = await tw.transactionBuilder.sendTrx(to, Number(amount), from);
  } else {
    const built = await tw.transactionBuilder.triggerSmartContract(
      quoted.tokenAddress,
      "transfer(address,uint256)",
      { feeLimit: 150000000, callValue: 0 },
      [{ type: "address", value: to }, { type: "uint256", value: amount.toString() }],
      from,
    );
    if (!built?.result?.result) throw new Error("Контракт TRON не собрал перевод. Деньги не уходили.");
    tx = built.transaction;
  }
  const signed = await tw.trx.sign(tx);
  const sent = await tw.trx.sendRawTransaction(signed);
  if (sent && sent.result === false) throw new Error(sent.message || "Сеть TRON не приняла перевод");
}


function human(e) {
  const m = String(e?.message || e || "").trim();
  if (!m) return "";
  if (/proposal expired/i.test(m)) return "Список кошельков не открылся. Нажмите ещё раз или выберите «С биржи».";
  if (/does not exist|not available|unsupported method|not supported/i.test(m)) return "Кошелёк не дал подписать разрешение. Отключите его и подключите ещё раз.";
  if (/already connected/i.test(m)) return "Кошелёк уже подключён. Нажмите «Пополнить». Чтобы выбрать другой — «Сменить кошелёк».";
  if (/user rejected|reject|denied|cancel|отклон/i.test(m)) return "Подпись отменена. Деньги не уходили.";
  if (/wrong 'address'|address' is required|invalid 'from'/i.test(m)) return "Адрес перевода кошелёк не принял. Нажмите «Пополнить» ещё раз. Деньги не уходили.";
  if (/address is required|TON_CONNECT|SendTransaction/i.test(m)) return "Кошелёк не открыл перевод. Нажмите «Пополнить» ещё раз.";
  return m;
}

function gone(e) {
  return /does not exist|not available|unsupported method|not supported|missing or invalid/i.test(String(e?.message || e || ""));
}

async function usdcNow() {
  const to = fundAddr();
  if (!to) return 0n;
  const r = await fetch("/api/fund-status?address=" + to);
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.ok) return null;
  return units(j.usdc || "0") || 0n;
}

function reqOf(p) {
  return (m, a) => p.req ? p.req(m, a) : p.request({ method: m, params: a });
}

async function sameWallet(p, from) {
  try {
    const acc = await p.request({ method: "eth_accounts" });
    return acc?.[0]?.toLowerCase() === from;
  } catch { return false; }
}

const ARB = { chainId: "0xa4b1", chainName: "Arbitrum One", nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 }, rpcUrls: ["https://arb1.arbitrum.io/rpc"], blockExplorerUrls: ["https://arbiscan.io"] };
const HYPE_EVM = { chainId: "0x3e7", chainName: "HyperEVM", nativeCurrency: { name: "HYPE", symbol: "HYPE", decimals: 18 }, rpcUrls: ["https://rpc.hyperliquid.xyz/evm"] };

async function onEvm(p, id, add) {
  const req = reqOf(p);
  let cur = "";
  try { cur = String(await req("eth_chainId", [])).toLowerCase(); } catch {}
  const want = id.toLowerCase();
  const num = String(parseInt(want, 16));
  if (cur === want || cur === num) return;
  try {
    await req("wallet_switchEthereumChain", [{ chainId: id }]);
  } catch (e) {
    const m = String(e?.message || e || "");
    if (e?.code === 4902 || /4902|unrecognized|not added|not configured/i.test(m)) {
      await req("wallet_addEthereumChain", [add]);
      return;
    }
    if (/reject|denied|cancel|отклон/i.test(m)) throw e;
    throw new Error(`Переключите кошелёк на сеть ${add.chainName} и подтвердите ещё раз.`);
  }
}
async function onArbitrum(p) {
  return onEvm(p, "0xa4b1", ARB);
}
async function onHyperEvm(p) {
  return onEvm(p, "0x3e7", HYPE_EVM);
}

async function signPermit(p, from, typed) {
  const req = reqOf(p);
  const json = JSON.stringify(typed);
  try {
    return await req("eth_signTypedData_v4", [from, json]);
  } catch (e) {
    if (/reject|denied|cancel|отклон/i.test(String(e?.message || ""))) throw e;
    return req("eth_signTypedData_v4", [from, typed]);
  }
}

async function hlCredit(want) {
  if (crediting) throw new Error("");
  crediting = 1;
  try {
    const from = fundAddr();
    const w = window.totumWallet;
    if (!w || !from) throw new Error("Подключите торговый счёт.");
    const live = await usdcNow();
    let amt = want;
    if (live != null && (amt == null || amt > live)) amt = live;
    if (amt == null || amt < 15000000n) throw new Error("Меньше 15 $ не принимаем. Вывод от 12 $.");
    const prep = await fetch("/api/fund-quote", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ op: "permit", address: from, amount: amt.toString() }),
    });
    const ready = await prep.json().catch(() => ({}));
    if (!prep.ok || !ready.ok) throw new Error(ready.error || "Зачисление не собралось");
    if (String(ready.typed?.message?.owner || "").toLowerCase() !== from) throw new Error("Подпись собрана не на ваш счёт. Отменено.");
    if (String(ready.typed?.message?.spender || "").toLowerCase() !== BRIDGE) throw new Error("Подпись ведёт не в Totum. Отменено.");
    const tryList = [];
    if (window.okxwallet?.request && await sameWallet(window.okxwallet, from)) tryList.push(window.okxwallet);
    if (window.ethereum?.request && window.ethereum !== window.okxwallet && await sameWallet(window.ethereum, from)) tryList.push(window.ethereum);
    tryList.push(w);
    let sig = "";
    let last = null;
    for (const p of tryList) {
      try { await onArbitrum(p); sig = await signPermit(p, from, ready.typed); break; } catch (e) {
        last = e;
        if (!gone(e)) throw e;
      }
    }
    if (!sig) throw last || new Error("Кошелёк не дал подписать разрешение.");
    const sent = await fetch("/api/fund-quote", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ op: "relay", address: from, usd: ready.usd, deadline: ready.deadline, nonce: ready.nonce, sig }),
    });
    const done = await sent.json().catch(() => ({}));
    if (!sent.ok || !done.ok || !done.hash) throw new Error(done.error || "Зачисление не ушло. Деньги на месте.");
    return done.hash;
  } finally {
    crediting = 0;
  }
}

async function waitArrived(mine, before) {
  for (let i = 0; i < 30; i++) {
    await sleep(8000);
    if (mine !== run) throw new Error("");
    const live = await usdcNow();
    if (live == null) continue;
    if (live - before >= 5000000n) return live - before;
  }
  throw new Error("USDC ещё идёт на кошелёк. Как появится, нажмите «Зачислить с кошелька».");
}

async function holdRefresh() {
  const user = fundAddr();
  if (!user) return;
  try {
    const r = await fetch("/api/ton-manifest", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind: "ton-swap", action: "holdings", user }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ok) return;
    const rows = (j.assets || []).filter((row) => Number(row.amount) > 0);
    window.totumTonHold = rows;
    window.totumTonUsd = rows.reduce((sum, row) => sum + (Number(row.usd) || 0), 0);
    try { localStorage.setItem("totum-ton-hold", JSON.stringify(rows)); } catch {}
    window.dispatchEvent(new Event("totum-hold"));
  } catch { /* активы обновятся следующим заходом */ }
}

function chainProvider(leg) {
  const chain = leg?.chain || "";
  if (chain === "aptos" || chain === "movement") {
    return window.aptos || window.petra || window.pontem || window.okxwallet?.aptos || window.martian || null;
  }
  if (chain === "sui") return window.suiWallet || window.sui || window.okxwallet?.sui || null;
  return null;
}

function normHex(addr, bytes) {
  const m = String(addr || "").trim().match(/^0x([0-9a-fA-F]+)$/i);
  if (!m || /^0+$/i.test(m[1]) || m[1].length > bytes * 2) return "";
  return `0x${m[1].toLowerCase().padStart(bytes * 2, "0")}`;
}

async function connectExtra(leg) {
  const p = chainProvider(leg);
  if (!p) return "";
  try {
    if (typeof p.connect === "function") await p.connect();
    const acc = typeof p.account === "function" ? await p.account() : null;
    const addr = acc?.address || acc?.accountAddress || p.address || "";
    if (leg.chain === "sui") return /^0x[0-9a-fA-F]{64}$/.test(String(addr)) ? String(addr).toLowerCase() : "";
    return normHex(addr, 32);
  } catch (e) {
    if (rejected(e)) throw e;
    return "";
  }
}

async function openTradingWallet(switchWallet) {
  if (switchWallet && !window.totumWallet && !fundAddr()) switchWallet = false;
  if (switchWallet && !confirm("Отключить кошелёк?")) return;
  const snap = viewSnap();
  viewHold = snap;
  const wdDlg = document.getElementById("withdrawDialog");
  const fundWas = !!(fundDlg && fundDlg.open);
  const wdWas = !!wdDlg?.open;
  if (fundWas && fundLeg) saveResume(fundLeg, snap);
  else saveResume(null, snap);
  fundBusy += 1;
  document.body.classList.add("fund-wc");
  try {
    await pageShield();
    // showModal() is a top layer and hides the account WalletConnect.
    // Drop that layer without leaving the sheet, so the same window opens over this deposit.
    if (fundWas && fundDlg?.open) { fundDlg.close(); fundDlg.show(); }
    if (wdWas && wdDlg?.open) { wdDlg.close(); wdDlg.show(); }
    if (switchWallet) {
      if (typeof window.totumLoginDrop !== "function") throw new Error("Смена кошелька не загрузилась. Обновите приложение.");
      await window.totumLoginDrop();
    }
    if (typeof window.totumLoginConnect !== "function") throw new Error("Подключение кошелька не загрузилось. Обновите приложение.");
    await window.totumLoginConnect();
  } finally {
    document.body.classList.remove("fund-wc");
    armClickLock(700);
    fundBusy = Math.max(0, fundBusy - 1);
    clearResume();
    viewRestore(snap);
    if (fundWas && fundDlg?.open) { fundDlg.close(); fundDlg.showModal(); pinDlg(fundDlg); }
    else if (fundWas && fundDlg && !fundDlg.open) { fundDlg.showModal(); pinDlg(fundDlg); }
    if (wdWas && wdDlg?.open) { wdDlg.close(); wdDlg.showModal(); pinDlg(wdDlg); }
    else if (wdWas && wdDlg && !wdDlg.open) { wdDlg.showModal(); pinDlg(wdDlg); }
  }
}

async function connectDepositWallet(leg) {
  if (leg.kind === "ton") { openTonWallets(); return tonAddr || "wait"; }
  if (leg.kind === "evm") { await openTradingWallet(false); return fundAddr() || ""; }
  if (leg.kind === "sol") {
    try { solAddr = await connectSol(); } catch (e) { if (rejected(e)) throw e; solAddr = ""; }
    return solAddr || "";
  }
  if (leg.kind === "tron") {
    try { tronAddr = await connectTron(); } catch (e) { if (rejected(e)) throw e; tronAddr = ""; }
    return tronAddr || "";
  }
  delete fundExtra[leg.chain];
  const addr = await connectExtra(leg);
  if (addr) fundExtra[leg.chain] = addr;
  return addr;
}

async function sendAptos(quoted) {
  const leg = fundLeg;
  const p = chainProvider(leg);
  const to = normHex(quoted.depositAddress, 32);
  const token = String(quoted.tokenAddress || "");
  const amount = String(quoted.amountBase || "");
  if (!p?.signAndSubmitTransaction || !to || !token || !/^[0-9]+$/.test(amount)) {
    fundShowSend(quoted);
    throw new Error("Кошелёк не собрал отправку. Адрес и QR уже внизу — отправьте ровно эту сумму.");
  }
  const fa = /^0x[0-9a-fA-F]{1,64}$/.test(token);
  const meta = fa ? normHex(token, 32) : token;
  try {
    await p.signAndSubmitTransaction({
      payload: fa ? {
        type: "entry_function_payload",
        function: "0x1::primary_fungible_store::transfer",
        type_arguments: ["0x1::fungible_asset::Metadata"],
        arguments: [meta, to, amount],
      } : {
        type: "entry_function_payload",
        function: "0x1::coin::transfer",
        type_arguments: [token],
        arguments: [to, amount],
      },
    });
  } catch (e) {
    if (rejected(e)) throw e;
    try {
      await p.signAndSubmitTransaction({
        data: fa ? {
          function: "0x1::primary_fungible_store::transfer",
          typeArguments: ["0x1::fungible_asset::Metadata"],
          functionArguments: [meta, to, amount],
        } : {
          function: "0x1::coin::transfer",
          typeArguments: [token],
          functionArguments: [to, amount],
        },
      });
    } catch (e2) {
      if (rejected(e2)) throw e2;
      fundShowSend(quoted);
      throw new Error("Кошелёк не принял отправку. Адрес и QR внизу — отправьте ровно эту сумму.");
    }
  }
}

let spotBookP = null;
function loadSpotBook() {
  if (!spotBookP) {
    spotBookP = fetch("https://api.hyperliquid.xyz/info", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type: "spotMeta" }),
    }).then((r) => r.json()).then((j) => {
      const byAddr = new Map();
      const byName = new Map();
      for (const t of j?.tokens || []) {
        const addr = String(t?.evmContract?.address || "").toLowerCase();
        const wei = Number(t?.weiDecimals);
        const extra = Number(t?.evmContract?.evm_extra_wei_decimals);
        if (!/^0x[a-f0-9]{40}$/.test(addr) || !Number.isInteger(wei) || !Number.isInteger(extra)) continue;
        const decimals = wei + extra;
        if (decimals < 0 || decimals > 36) continue;
        const row = { name: String(t.name || ""), address: addr, decimals, index: Number(t.index) };
        if (!row.name || row.name.toUpperCase() === "USDC" || !Number.isInteger(row.index) || row.index < 0) continue;
        byAddr.set(addr, row);
        byName.set(row.name.toUpperCase(), row);
      }
      return { byAddr, byName };
    }).catch((e) => {
      spotBookP = null;
      throw e;
    });
  }
  return spotBookP;
}
function isHyperEvm(leg) {
  return /^(hype|hyperevm|hyperliquid|hl)$/.test(String(leg?.chain || "").toLowerCase());
}
function systemAddress(index) {
  const n = Number(index);
  if (!Number.isInteger(n) || n < 0 || n > 0xffffffff) return "";
  return `0x20${n.toString(16).padStart(38, "0")}`;
}
function spotMatch(leg, book) {
  if (!isHyperEvm(leg) || !book) return null;
  if (String(leg.token || "").toUpperCase() === "USDC") return null;
  const addr = String(leg.tokenAddress || "").toLowerCase();
  if (!/^0x[a-f0-9]{40}$/.test(addr)) return null;
  const row = book.byAddr.get(addr);
  if (!row || !systemAddress(row.index)) return null;
  return row;
}
const FUND_INTRO = "Все токены, которые пул принимает. На счёт придёт USDC, одна подпись. Комиссия Totum — 0. У каждой сети написаны комиссия пула и срок. Быстрее всего — USDC в Arbitrum с подключённого кошелька, обычно до минуты.";
const FUND_LEAD = "Из кошелька — одно подтверждение. С биржи — адрес и QR, кошелёк подключать не нужно.";
function fundSyncCredit() {
  const box = document.getElementById("fundCredit");
  const note = document.getElementById("fundCreditNote");
  const copy = document.getElementById("fundSpotCopy");
  const hint = document.getElementById("fundSpotHint");
  const tokenBox = document.getElementById("fundAsToken");
  const usdcBox = document.getElementById("fundAsUsdc");
  const label = document.getElementById("fundAsTokenLabel");
  const modeBar = document.getElementById("fundMode");
  const intro = document.getElementById("fundIntro");
  const lead = document.getElementById("fundLead");
  const on = !!(fundSpot && box);
  if (!on) fundAs = "usdc";
  if (box) box.hidden = !on;
  if (modeBar && !on) modeBar.hidden = false;
  if (tokenBox) tokenBox.checked = on && fundAs === "token";
  if (usdcBox) usdcBox.checked = !on || fundAs !== "token";
  if (label && fundSpot) label.textContent = `Зачислить ${fundSpot.name}`;
  if (on && fundAs === "token") {
    fundMode = "wallet";
    if (modeBar) modeBar.hidden = true;
    const wallet = document.getElementById("fundWalletPane");
    const ex = document.getElementById("fundExPane");
    if (wallet) wallet.hidden = false;
    if (ex) ex.hidden = true;
  }
  const addr = fundAddr();
  const dest = on && fundSpot ? systemAddress(fundSpot.index) : "";
  if (note && on) {
    note.textContent = fundAs === "token"
      ? `${fundSpot.name} сядет на спот, без обмена. Только сеть HyperEVM и торговый кошелёк${addr ? " " + fundShort(addr) : ""}.`
      : `${fundSpot.name} есть на споте. Можно зачислить сам токен или USDC. Вместе нельзя.`;
  }
  if (hint) hint.hidden = !(on && fundAs === "token" && dest);
  if (copy) {
    const show = on && fundAs === "token" && !!dest;
    copy.hidden = !show;
    if (show) {
      copy.dataset.addr = dest;
      copy.textContent = dest;
    }
  }
  if (intro) {
    intro.textContent = on && fundAs === "token"
      ? `${fundSpot.name} на спот, без обмена. Комиссия Totum — 0.`
      : FUND_INTRO;
  }
  if (lead) {
    lead.textContent = on && fundAs === "token"
      ? "Токен сядет на спот. Пул не используется."
      : FUND_LEAD;
  }
}
function fundPickAs(which) {
  fundAs = which === "token" && fundSpot ? "token" : "usdc";
  fundDescribe();
}
async function paintCredit() {
  const gen = ++creditGen;
  const leg = fundLeg;
  const miss = document.getElementById("fundCreditMiss");
  let book = null;
  let failed = false;
  try { book = await loadSpotBook(); }
  catch { failed = true; }
  if (gen !== creditGen || fundLeg !== leg) return;
  fundSpot = book ? spotMatch(leg, book) : null;
  if (miss) {
    if (fundSpot) {
      miss.hidden = true;
      miss.textContent = "";
    } else if (failed) {
      miss.hidden = false;
      miss.textContent = "Книгу спота не прочитали. Зачислим USDC.";
    } else {
      const named = book?.byName?.get(String(leg?.token || "").toUpperCase()) || null;
      miss.hidden = false;
      miss.textContent = named
        ? `${named.name} на споте есть. С сети ${leg.chainName} зачислим USDC.`
        : `${leg?.token || "Этот токен"} на споте Hyperliquid нет — зачислим USDC.`;
    }
  }
  if (!fundSpot) fundAs = "usdc";
  fundDescribe();
}
function humanToBase(raw, decimals) {
  const t = String(raw ?? "").trim().replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(t)) throw new Error("Введите сумму.");
  const [a, b = ""] = t.split(".");
  if (b.length > decimals) throw new Error("Слишком много знаков после запятой для этого токена.");
  const frac = (b + "0".repeat(decimals)).slice(0, decimals);
  return BigInt(a) * (10n ** BigInt(decimals)) + BigInt(frac || "0");
}
async function sendSpotToken() {
  const leg = fundLeg;
  const book = await loadSpotBook();
  const hit = spotMatch(leg, book);
  if (!hit || !isHyperEvm(leg)) throw new Error("Этот токен на спот напрямую не зачисляется. Деньги не уходили.");
  const from = fundAddr();
  const w = window.totumWallet;
  if (!w || !from) throw new Error("Подключите торговый счёт. Зачисление идёт только с него.");
  const token = String(leg.tokenAddress || "").toLowerCase();
  if (token !== hit.address) throw new Error("Контракт не совпал с книгой Hyperliquid. Деньги не уходили.");
  const dest = systemAddress(hit.index);
  if (!/^0x[a-f0-9]{40}$/.test(dest) || dest === token) throw new Error("Адрес зачисления не собрался. Деньги не уходили.");
  const amt = humanToBase(document.getElementById("fundAmt")?.value || "", hit.decimals);
  if (amt <= 0n) throw new Error("Введите сумму.");
  await onHyperEvm(w);
  await w.req("eth_sendTransaction", [{
    from,
    to: token,
    data: erc20Data(dest, amt),
    value: "0x0",
  }]);
}
function wcAddr(leg, raw) {
  const addr = String(raw || "").trim();
  if (leg?.kind === "evm") return /^0x[a-fA-F0-9]{40}$/.test(addr) ? addr.toLowerCase() : "";
  if (leg?.chain === "sol") return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(addr) ? addr : "";
  if (leg?.chain === "near") return /^[a-z0-9._-]{2,64}$/.test(addr) ? addr : "";
  if (leg?.chain === "aptos" || leg?.chain === "sui") return normHex(addr, 32);
  return addr;
}

async function fundConnectWc(leg, sheet) {
  const spec = wcSpec(leg);
  if (!spec) return "";
  const reopenFundNow = sheet !== "wd" && !!(fundDlg && fundDlg.open);
  const wdDlg = document.getElementById("withdrawDialog");
  const reopenWdNow = sheet === "wd" && !!wdDlg?.open;
  const snap = viewSnap();
  viewHold = snap;
  if (sheet !== "wd") saveResume(leg, snap);
  else saveResume(null, snap);
  fundBusy += 1;
  try {
    const { connectChain } = await import("./wc-pick.js?v=1797709600");
    const got = await connectChain(spec);
    const addr = wcAddr(leg, got.address);
    if (!addr) throw new Error("Кошелёк отдал адрес не этой сети.");
    fundExtra[leg.chain] = addr;
    wcSessions[leg.chain] = got;
    return addr;
  } finally {
    armClickLock(500);
    fundBusy = Math.max(0, fundBusy - 1);
    clearResume();
    viewRestore(snap);
    if (reopenFundNow && fundDlg && !fundDlg.open) {
      fundDlg.showModal();
      pinDlg(fundDlg);
    }
    if (reopenWdNow && wdDlg && !wdDlg.open) {
      wdDlg.showModal();
      pinDlg(wdDlg);
    }
  }
}

function aptosPayload(quoted) {
  const to = normHex(quoted.depositAddress, 32);
  const token = String(quoted.tokenAddress || "");
  const amount = String(quoted.amountBase || "");
  if (!to || !/^[0-9]+$/.test(amount)) throw new Error("Пул не дал адрес. Деньги не уходили.");
  if (/^0x[0-9a-fA-F]{1,64}$/.test(token)) {
    return {
      type: "entry_function_payload",
      function: "0x1::primary_fungible_store::transfer",
      type_arguments: ["0x1::fungible_asset::Metadata"],
      arguments: [normHex(token, 32), to, amount],
    };
  }
  if (token) {
    return {
      type: "entry_function_payload",
      function: "0x1::coin::transfer",
      type_arguments: [token],
      arguments: [to, amount],
    };
  }
  return {
    type: "entry_function_payload",
    function: "0x1::aptos_account::transfer",
    type_arguments: [],
    arguments: [to, amount],
  };
}

document.getElementById("fundGo")?.addEventListener("click", async (e) => {
  const btn = document.getElementById("fundGo");
  const leg = fundLeg;
  if (!btn || !leg) { fundCatalog(); return; }
  if (!fundLinked(leg)) {
    if (leg.kind === "evm") {
      e.preventDefault();
      e.stopPropagation();
      btn.disabled = true;
      btn.textContent = "Открываем…";
      try { await openTradingWallet(false); }
      catch (err) { say(human(err), true); }
      finally { fundDescribe(); }
      return;
    }
    if (fundUseWc(leg)) {
      e.preventDefault();
      e.stopPropagation();
      btn.disabled = true;
      btn.textContent = "Список кошельков…";
      try { await fundConnectWc(leg); fundDescribe(); }
      catch (err) {
        const raw = String(err?.message || "");
        say(/module script|failed to fetch|import/i.test(raw) ? "Список кошельков не открылся. Обновите приложение и нажмите ещё раз." : human(err), true);
        fundDescribe();
      }
      return;
    }
    if (fundNoInject(leg)) {
      fundMode = "exchange";
      fundApplyMode();
      say("Эту сеть кошельки через WalletConnect не отдают. Сумма от 15 $, обе галочки и свой адрес — появится QR.");
      return;
    }
    let got = "";
    try { got = await connectDepositWallet(leg); } catch (err) { say(human(err), true); return; }
    fundDescribe();
    if (got && got !== "wait") return;
    if (!fundLinked(leg) && leg.kind !== "evm") say(`Кошелёк ${leg.chainName} в этом окне не открылся. Во вкладке «С биржи» будет адрес и QR.`, true);
    return;
  }
  if (leg.kind === "ton" && !tonAddr) { openTonWallets(); return; }
  if (leg.kind === "evm" && !fundAddr()) {
    try { await openTradingWallet(false); fundDescribe(); }
    catch (err) { say(human(err), true); }
    return;
  }
  if (leg.kind === "sol" && !solAddr) {
    try { solAddr = await connectSol(); } catch (err) { say(human(err), true); return; }
    fundDescribe();
    if (!solAddr) { say("Кошелька Solana в браузере нет. Откройте «С биржи» — там адрес и QR.", true); return; }
  }
  if (leg.kind === "tron" && !tronAddr) {
    try { tronAddr = await connectTron(); } catch (err) { say(human(err), true); return; }
    fundDescribe();
    if (!tronAddr) { say("Кошелька TRON в браузере нет. Откройте «С биржи» — там адрес и QR.", true); return; }
  }
  const block = fundBlock("fund", "fundAmt", leg);
  if (block) { say(block, true); return; }
  fundUnlock();
  const mine = ++run;
  btn.disabled = true;
  btn.textContent = "Считаем…";
  fundHide("fundErr");
  try {
    if (fundAs === "token") {
      if (!fundSpot) throw new Error("Прямое зачисление сейчас недоступно. Деньги не уходили. Оставьте «Зачислить USDC», если нужен пул.");
      say(`Подтвердите отправку в кошельке. ${fundSpot.name} сядет на спот, в USDC его не меняем.`);
      btn.textContent = "Ждём кошелёк…";
      await sendSpotToken();
      if (mine !== run) return;
      say(`${fundSpot.name} отправлен на спот. Баланс обновится после блока HyperEVM. Лимитку ставьте, когда он появится.`);
      const amt = document.getElementById("fundAmt");
      if (amt) amt.value = "";
      return;
    }
    const j = await poolQuote();
    if (mine !== run) return;
    const low = fundQuoteBlock(j);
    if (low) { say(low, true); return; }
    const eta = j.timeSec ? ` Срок: ${wdTimePair(j.timeSec, j.timeQuote)}.` : "";
    let sent;
    if (leg.kind === "evm") {
      say(`Подтвердите одну подпись. Придёт около ${j.netUsdc} USDC.${eta}`);
      btn.textContent = "Ждём кошелёк…";
      sent = await sendEvm(j);
    } else if (leg.kind === "ton" && !leg.tokenAddress) {
      say(`Подтвердите одну подпись. Монеты уходят сразу, без обмена в USDT. Придёт около ${j.netUsdc} USDC.${eta}`);
      btn.textContent = "Ждём кошелёк…";
      sent = await sendGram(j);
    } else if (leg.kind === "ton") {
      say(`Подтвердите одну подпись. Уходит ${j.amountHuman} ${j.token}, не монеты TON. Придёт около ${j.netUsdc} USDC.${eta}`);
      btn.textContent = "Ждём кошелёк…";
      sent = await sendTonJetton(j);
    } else if (leg.kind === "sol" && solAddr) {
      say(`Подтвердите одну отправку в Solana. Придёт около ${j.netUsdc} USDC.${eta}`);
      btn.textContent = "Ждём кошелёк…";
      sent = await sendSol(j);
    } else if (leg.kind === "sol") {
      fundShowSend(j);
      depArmPool(j);
      say("Кошелёк Solana подключён. Адрес и сумма внизу — отправьте ровно их из этого кошелька.");
      return;
    } else if (leg.kind === "tron") {
      say(`Подтвердите одну подпись в TRON. Придёт около ${j.netUsdc} USDC.${eta}`);
      btn.textContent = "Ждём кошелёк…";
      sent = await sendTron(j);
    } else if (leg.chain === "aptos" || leg.chain === "movement") {
      const wc = wcSessions[leg.chain];
      if (wc?.methods?.includes("aptos_signAndSubmitTransaction")) {
        say(`Подтвердите одну подпись в ${leg.chainName}. Придёт около ${j.netUsdc} USDC.${eta}`);
        btn.textContent = "Ждём кошелёк…";
        try { await wc.request("aptos_signAndSubmitTransaction", [aptosPayload(j)]); }
        catch (e) {
          if (rejected(e)) throw e;
          fundShowSend(j);
          depArmPool(j);
          throw new Error("Кошелёк не принял подпись. Адрес и сумма внизу — отправьте ровно их.");
        }
      } else if (chainProvider(leg)) {
        say(`Подтвердите одну подпись в ${leg.chainName}. Придёт около ${j.netUsdc} USDC.${eta}`);
        btn.textContent = "Ждём кошелёк…";
        sent = await sendAptos(j);
      } else {
        fundShowSend(j);
        depArmPool(j);
        say("Кошелёк подключён. Подпись этой сети он не отдал — адрес и сумма внизу. Отправьте ровно их.");
        return;
      }
    } else if (wcSessions[leg.chain]) {
      fundShowSend(j);
      depArmPool(j);
      say("Кошелёк подключён. Адрес и сумма внизу. Подтвердите отправку в нём, Totum сам ничего не списывает.");
      return;
    } else if (trustAsset(leg)) {
      say(`Подтвердите одну отправку ${j.amountHuman} ${j.token} в кошельке. Придёт около ${j.netUsdc} USDC.${eta}`);
      sent = openTrust(j);
    } else {
      fundShowSend(j);
      depArmPool(j);
      say("Адрес и QR внизу. Отправьте ровно эту сумму из своего кошелька.");
      return;
    }
    if (mine !== run) {
      depArmPool(j);
      return;
    }
    if (sent?.pending) {
      say(`Кошелёк открыт. Подтвердите там ровно ${j.amountHuman} ${j.token}. Totum сам ничего не списывает. Второй подписи нет.`);
      depArmPool(j);
      return;
    }
    say(`Подпись одна. На счёт придёт около ${j.netUsdc} USDC.${eta} Второго шага нет.`);
    depArmPool(j);
    const amt = document.getElementById("fundAmt");
    if (amt) amt.value = "";
  } catch (e) {
    if (mine === run && e?.message) {
      const msg = human(e);
      say(/комментар/i.test(msg) ? `${msg} Откройте «С биржи»: там адрес, QR и комментарий.` : msg, true);
    }
  } finally {
    if (mine === run) {
      btn.disabled = false;
      fundDescribe();
    }
  }
});

function fundQr(text) {
  const box = document.getElementById("fundQr");
  if (!box) return;
  box.replaceChildren();
  const make = globalThis.qrcode;
  if (typeof make !== "function" || !text) return;
  try {
    const qr = make(0, "M");
    qr.addData(String(text));
    qr.make();
    box.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  } catch { /* адрес всё равно можно скопировать */ }
}

function fundPaintWait(status) {
  const box = document.getElementById("fundProgress");
  const step = document.getElementById("fundStep");
  const bar = document.getElementById("fundBar");
  const wrap = document.getElementById("fundBarWrap");
  if (!box) return;
  box.hidden = false;
  const map = {
    "": ["Адрес готов. После отправки здесь будет ход перевода.", 12],
    PENDING_DEPOSIT: ["Ждём перевод на адрес выше.", 22],
    KNOWN_DEPOSIT_TX: ["Сеть увидела перевод. Пул забирает его.", 48],
    PROCESSING: ["Пул ведёт обмен на торговый счёт.", 74],
    INCOMPLETE_DEPOSIT: ["Пул получил не всю сумму и ещё ждёт. Totum перевод не отменяет.", 60],
    SUCCESS: ["USDC на торговом счёте.", 100],
    FAILED: ["Пул не довёл перевод. Монеты вернутся на адрес возврата.", 8],
  };
  const row = map[status] || ["Пул ещё ведёт перевод.", 56];
  if (step) step.textContent = row[0];
  if (bar) bar.style.width = row[1] + "%";
  if (wrap) wrap.classList.toggle("ok", status === "SUCCESS");
}

function fundShowSend(j) {
  const leg = fundLeg;
  fundQuoted = j;
  const box = document.getElementById("fundSend");
  if (box) box.hidden = false;
  fundQr(j.depositAddress);
  const amt = document.getElementById("fundSendAmt");
  if (amt) amt.textContent = `${j.amountHuman} ${leg?.token || ""}`.trim();
  const net = document.getElementById("fundSendNet");
  if (net) net.textContent = `Сеть ${leg?.chainName || ""}. Другая сеть — перевод не дойдёт.`;
  const copy = document.getElementById("fundCopy");
  if (copy) {
    copy.dataset.addr = j.depositAddress || "";
    copy.dataset.prev = "";
    copy.textContent = j.depositAddress || "";
  }
  const memo = String(j.memo || "");
  const memoBox = document.getElementById("fundMemoBox");
  const memoBtn = document.getElementById("fundMemo");
  if (memoBox) memoBox.hidden = !memo;
  if (memoBtn) {
    memoBtn.dataset.addr = memo;
    memoBtn.dataset.prev = "";
    memoBtn.textContent = memo;
  }
  const eta = document.getElementById("fundSendEta");
  if (eta) {
    const fee = j.fee ? `Комиссия пула ${j.fee}. ` : "Комиссия пула уже в курсе. ";
    eta.textContent = `${fee}На счёт ≈ ${j.netUsdc} USDC. Срок: ${wdTimePair(j.timeSec, j.timeQuote)}${j.provider === "Relay" ? " · Relay" : ""}. Комиссия Totum — 0. Отправьте ровно эту сумму. Если пул не доведёт обмен за 6 часов, монеты вернутся на адрес возврата.`;
  }
  const trust = document.getElementById("fundTrust");
  if (trust) trust.hidden = !trustAsset(leg);
  fundShownFor = `${String(document.getElementById("fundAmt")?.value || "").trim()}|${String(document.getElementById("fundFrom")?.value || "").trim()}`;
  fundPaintWait("");
  box?.scrollIntoView({ block: "nearest" });
}

document.getElementById("fundOtherWallet")?.addEventListener("click", async (e) => {
  const leg = fundLeg;
  if (!leg) return;
  if (leg.kind === "ton") {
    if (tonui.connected || tonAddr) {
      try { await tonui.disconnect(); } catch { /* старая сессия всё равно сбрасывается */ }
      setTon(null);
    }
    openTonWallets();
    fundDescribe();
    return;
  }
  if (leg.kind === "evm") {
    e.preventDefault();
    e.stopPropagation();
    try { await openTradingWallet(true); fundDescribe(); }
    catch (err) { say(human(err), true); fundDescribe(); }
    return;
  }
  if (wcSpec(leg)) {
    e.preventDefault();
    e.stopPropagation();
    if (leg.kind === "sol") solAddr = "";
    delete fundExtra[leg.chain];
    delete wcSessions[leg.chain];
    try { await fundConnectWc(leg); fundDescribe(); }
    catch (err) { say(human(err), true); fundDescribe(); }
    return;
  }
  if (leg.kind === "sol") solAddr = "";
  if (leg.kind === "tron") tronAddr = "";
  if (leg.kind !== "ton" && leg.kind !== "evm") delete fundExtra[leg.chain];
  try { await connectDepositWallet(leg); } catch (err) { say(human(err), true); return; }
  fundDescribe();
  if (!fundLinked(leg) && leg.kind !== "ton" && leg.kind !== "evm") {
    say(`Кошелёк ${leg.chainName} в этом окне не открылся. Во вкладке «С биржи» будет адрес и QR.`, true);
  }
});

document.getElementById("fundExGo")?.addEventListener("click", async () => {
  const btn = document.getElementById("fundExGo");
  const leg = fundLeg;
  if (!btn || !leg || fundQuoting) return;
  const amount = String(document.getElementById("fundAmt")?.value || "").trim();
  const state = fundPaintRefund();
  if (!amount) { say("Введите сумму.", true); return; }
  if (!state.ok) { say(state.empty ? "Впишите адрес возврата в этой сети." : "Адрес возврата недействителен.", true); return; }
  const block = fundBlock("fund", "fundAmt", leg);
  if (block) { say(block, true); return; }
  fundUnlock();
  fundQuoting = true;
  btn.disabled = true;
  btn.textContent = "Считаем адрес…";
  fundHide("fundErr");
  fundHideSend();
  say("Запрашиваем адрес. Это несколько секунд, деньги ещё не уходили.");
  try {
    let j;
    let last;
    for (let attempt = 0; attempt < 2; attempt++) {
      try { j = await poolQuote(state.addr); break; }
      catch (e) {
        last = e;
        const msg = String(e?.message || "");
        if (attempt === 1 || /адрес|сумм|токен|счёт|подпись|комисс/i.test(msg)) throw e;
        btn.textContent = "Повторяем…";
        await sleep(500);
      }
    }
    if (!j) throw last || new Error("Пул не дал адрес. Деньги не уходили.");
    const low = fundQuoteBlock(j);
    if (low) throw new Error(low);
    if (!j.depositAddress) throw new Error("Пул не дал адрес. Деньги не уходили. Нажмите ещё раз.");
    if (!fundDlg?.open || fundLeg !== leg) return;
    fundHide("fundOut");
    fundShowSend(j);
    depArmPool(j);
  } catch (e) {
    if (fundDlg?.open && e?.message) say(human(e), true);
  } finally {
    fundQuoting = false;
    btn.disabled = false;
    btn.textContent = "Показать адрес";
  }
});

document.getElementById("fundTrust")?.addEventListener("click", () => {
  const quoted = fundQuoted;
  if (!quoted) return;
  try {
    openTrust(quoted);
    say(`Кошелёк открыт. Подтвердите там ровно ${quoted.amountHuman} ${fundLeg?.token || ""}.`.replace(/\s+/g, " ").trim());
  } catch (e) {
    say(human(e) || "Кошелёк не открылся.", true);
  }
});

document.getElementById("fundHl")?.addEventListener("click", async () => {
  const btn = document.getElementById("fundHl");
  if (!btn || crediting) return;
  const block = fundBlock("fundHl", "fundHlAmt", { token: "USDC" });
  if (block) { say(block, true); return; }
  fundUnlock();
  const mine = ++run;
  btn.disabled = true;
  btn.textContent = "Ждём подпись…";
  fundHide("fundErr");
  try {
    let before = null;
    const entered = Number(String(document.getElementById("fundHlAmt")?.value || "").replace(",", ".")) || 0;
    try {
      await window.totumWallet?.refresh?.();
      const bal = window.totumWallet?.out?.();
      if (bal) before = (Number(bal.perp) || 0) + (Number(bal.spot) || 0);
    } catch { /* без снимка баланса звук не ставим */ }
    say("Подтвердите в кошельке. Списывается только введённая сумма.");
    await hlCredit(units(document.getElementById("fundHlAmt").value));
    if (mine !== run) return;
    say("Подпись принята. Звук будет, когда USDC появится на торговом счёте.");
    if (before != null && entered >= 5) depArmHl(before, entered);
    const amt = document.getElementById("fundHlAmt");
    if (amt) amt.value = "";
  } catch (e) {
    if (mine === run && e?.message) say(human(e), true);
  } finally {
    if (mine === run) {
      btn.disabled = false;
      btn.textContent = "Подтвердить в кошельке";
    }
  }
});

const wdDlg = document.getElementById("withdrawDialog");

function wdHide(id) {
  const n = document.getElementById(id);
  if (n) n.hidden = true;
}

function wdSay(text, bad) {
  const out = document.getElementById(bad ? "wdErr" : "wdOut");
  const other = document.getElementById(bad ? "wdOut" : "wdErr");
  if (other) other.hidden = true;
  if (!out) return;
  out.hidden = false;
  out.classList.remove("ok");
  if (!bad && text === "Успешно") {
    out.innerHTML = '<span class="fund-mark" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13"/><path d="M10 16.5l4 4 8-9"/></svg></span><span>Успешно</span>';
    void out.offsetWidth;
    out.classList.add("ok");
    fundChime();
  } else {
    out.textContent = text;
  }
}

function wdHuman(e) {
  const m = String(e?.message || e || "").trim();
  if (!m) return "Вывод не прошёл. Деньги в Totum.";
  if (/reject|denied|cancel|отклон/i.test(m)) return "Подпись отменена. Деньги в Totum.";
  if (/does not exist|not available|unsupported method|not supported/i.test(m)) return "Кошелёк не дал подписать. Отключите его и подключите ещё раз.";
  if (/request failed with status code|status code 500|network error/i.test(m)) return "Сеть не ответила. Деньги на месте, попробуйте ещё раз.";
  if (/insufficient|withdrawable|not enough/i.test(m)) return "Этой суммы нет в доступном балансе. Деньги в открытых позициях вывести нельзя.";
  return m;
}

async function evmPost(body) {
  const r = await fetch("/api/fund-status", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.ok === false) throw new Error(j.error || "Вывод не собрался");
  return j;
}

function money(n) {
  const v = Math.floor(Number(n) * 1e6) / 1e6;
  if (!(v > 0)) return "0";
  return String(v);
}

function hlAmount(raw) {
  const t = String(raw ?? "").trim();
  if (!/^\d+(\.\d+)?$/.test(t)) return "";
  const [a, b = ""] = t.split(".");
  const rest = b.replace(/0+$/, "");
  if (rest.length > 6) return "";
  const whole = a.replace(/^0+(?=\d)/, "") || "0";
  if (whole === "0" && !rest) return "";
  return rest ? `${whole}.${rest}` : whole;
}

function wdTime(sec) {
  const s = Number(sec) || 0;
  if (!(s > 0)) return "по оценке пула";
  if (s < 90) return `около ${Math.max(1, Math.round(s))} сек`;
  return `около ${Math.max(1, Math.round(s / 60))} мин`;
}

function wdTimePair(practical, quote) {
  const shown = wdTime(practical);
  const raw = Number(quote) || 0;
  const got = Number(practical) || 0;
  if (!(raw > 0) || Math.abs(raw - got) < 20) return shown;
  return `${shown}. Оценка пула ${wdTime(raw)}, по замерам этой сети дольше`;
}

function fundLaneShort(leg) {
  if (!leg) return "";
  if (leg.chain === "arb" && leg.token === "USDC") return "по сумме · с кошелька до 1 мин";
  if (leg.chain === "ton") return "комиссия по сумме · по замеру около 6 мин";
  if (leg.chain === "btc" || leg.chain === "zec") return "комиссия по сумме · обычно от 15 мин";
  return "комиссия по сумме · обычно около 2 мин";
}

function fundLane(leg) {
  if (!leg) return "";
  if (leg.chain === "arb" && leg.token === "USDC") return "Комиссия пула — по сумме, обычно около 2 мин. С подключённого кошелька Arbitrum обычно до 1 мин. Комиссия Totum — 0.";
  if (leg.chain === "ton") return "Комиссия пула — по сумме. GRAM в TON: по замеру около 6 мин. Быстрее эта сеть на счёт не доходит. Комиссия Totum — 0.";
  if (leg.chain === "btc" || leg.chain === "zec") return "Комиссия пула — по сумме. Обычно от 15 мин. Комиссия Totum — 0.";
  return "Комиссия пула — по сумме. Обычно около 2 мин. Комиссия Totum — 0.";
}

function fundPaintLive(text) {
  const n = document.getElementById("fundLive");
  if (n) n.textContent = text || "";
}

let fundPrevTimer = 0;
let fundPrevGen = 0;
function fundSchedulePreview() {
  clearTimeout(fundPrevTimer);
  fundPrevTimer = setTimeout(() => { fundPreview().catch(() => {}); }, 700);
}

async function fundPreview() {
  const leg = fundLeg;
  if (!leg) return;
  const amount = String(document.getElementById("fundAmt")?.value || "").trim();
  const refund = fundMode === "exchange" ? fundPaintRefund() : null;
  const from = fundMode === "exchange" ? (refund?.ok ? refund.addr : "") : fundSource();
  const to = fundAddr();
  if (!amount || !from || !to) {
    fundPaintLive(fundLane(leg));
    return;
  }
  const gen = ++fundPrevGen;
  fundPaintLive("Считаем комиссию и срок пула…");
  const r = await fetch("/api/fund-status", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action: "pool", chain: leg.chain, token: leg.token, id: leg.id, amount, from, to, commit: false }),
    signal: AbortSignal.timeout(22000),
  });
  const j = await r.json().catch(() => ({}));
  if (gen !== fundPrevGen || fundLeg !== leg) return;
  if (!r.ok || !j.ok) { fundPaintLive(fundLane(leg)); return; }
  const fee = j.fee ? `Комиссия пула ${j.fee}. ` : "Комиссия пула уже в курсе. ";
  fundPaintLive(`${fee}На счёт ≈ ${j.netUsdc} USDC. Срок: ${wdTimePair(j.timeSec, j.timeQuote)}${j.provider === "Relay" ? " · Relay" : ""}. Комиссия Totum — 0.`);
}

let wdPrevTimer = 0;
let wdPrevGen = 0;
function wdSchedulePreview() {
  clearTimeout(wdPrevTimer);
  wdPrevTimer = setTimeout(() => { wdPreview().catch(() => {}); }, 700);
}

function wdPaintLive(text) {
  const n = document.getElementById("wdLive");
  if (n) n.textContent = text || "";
}

async function wdPreview() {
  const leg = wdLeg;
  if (!leg) return;
  if (wdNative(leg)) {
    wdPaintLive("Комиссия сети: удерживает Hyperliquid, точную сумму покажет кошелёк. Срок: обычно 3–5 мин. Комиссия Totum — 0.");
    return;
  }
  const { amount } = wdAmount();
  const picked = wdDestination();
  const from = fundAddr();
  if (!amount || !picked.dest || !picked.state?.ok || !from) {
    wdPaintLive(fundLane(leg));
    return;
  }
  const gen = ++wdPrevGen;
  wdPaintLive("Считаем комиссию и срок пула…");
  const r = await fetch("/api/fund-status", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action: "wd", chain: leg.chain, token: leg.token, id: leg.id, amount, dest: picked.dest, from, commit: false }),
    signal: AbortSignal.timeout(22000),
  });
  const j = await r.json().catch(() => ({}));
  if (gen !== wdPrevGen || wdLeg !== leg) return;
  if (!r.ok || !j.ok) { wdPaintLive(fundLane(leg)); return; }
  const fee = j.fee ? `Комиссия пула ${j.fee}. ` : "Комиссия пула уже в курсе. ";
  wdPaintLive(`${fee}Придёт ≈ ${j.net} ${leg.token}. Срок: ${wdTimePair(j.timeSec, j.timeQuote)}. Комиссия Totum — 0.`);
}

const KC_RC = [
  0x0000000000000001n, 0x0000000000008082n, 0x800000000000808an,
  0x8000000080008000n, 0x000000000000808bn, 0x0000000080000001n,
  0x8000000080008081n, 0x8000000000008009n, 0x000000000000008an,
  0x0000000000000088n, 0x0000000080008009n, 0x000000008000000an,
  0x000000008000808bn, 0x800000000000008bn, 0x8000000000008089n,
  0x8000000000008003n, 0x8000000000008002n, 0x8000000000000080n,
  0x000000000000800an, 0x800000008000000an, 0x8000000080008081n,
  0x8000000000008080n, 0x0000000080000001n, 0x8000000080008008n,
];
const KC_RHO = [
  [0, 36, 3, 41, 18],
  [1, 44, 10, 45, 2],
  [62, 6, 43, 15, 61],
  [28, 55, 25, 21, 56],
  [27, 20, 39, 8, 14],
];
const KC_MASK = (1n << 64n) - 1n;
function kcRot(x, n) {
  const s = BigInt(n);
  if (s === 0n) return x & KC_MASK;
  return ((x << s) | (x >> (64n - s))) & KC_MASK;
}
function kcF(A) {
  for (let round = 0; round < 24; round++) {
    const C = [0n, 0n, 0n, 0n, 0n];
    for (let x = 0; x < 5; x++) C[x] = A[x] ^ A[x + 5] ^ A[x + 10] ^ A[x + 15] ^ A[x + 20];
    const D = [0n, 0n, 0n, 0n, 0n];
    for (let x = 0; x < 5; x++) D[x] = C[(x + 4) % 5] ^ kcRot(C[(x + 1) % 5], 1);
    for (let i = 0; i < 25; i++) A[i] = (A[i] ^ D[i % 5]) & KC_MASK;
    const B = new Array(25);
    for (let x = 0; x < 5; x++) {
      for (let y = 0; y < 5; y++) B[y + 5 * ((2 * x + 3 * y) % 5)] = kcRot(A[x + 5 * y], KC_RHO[x][y]);
    }
    for (let i = 0; i < 25; i++) A[i] = B[i];
    for (let y = 0; y < 5; y++) {
      const row = [A[5 * y], A[1 + 5 * y], A[2 + 5 * y], A[3 + 5 * y], A[4 + 5 * y]];
      for (let x = 0; x < 5; x++) A[x + 5 * y] = (row[x] ^ ((~row[(x + 1) % 5]) & row[(x + 2) % 5])) & KC_MASK;
    }
    A[0] = (A[0] ^ KC_RC[round]) & KC_MASK;
  }
}
function keccak256(bytes) {
  const rate = 136;
  const st = Array(25).fill(0n);
  const msg = bytes instanceof Uint8Array ? bytes : Uint8Array.from(bytes);
  const tmp = new Uint8Array(Math.ceil((msg.length + 1) / rate) * rate);
  tmp.set(msg);
  tmp[msg.length] = 0x01;
  tmp[tmp.length - 1] ^= 0x80;
  for (let off = 0; off < tmp.length; off += rate) {
    for (let i = 0; i < rate; i += 8) {
      let v = 0n;
      for (let b = 0; b < 8; b++) v |= BigInt(tmp[off + i + b]) << BigInt(8 * b);
      st[i / 8] ^= v;
    }
    kcF(st);
  }
  const out = new Uint8Array(32);
  for (let i = 0; i < 32; i++) out[i] = Number((st[Math.floor(i / 8)] >> BigInt((i % 8) * 8)) & 0xffn);
  return out;
}
function checksumAddress(addr) {
  const lower = String(addr).slice(2).toLowerCase();
  const hash = keccak256(new TextEncoder().encode(lower));
  let out = "0x";
  for (let i = 0; i < 40; i++) {
    const byte = hash[i >> 1];
    const nibble = i % 2 === 0 ? byte >> 4 : byte & 0xf;
    const ch = lower[i];
    out += nibble >= 8 ? ch.toUpperCase() : ch;
  }
  return out;
}
function addrState(raw) {
  const s = String(raw || "").trim().replace(/\s+/g, "").replace(/^ethereum:/i, "");
  if (!s) return { ok: false, empty: true, addr: "", text: "Вставьте адрес" };
  if (!/^0x[0-9a-fA-F]{40}$/.test(s) || /^0x0{40}$/i.test(s)) return { ok: false, empty: false, addr: "", text: "Адрес недействителен" };
  const good = checksumAddress(s);
  const body = s.slice(2);
  if (body !== body.toLowerCase() && body !== body.toUpperCase() && good !== s) {
    return { ok: false, empty: false, addr: "", text: "Адрес недействителен" };
  }
  return { ok: true, empty: false, addr: good, text: "Адрес действителен" };
}
function wdTonLeg() {
  return wdLeg?.kind === "ton" || wdLeg?.chain === "ton";
}
function wdOwnPicked() {
  return document.querySelector("#wdDest button.on")?.dataset.dest !== "other";
}
let wdTon = "";
const WD_NETS = [
  { id: "arb", name: "Arbitrum", bridge: false },
  { id: "base", name: "Base", bridge: true },
  { id: "op", name: "Optimism", bridge: true },
  { id: "eth", name: "Ethereum", bridge: true },
  { id: "pol", name: "Polygon", bridge: true },
];
let wdNet = "arb";
let wdLeg = null;
function wdNetInfo() {
  return WD_NETS.find((n) => n.id === wdNet) || WD_NETS[0];
}
function wdPaintNets() {
  document.querySelectorAll("#wdNets button").forEach((n) => n.classList.toggle("on", n.dataset.net === wdNet));
}
function tonHoldings() {
  return (Array.isArray(window.totumTonHold) ? window.totumTonHold : []).filter((row) => Number(row.amount) > 0);
}
function wdIsTon() {
  return document.querySelector("#wdCoin button.on")?.dataset.coin === "ton";
}
function wdTonToken() {
  const rows = tonHoldings();
  return rows.find((row) => row.address === wdTon) || rows[0] || null;
}
function addrStateTon(raw) {
  const s = String(raw || "").trim();
  if (!s) return { ok: false, empty: true, addr: "", text: "Вставьте адрес" };
  if (!/^(EQ|UQ)[A-Za-z0-9_-]{46}$/.test(s)) return { ok: false, empty: false, addr: "", text: "Адрес недействителен" };
  return { ok: true, empty: false, addr: s, text: "Адрес действителен" };
}
function addrStateSol(raw) {
  const s = String(raw || "").trim();
  if (!s) return { ok: false, empty: true, addr: "", text: "Вставьте адрес" };
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(s)) return { ok: false, empty: false, addr: "", text: "Адрес недействителен" };
  return { ok: true, empty: false, addr: s, text: "Адрес действителен" };
}
function addrStateTron(raw) {
  const s = String(raw || "").trim();
  if (!s) return { ok: false, empty: true, addr: "", text: "Вставьте адрес" };
  if (!/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(s)) return { ok: false, empty: false, addr: "", text: "Адрес недействителен" };
  return { ok: true, empty: false, addr: s, text: "Адрес действителен" };
}
function addrStateLoose(raw) {
  const s = String(raw || "").trim();
  if (!s) return { ok: false, empty: true, addr: "", text: "Вставьте адрес" };
  if (s.length < 8 || s.length > 128 || /\s/.test(s)) return { ok: false, empty: false, addr: "", text: "Адрес недействителен" };
  return { ok: true, empty: false, addr: s, text: "Адрес действителен" };
}
function addrStateHex(raw, bytes, pad) {
  const s = String(raw || "").trim();
  if (!s) return { ok: false, empty: true, addr: "", text: "Вставьте адрес" };
  const m = s.match(/^0x([0-9a-fA-F]+)$/);
  if (!m || m[1].length < 1 || m[1].length > bytes * 2 || /^0+$/i.test(m[1])) {
    return { ok: false, empty: false, addr: "", text: "Адрес недействителен" };
  }
  const body = pad ? m[1].toLowerCase().padStart(bytes * 2, "0") : m[1].toLowerCase();
  return { ok: true, empty: false, addr: `0x${body}`, text: "Адрес действителен" };
}
function addrStateRe(raw, re, keep) {
  const s = String(raw || "").trim();
  if (!s) return { ok: false, empty: true, addr: "", text: "Вставьте адрес" };
  if (!re.test(s)) return { ok: false, empty: false, addr: "", text: "Адрес недействителен" };
  return { ok: true, empty: false, addr: keep ? keep(s) : s, text: "Адрес действителен" };
}
function wdAddressState(raw) {
  const chain = wdLeg?.chain || "";
  const kind = wdLeg?.kind || (wdIsTon() ? "ton" : "evm");
  if (chain === "aptos" || chain === "movement" || chain === "sui") return addrStateHex(raw, 32, true);
  if (chain === "starknet") return addrStateHex(raw, 32, false);
  if (chain === "fogo" || kind === "sol") return addrStateSol(raw);
  if (chain === "ton" || kind === "ton") return addrStateTon(raw);
  if (chain === "tron" || kind === "tron") return addrStateTron(raw);
  if (kind === "evm") return addrState(raw);
  if (chain === "btc") return addrStateRe(raw, /^(bc1[ac-hj-np-z02-9]{11,87}|[13][1-9A-HJ-NP-Za-km-z]{24,33})$/i, (s) => s.startsWith("bc1") || s.startsWith("BC1") ? s.toLowerCase() : s);
  if (chain === "near") return addrStateRe(raw, /^([a-f0-9]{64}|[a-z0-9]([a-z0-9._-]{0,62}[a-z0-9])?)$/);
  if (chain === "doge") return addrStateRe(raw, /^D[1-9A-HJ-NP-Za-km-z]{25,34}$/);
  if (chain === "xrp") return addrStateRe(raw, /^r[1-9A-HJ-NP-Za-km-z]{24,34}$/);
  if (chain === "cardano") return addrStateRe(raw, /^addr1[0-9a-z]{20,200}$/);
  if (chain === "bch") return addrStateRe(raw, /^(bitcoincash:)?[qp][0-9a-z]{20,100}$/i);
  if (chain === "stellar") return addrStateRe(raw, /^G[A-Z2-7]{55}$/);
  if (chain === "aleo") return addrStateRe(raw, /^aleo1[0-9a-z]{20,80}$/);
  return addrStateLoose(raw);
}
function wdApplyCoin() {
  const nets = document.getElementById("wdNets");
  if (nets) nets.hidden = true;
  const coin = document.getElementById("wdCoin");
  if (coin) coin.hidden = true;
  const leg = wdLeg;
  const name = leg ? `${leg.token} · ${leg.chainName}` : "Сеть";
  const netName = document.getElementById("wdNetName");
  if (netName) netName.textContent = name;
  const ownLabel = document.getElementById("wdOwnLabel");
  const arbLabel = document.getElementById("wdArbLabel");
  const addrLabel = document.getElementById("wdAddrLabel");
  const amtLabel = document.getElementById("wdAmtLabel");
  const addr = document.getElementById("wdAddr");
  const amt = document.getElementById("wdAmt");
  if (ownLabel) ownLabel.textContent = "Это мой кошелёк";
  if (arbLabel) arbLabel.textContent = leg ? `Это мой адрес в сети ${leg.chainName}` : "Это мой адрес";
  if (addrLabel) addrLabel.textContent = leg ? `Адрес сети ${leg.chainName}` : "Адрес";
  if (addr) {
    const chain = leg?.chain || "";
    addr.placeholder = chain === "ton" || leg?.kind === "ton" ? "UQ…"
      : chain === "sol" || chain === "fogo" || leg?.kind === "sol" ? "Адрес Solana"
      : chain === "tron" || leg?.kind === "tron" ? "T…"
      : chain === "btc" ? "bc1…"
      : chain === "near" ? "имя.near"
      : chain === "aptos" || chain === "movement" || chain === "sui" || chain === "starknet" || leg?.kind === "evm" ? "0x…"
      : "Адрес в этой сети";
  }
  if (amtLabel) amtLabel.textContent = "USDC";
  if (amt && document.activeElement !== amt) amt.placeholder = "больше 1";
  const otherBtn = document.querySelector("#wdDest [data-dest=other]");
  if (otherBtn) otherBtn.hidden = false;
  const tokens = document.getElementById("wdTonTokens");
  if (tokens) tokens.hidden = true;
}
function wdFillTon() {
  const btn = document.getElementById("wdCoinTon");
  if (btn) btn.hidden = true;
  const box = document.getElementById("wdTonTokens");
  if (box) box.hidden = true;
}
function wdAmount() {
  const raw = String(document.getElementById("wdAmt")?.value || "").trim().replace(",", ".");
  if (!/^\d+(\.\d{1,6})?$/.test(raw)) return { n: Number(raw), amount: "" };
  return { n: Number(raw), amount: hlAmount(raw) };
}
function wdDestination() {
  const leg = wdLeg;
  if (wdTonLeg() && wdOwnPicked()) {
    const state = tonAddr ? addrStateTon(tonAddr) : { ok: false, empty: true, addr: "", text: "Подключите TON Connect" };
    return { own: true, dest: state.addr || "", state };
  }
  const evmOwn = (!leg || leg.kind === "evm") && wdOwnPicked() && !wdIsTon();
  if (evmOwn) {
    const mine = fundAddr();
    const state = mine ? addrState(mine) : { ok: false, empty: true, addr: "", text: "Сначала подключите кошелёк" };
    return { own: true, dest: state.addr || "", state };
  }
  const state = wdAddressState(document.getElementById("wdAddr")?.value || "");
  return { own: false, dest: state.ok ? state.addr : "", state };
}
let wdPending = null;
function wdOwnText() {
  const n = document.getElementById("wdOwn");
  const sw = document.getElementById("wdSwitch");
  if (!n) return;
  const ownOn = wdOwnPicked() && !n.hidden;
  let linked = "";
  if (wdTonLeg()) linked = tonAddr;
  else if (!wdLeg || wdLeg.kind === "evm") linked = fundAddr();
  else linked = fundExtra[wdLeg.chain] || "";
  if (wdTonLeg()) n.textContent = linked ? `Кошелёк ${fundShort(linked)}` : "Подключите TON Connect";
  else n.textContent = linked ? `Кошелёк ${fundShort(linked)}` : "Сначала подключите кошелёк";
  if (sw) sw.hidden = !(ownOn && linked);
}
function wdChecks() {
  return {
    own: !!document.getElementById("wdOwnOk")?.checked,
    arb: !!document.getElementById("wdArb")?.checked,
    mine: !!document.getElementById("wdMine")?.checked,
  };
}
function wdResetDest() {
  document.querySelectorAll("#wdDest button").forEach(n => n.classList.toggle("on", n.dataset.dest === "own"));
  const other = document.getElementById("wdOther");
  if (other) other.hidden = true;
  const own = document.getElementById("wdOwn");
  if (own) own.hidden = false;
  const ownOk = document.getElementById("wdOwnOkWrap");
  if (ownOk) ownOk.hidden = false;
  for (const id of ["wdArb", "wdMine", "wdOwnOk"]) {
    const box = document.getElementById(id);
    if (box) box.checked = false;
  }
  const field = document.getElementById("wdAddr");
  if (field) field.value = "";
  wdOwnText();
  wdApplyCoin();
  wdGate();
}
function wdGate() {
  const btn = document.getElementById("wdGo");
  const st = document.getElementById("wdAddrState");
  const c = wdChecks();
  if (wdTonLeg() && wdOwnPicked()) {
    if (btn) {
      btn.disabled = !!tonAddr && !c.own;
      btn.textContent = tonAddr ? (c.own ? "Дальше" : "Подтвердить кошелёк") : "TON Connect";
    }
    return;
  }
  if (!wdIsTon() && wdOwnPicked() && (!wdLeg || wdLeg.kind === "evm")) {
    if (btn) { btn.disabled = !(c.own && fundAddr()); btn.textContent = "Дальше"; }
    return;
  }
  const state = wdAddressState(document.getElementById("wdAddr")?.value || "");
  const ready = c.arb && c.mine && state.ok;
  const netName = wdLeg?.chainName || (wdIsTon() ? "TON" : wdNetInfo().name);
  if (st) {
    st.textContent = !state.ok ? state.text : ready ? "Адрес действителен" : `Подтвердите, что адрес ваш и он в сети ${netName}`;
    st.classList.toggle("pos", ready);
    st.classList.toggle("neg", !state.empty && !state.ok);
  }
  if (btn) {
    btn.disabled = !ready;
    btn.textContent = ready ? "Дальше" : "Подтвердить адрес";
  }
}
function wdRow(k, v, cls) {
  return `<div class="wd-row ${cls || ""}"><span>${esc(k)}</span><b>${esc(v)}</b></div>`;
}
const WD_ARB = { id: "arb-usdc", chain: "arb", chainName: "Arbitrum", token: "USDC", kind: "evm", note: "", icon: "/icons/USDC.svg", tokenAddress: "0xaf88d065e77c8cc2239327c5edb3a432268e5831" };
const WD_PIN = ["USDT", "USDC", "ETH", "WETH", "BNB", "WBNB", "SOL", "TRX", "GRAM", "TON", "BTC", "WBTC"];
function wdNative(leg) {
  return !!leg && leg.chain === "arb" && leg.token === "USDC";
}
function wdLegs() {
  const rows = fundLegs().filter((leg) => leg?.token && !/deprecated/i.test(leg.token)).map((leg) => leg);
  if (!rows.some((leg) => leg.chain === "arb" && leg.token === "USDC")) rows.unshift({ ...WD_ARB });
  const rank = (leg) => {
    if (wdNative(leg)) return -1;
    const i = WD_PIN.indexOf(String(leg.token).toUpperCase());
    return i < 0 ? WD_PIN.length : i;
  };
  rows.sort((a, b) => rank(a) - rank(b) || String(a.token).localeCompare(String(b.token)) || String(a.chainName).localeCompare(String(b.chainName)));
  return rows;
}
function wdCount(shown, total, query, kind) {
  const n = document.getElementById("wdCount");
  if (!n) return;
  if (kind === "net") {
    n.textContent = query ? `Найдено ${shown}` : `${total} ${ruCount(total, "сеть", "сети", "сетей")}`;
    return;
  }
  n.textContent = query ? `Найдено ${shown}` : `${total} ${ruCount(total, "токен", "токена", "токенов")}`;
}
function wdPaintList() {
  const box = document.getElementById("wdList");
  if (!box) return;
  const q = String(document.getElementById("wdSearch")?.value || "").trim().toLowerCase();
  const all = wdLegs();
  box.replaceChildren();
  if (wdView === "nets" && wdSym) {
    const nets = all.filter((leg) => tokenKey(leg) === wdSym);
    const rows = nets.filter((leg) => !q || `${leg.chainName} ${leg.chain} ${fundAlias(leg.chain)}`.toLowerCase().includes(q));
    wdCount(rows.length, nets.length, q, "net");
    const frag = document.createDocumentFragment();
    frag.appendChild(fundRow({ back: "tokens", title: "Все токены", sub: wdSym, avatar: fundAvatar(nets[0] || { token: wdSym }) }));
    if (!rows.length) {
      const p = document.createElement("p");
      p.className = "muted small";
      p.style.padding = "12px";
      p.textContent = "Такой сети нет";
      frag.appendChild(p);
    } else {
      for (const leg of rows) {
        frag.appendChild(fundRow({
          id: leg.id,
          title: leg.chainName,
          sub: wdNative(leg) ? "комиссия сети в кошельке · обычно 3–5 мин" : fundLaneShort(leg),
          avatar: fundChainAvatar(leg),
        }));
      }
    }
    box.appendChild(frag);
    return;
  }
  const groups = groupTokens(all).filter((group) => !q || group.some((leg) => `${leg.token} ${leg.chainName} ${leg.chain} ${fundAlias(leg.chain)}`.toLowerCase().includes(q)));
  wdCount(groups.length, groupTokens(all).length, q, "token");
  if (!groups.length) {
    const p = document.createElement("p");
    p.className = "muted small";
    p.style.padding = "12px";
    p.textContent = "Такого токена в каталоге нет";
    box.appendChild(p);
    return;
  }
  const frag = document.createDocumentFragment();
  for (const group of groups) {
    const leg = group[0];
    frag.appendChild(fundRow({
      token: tokenKey(leg),
      title: leg.token,
      sub: `${group.length} ${ruCount(group.length, "сеть", "сети", "сетей")}`,
      avatar: fundAvatar(leg),
    }));
  }
  box.appendChild(frag);
}
function wdCatalog() {
  wdLeg = null;
  wdView = "tokens";
  wdSym = "";
  const pick = document.getElementById("wdPick");
  const pay = document.getElementById("wdPay");
  if (pick) pick.hidden = false;
  if (pay) pay.hidden = true;
  wdPaintList();
}
function wdOpenLeg(leg) {
  wdLeg = leg;
  wdHide("wdErr");
  wdHide("wdOut");
  const pick = document.getElementById("wdPick");
  const pay = document.getElementById("wdPay");
  if (pick) pick.hidden = true;
  if (pay) pay.hidden = false;
  wdPaintLive(wdNative(leg) ? "Комиссия сети: удерживает Hyperliquid, точную сумму покажет кошелёк. Срок: обычно 3–5 мин. Комиссия Totum — 0." : fundLane(leg));
  wdSchedulePreview();
  const evm = leg.kind === "evm";
  const ton = leg.kind === "ton" || leg.chain === "ton";
  const ownable = evm || ton;
  const ownBtn = document.querySelector("#wdDest [data-dest=own]");
  const otherBtn = document.querySelector("#wdDest [data-dest=other]");
  if (ownBtn) ownBtn.hidden = !ownable;
  if (otherBtn) otherBtn.hidden = false;
  document.querySelectorAll("#wdDest button").forEach((n) => n.classList.toggle("on", n.dataset.dest === (ownable ? "own" : "other")));
  const other = document.getElementById("wdOther");
  if (other) other.hidden = ownable;
  const own = document.getElementById("wdOwn");
  if (own) own.hidden = !ownable;
  const ownOk = document.getElementById("wdOwnOkWrap");
  if (ownOk) ownOk.hidden = !ownable;
  for (const id of ["wdArb", "wdMine", "wdOwnOk"]) {
    const box = document.getElementById(id);
    if (box) box.checked = false;
  }
  const field = document.getElementById("wdAddr");
  if (field) field.value = "";
  const state = document.getElementById("wdAddrState");
  if (state) { state.textContent = "Вставьте адрес"; state.classList.remove("pos", "neg"); }
  wdOwnText();
  wdApplyCoin();
  wdGate();
  let info = null;
  try { info = window.totumWallet?.out?.() || null; } catch { info = null; }
  wdPaint(info);
}
function wdLoadCatalog() {
  fetch("/api/fund-status?catalog=1").then((r) => r.json()).then((j) => {
    if (!wdDlg?.open || !Array.isArray(j.legs) || j.legs.length < 20) return;
    const fresh = j.legs.filter((leg) => leg?.token && !/deprecated/i.test(leg.token));
    if (fresh.length < 20) return;
    FUND_LEGS.splice(0, FUND_LEGS.length, ...fresh.map((leg) => ({
      id: String(leg.id || `${leg.chain}:${leg.token}`),
      chain: leg.chain,
      chainName: leg.chainName || leg.chain,
      token: leg.token,
      kind: leg.kind || "other",
      note: leg.note || "",
      icon: leg.icon || "",
      tokenAddress: leg.tokenAddress || "",
    })));
    if (!wdLeg) wdPaintList();
  }).catch(() => {});
}
function wdOpenReview() {
  wdHide("wdErr");
  wdHide("wdOut");
  const leg = wdLeg;
  if (!leg) { wdSay("Сначала выберите сеть.", true); return; }
  const { n, amount } = wdAmount();
  let info = null;
  try { info = window.totumWallet?.out?.() || null; } catch { info = null; }
  const max = info ? (info.unified ? info.spot : info.perp) : 0;
  if (!(n > 1) || !amount) { wdSay("Сумма должна быть больше 1 USDC.", true); return; }
  if (n > max + 1e-8) { wdSay(`Можно вывести ${money(max)} USDC.`, true); return; }
  const picked = wdDestination();
  if (!picked.dest || !picked.state.ok) {
    wdSay(picked.own ? "Сначала подключите кошелёк." : "Адрес недействителен.", true);
    return;
  }
  if (picked.own && leg.kind !== "evm" && !wdTonLeg()) {
    wdSay("Адрес торгового счёта — не адрес этой сети. Нажмите «Сменить кошелёк» или вставьте адрес получателя.", true);
    return;
  }
  const c = wdChecks();
  if (picked.own && !c.own) { wdSay("Подтвердите, что это ваш адрес.", true); return; }
  if (!picked.own && (!c.arb || !c.mine)) {
    wdSay(`Подтвердите, что адрес ваш и он в сети ${leg.chainName}.`, true);
    return;
  }
  const mine = fundAddr();
  const openSheet = (pending, rows, warn) => {
    wdPending = pending;
    const box = document.getElementById("wdReview");
    if (box) box.innerHTML = `<div class="wd-sheet">${rows.join("")}</div><p class="wd-warn">${esc(warn)}</p>`;
    const err = document.getElementById("wdFinalErr");
    if (err) { err.hidden = true; err.textContent = ""; }
    const finNet = document.getElementById("wdFinalNet");
    if (finNet) finNet.textContent = `${leg.token} · ${leg.chainName}`;
    const fin = document.getElementById("wdFinal");
    fin?.showModal();
    pinDlg(fin);
    const body = fin?.querySelector(".dlg-body");
    if (body) body.scrollTop = 0;
  };
  const addrShown = picked.own ? picked.dest : (String(document.getElementById("wdAddr")?.value || "").trim() || picked.dest);
  const sheet = {
    ton: false,
    bridge: false,
    mode: wdNative(leg) ? "native" : "pool",
    chain: leg.chain,
    token: leg.token,
    id: leg.id,
    kind: leg.kind,
    netName: leg.chainName,
    dest: picked.dest,
    own: picked.own,
    amount,
    amountSend: amount,
    mine,
    net: "",
    timeSec: 0,
    same: !!mine && picked.dest.toLowerCase() === mine.toLowerCase(),
  };
  if (wdNative(leg)) {
    openSheet({ ...sheet, mode: "native", timeSec: 240 }, [
      wdRow("Куда", `${leg.token} · ${leg.chainName}`),
      wdRow("Адрес", addrShown, "addr"),
      wdRow("Списываем", `${amount} USDC`),
      wdRow("Комиссия сети", "удерживает Hyperliquid, точное число в кошельке"),
      wdRow("Комиссия Totum", "0"),
      wdRow("Срок", "обычно 3–5 мин"),
    ], "Одна подпись счёта. Кнопка ниже откроет кошелёк — подпись уже будет там. Hyperliquid сам удержит комиссию сети, кошелёк покажет точное число. На чужой адрес в сети Arbitrum деньги не вернуть.");
    return;
  }
  const btn = document.getElementById("wdGo");
  if (btn) { btn.disabled = true; btn.textContent = "Считаем…"; }
  evmPost({
    action: "wd",
    chain: leg.chain,
    token: leg.token,
    id: leg.id,
    amount,
    dest: picked.dest,
    from: mine,
    commit: true,
  }).then((q) => {
    if (q.mode !== "pool" || hlAmount(q.amountSend) !== amount) throw new Error("Пул изменил сумму. Деньги не уходили.");
    if (!/^0x[a-fA-F0-9]{40}$/.test(q.depositAddress || "")) throw new Error("Пул не дал адрес одной подписи.");
    if (String(q.depositAddress).toLowerCase() === String(picked.dest).toLowerCase()) throw new Error("Пул подставил адрес получателя. Деньги не уходили.");
    openSheet({ ...sheet, mode: "pool", net: q.net, timeSec: q.timeSec, amountSend: amount, depositAddress: q.depositAddress, quotedAt: Date.now() }, [
      wdRow("Куда", `${leg.token} · ${leg.chainName}`),
      wdRow("Адрес", addrShown, "addr"),
      wdRow("Списываем", `${amount} USDC`),
      wdRow("Придёт", `≈ ${q.net} ${leg.token}`, "recv"),
      wdRow("Комиссия пула", q.fee || "уже в курсе, отдельно Totum не берёт"),
      wdRow("Срок", wdTimePair(q.timeSec, q.timeQuote)),
      wdRow("Комиссия Totum", "0"),
    ], "Одна подпись: USDC уходит с торгового счёта сразу. Кнопка ниже откроет кошелёк — подпись уже будет там. На адрес в выбранной сети придёт сумма пула, без второй подписи. Чужой адрес не вернуть.");
  }).catch((e) => {
    wdSay(wdHuman(e), true);
  }).finally(() => {
    if (btn) { btn.disabled = false; wdGate(); }
  });
}

function wdPaint(info) {
  const avail = document.getElementById("wdAvail");
  const spot = document.getElementById("wdSpot");
  const net = document.getElementById("wdNet");
  const max = info ? (info.unified ? info.spot : info.perp) : 0;
  if (avail) avail.textContent = info ? `Доступно ${money(max)} USDC` : "Сначала подключите кошелёк";
  if (spot) {
    const extra = info && !info.unified && info.spot > 0.01;
    spot.hidden = !extra;
    spot.textContent = extra ? `На споте ${money(info.spot)} USDC. Сначала переведите на фьючерсы.` : "";
  }
  const leg = wdLeg;
  if (net) {
    if (!leg) net.textContent = "";
    else if (wdNative(leg)) net.textContent = "USDC в сети Arbitrum. Одна подпись счёта. Hyperliquid сам удержит комиссию сети — кошелёк покажет число. Totum — 0.";
    else net.textContent = `На ${leg.token} · ${leg.chainName} уйдёт USDC одной подписью. Сумму и время покажем перед подписью. Totum — 0.`;
  }
  return max;
}

async function wdOpen() {
  wdHide("wdErr");
  wdHide("wdOut");
  document.querySelectorAll("#wdCoin button").forEach((n) => n.classList.toggle("on", n.dataset.coin === "usdc"));
  wdFillTon();
  const search = document.getElementById("wdSearch");
  if (search) search.value = "";
  wdCatalog();
  let info = null;
  try { info = window.totumWallet?.out?.() || null; } catch { info = null; }
  wdPaint(info);
  wdDlg.showModal();
  pinDlg(wdDlg);
  fundArm();
  if (document.activeElement === search) search.blur();
  try { wdDlg.focus({ preventScroll: true }); } catch { try { wdDlg.focus(); } catch { /* диалог уже на экране */ } }
  requestAnimationFrame(() => {
    if (document.activeElement === search) search.blur();
  });
  wdLoadCatalog();
  try { await window.totumWallet?.refresh?.(); } catch { /* баланс обновится сам */ }
  try { info = window.totumWallet?.out?.() || info; } catch { /* старые цифры */ }
  if (wdDlg.open) wdPaint(info);
}

document.getElementById("btnWithdraw")?.addEventListener("click", wdOpen);
document.getElementById("wdClose")?.addEventListener("click", () => wdDlg.close());
document.getElementById("wdSearch")?.addEventListener("input", () => { if (!wdLeg) wdPaintList(); });
document.getElementById("wdList")?.addEventListener("click", (e) => {
  const back = e.target.closest("button[data-back]");
  if (back) {
    wdView = "tokens";
    wdSym = "";
    const search = document.getElementById("wdSearch");
    if (search) search.value = "";
    wdPaintList();
    return;
  }
  const tok = e.target.closest("button[data-token]");
  if (tok) {
    wdSym = tok.dataset.token || "";
    wdView = "nets";
    const search = document.getElementById("wdSearch");
    if (search) search.value = "";
    wdPaintList();
    return;
  }
  const b = e.target.closest("button[data-id]");
  if (!b) return;
  const leg = wdLegs().find((item) => item.id === b.dataset.id);
  if (!leg) return;
  wdOpenLeg(leg);
});
document.getElementById("wdBackNet")?.addEventListener("click", () => {
  wdHide("wdErr");
  wdHide("wdOut");
  wdLeg = null;
  wdView = wdSym ? "nets" : "tokens";
  const pick = document.getElementById("wdPick");
  const pay = document.getElementById("wdPay");
  if (pick) pick.hidden = false;
  if (pay) pay.hidden = true;
  wdPaintList();
  const search = document.getElementById("wdSearch");
  if (document.activeElement === search) search.blur();
});
document.getElementById("wdAmt")?.addEventListener("input", () => {
  try { wdPaint(window.totumWallet?.out?.() || null); } catch { wdPaint(null); }
  wdSchedulePreview();
});
document.getElementById("wdNets")?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-net]");
  if (!b || wdIsTon()) return;
  wdNet = b.dataset.net || "arb";
  wdPaintNets();
  wdApplyCoin();
  wdHide("wdErr");
  try { wdPaint(window.totumWallet?.out?.() || null); } catch { wdPaint(null); }
  wdGate();
});
document.getElementById("wdCoin")?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-coin]");
  if (!b || b.hidden) return;
  document.querySelectorAll("#wdCoin button").forEach((n) => n.classList.toggle("on", n === b));
  for (const id of ["wdArb", "wdMine", "wdOwnOk"]) {
    const box = document.getElementById(id);
    if (box) box.checked = false;
  }
  const field = document.getElementById("wdAddr");
  if (field) field.value = "";
  const amt = document.getElementById("wdAmt");
  if (amt) amt.value = "";
  if (wdIsTon()) wdApplyCoin();
  else wdResetDest();
  wdHide("wdErr");
  try { wdPaint(window.totumWallet?.out?.() || null); } catch { wdPaint(null); }
  wdGate();
});
document.getElementById("wdTonTokens")?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-token]");
  if (!b) return;
  wdTon = b.dataset.token || "";
  wdFillTon();
  wdApplyCoin();
  try { wdPaint(window.totumWallet?.out?.() || null); } catch { wdPaint(null); }
});
document.getElementById("wdDest")?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-dest]");
  if (!b) return;
  document.querySelectorAll("#wdDest button").forEach(n => n.classList.toggle("on", n === b));
  const other = b.dataset.dest === "other";
  const box = document.getElementById("wdOther");
  if (box) box.hidden = !other;
  const own = document.getElementById("wdOwn");
  if (own) own.hidden = other;
  const ownOk = document.getElementById("wdOwnOkWrap");
  if (ownOk) ownOk.hidden = other;
  wdOwnText();
  wdHide("wdErr");
  wdGate();
});
document.getElementById("wdArb")?.addEventListener("change", () => {
  const mine = document.getElementById("wdMine");
  const arb = document.getElementById("wdArb");
  if (mine && arb) mine.checked = arb.checked;
  wdGate();
});
document.getElementById("wdMine")?.addEventListener("change", wdGate);
document.getElementById("wdOwnOk")?.addEventListener("change", wdGate);
document.getElementById("wdSwitch")?.addEventListener("click", async (e) => {
  wdHide("wdErr");
  const leg = wdLeg;
  if (wdTonLeg()) { await openTonWallets(); return; }
  if (leg?.kind === "evm") {
    e.preventDefault();
    e.stopPropagation();
    try { await openTradingWallet(true); }
    catch (err) { wdSay(human(err), true); }
    finally { wdOwnText(); wdGate(); }
    return;
  }
  if (leg && wcSpec(leg)) {
    e.preventDefault();
    e.stopPropagation();
    delete fundExtra[leg.chain];
    delete wcSessions[leg.chain];
    try { await fundConnectWc(leg, "wd"); }
    catch (err) { wdSay(human(err), true); }
    finally {
      wdOwnText();
      wdGate();
    }
    return;
  }
  e.preventDefault();
  e.stopPropagation();
  await pageShield();
  if (wdDlg?.open) wdDlg.close();
  document.getElementById("btnConnect")?.click();
  setTimeout(() => {
    const pick = document.getElementById("walletPick");
    const back = () => {
      if (wdDlg && !wdDlg.open) { wdDlg.showModal(); pinDlg(wdDlg); }
      wdOwnText();
      wdGate();
    };
    if (pick?.open) {
      pick.addEventListener("close", back, { once: true });
      return;
    }
    back();
  }, 80);
});
document.getElementById("wdAddr")?.addEventListener("input", () => { paintFullAddr("wdAddr", "wdAddrFull"); wdGate(); wdSchedulePreview(); });
document.getElementById("wdMax")?.addEventListener("click", () => {
  let info = null;
  try { info = window.totumWallet?.out?.() || null; } catch { info = null; }
  const max = wdPaint(info);
  const amt = document.getElementById("wdAmt");
  if (amt) amt.value = max > 1 ? money(max) : "";
  wdPaint(info);
});
document.getElementById("wdGo")?.addEventListener("click", () => {
  if (wdTonLeg() && wdOwnPicked() && !tonAddr) { openTonWallets(); return; }
  wdOpenReview();
});
document.getElementById("wdBack")?.addEventListener("click", () => document.getElementById("wdFinal")?.close());
document.getElementById("wdSend")?.addEventListener("click", async () => {
  const btn = document.getElementById("wdSend");
  const err = document.getElementById("wdFinalErr");
  if (!btn || btn.disabled) return;
  fundUnlock();
  const fail = (text) => { if (err) { err.hidden = false; err.textContent = text; } };
  const pending = wdPending;
  if (!pending?.dest) { fail("Сначала проверьте адрес."); return; }
  const again = wdDestination();
  const { n, amount } = wdAmount();
  const caseSensitive = pending.kind === "sol" || pending.kind === "tron" || pending.chain === "fogo";
  const sameDest = caseSensitive ? again.dest === pending.dest : again.dest.toLowerCase() === String(pending.dest || "").toLowerCase();
  const minOk = n > 1 && !!amount && !pending.bridge && !pending.ton;
  if (!sameDest || amount !== pending.amount || !minOk) {
    fail("Сумма или адрес изменились. Нажмите «Изменить» и проверьте ещё раз.");
    return;
  }
  const c = wdChecks();
  if (again.own && !c.own) {
    fail("Подтверждение адреса снято. Вывод остановлен.");
    return;
  }
  if (!again.own && (!c.arb || !c.mine)) {
    fail("Подтверждение адреса снято. Вывод остановлен.");
    return;
  }
  if (pending.ton || pending.bridge || (pending.mode !== "native" && pending.mode !== "pool")) {
    fail("Этот маршрут больше не запускается. Деньги на месте.");
    return;
  }
  const ex = window.totumWallet?.ex?.();
  const can = pending.mode === "native" ? typeof ex?.withdraw3 === "function" : typeof ex?.sendAsset === "function";
  if (!ex || !can) {
    fail("Подключите кошелёк ещё раз. Ключ для сделок этот вывод не подписывает.");
    return;
  }
  const liveUser = String(window.totumWallet.addr() || "").toLowerCase();
  if (liveUser !== String(pending.mine || "").toLowerCase()) { fail("Кошелёк сменился. Откройте вывод ещё раз."); return; }
  const going = wdLoad();
  if (pending.mode === "pool" && going?.pool && going.phase === "wait" && Date.now() - Number(going.started) < 40 * 60 * 1000) {
    fail("Вывод уже идёт. Вторую подпись ставить не нужно.");
    document.getElementById("wdFinal")?.close();
    wdDlg.close();
    cashOpen();
    cashWatch();
    return;
  }
  btn.disabled = true;
  const prev = btn.textContent;
  btn.textContent = "Ждём подпись…";
  if (err) err.hidden = true;
  let before = null;
  let sendTo = pending.dest;
  let sendAmt = pending.amount;
  let depositAddress = "";
  if (pending.mode === "pool") {
    const age = Date.now() - Number(pending.quotedAt || 0);
    const fresh = age >= 0 && age < 15000 && /^0x[a-fA-F0-9]{40}$/.test(pending.depositAddress || "");
    if (fresh) {
      sendTo = String(pending.depositAddress).toLowerCase();
      sendAmt = hlAmount(pending.amount);
      depositAddress = pending.depositAddress;
    } else {
      btn.textContent = "Считаем…";
      try {
        const q = await evmPost({
          action: "wd",
          chain: pending.chain,
          token: pending.token,
          id: pending.id,
          amount: pending.amount,
          dest: pending.dest,
          from: liveUser,
          commit: true,
        });
        if (q.mode !== "pool") throw new Error("Пул не собрал одну подпись. Деньги не уходили.");
        if (!/^0x[a-fA-F0-9]{40}$/.test(q.depositAddress || "")) throw new Error("Пул не дал адрес одной подписи.");
        if (hlAmount(q.amountSend) !== hlAmount(pending.amount)) throw new Error("Пул изменил сумму. Нажмите «Изменить».");
        if (String(q.depositAddress).toLowerCase() === String(pending.dest).toLowerCase()) throw new Error("Пул подставил адрес получателя. Деньги не уходили.");
        const prevNet = Number(pending.net);
        const nextNet = Number(q.net);
        const drop = prevNet - nextNet;
        const stable = /^(USDT|USDC|DAI|USDH)$/i.test(pending.token);
        if (prevNet > 0 && nextNet > 0 && (stable ? drop > 0.5 : drop / prevNet > 0.01)) {
          throw new Error("Курс изменился. Нажмите «Изменить» и посчитайте ещё раз.");
        }
        sendTo = String(q.depositAddress).toLowerCase();
        sendAmt = hlAmount(q.amountSend);
        depositAddress = q.depositAddress;
        if (q.net) pending.net = q.net;
        if (q.timeSec) pending.timeSec = q.timeSec;
      } catch (e) {
        btn.disabled = false;
        btn.textContent = prev;
        fail(wdHuman(e));
        return;
      }
    }
  }
  const beforePromise = pending.mode === "pool" ? null : fetch("/api/fund-status?address=" + pending.dest)
    .then(async (r) => {
      const j = await r.json().catch(() => ({}));
      return r.ok && j.ok ? String(j.usdc || "0") : null;
    })
    .catch(() => null);
  window.__totumForceWallet = 1;
  try {
    const since = Date.now();
    btn.textContent = "Открываем кошелёк…";
    const res = pending.mode === "native"
      ? await ex.withdraw3({ destination: pending.dest, amount: pending.amount })
      : await ex.sendAsset({
        destination: sendTo,
        sourceDex: "",
        destinationDex: "",
        token: "USDC:0x6d1e7cde53ba9467b783cb7c530ce054",
        amount: sendAmt,
        fromSubAccount: "",
      });
    if (res && res.status && res.status !== "ok") throw new Error("Totum не принял вывод. Деньги на месте.");
    if (beforePromise) before = await beforePromise;
    const job = pending.mode === "pool" ? {
      pool: true,
      depositAddress,
      addr: pending.dest,
      amount: sendAmt,
      net: pending.net,
      token: pending.token,
      started: since,
      since,
      phase: "wait",
      chimed: false,
      bridge: false,
      chain: pending.chain,
      netName: pending.netName,
      timeSec: Number(pending.timeSec) || 60,
      step: "USDC списан одной подписью. Пул доводит перевод и сам его не бросает.",
    } : {
      addr: pending.dest,
      amount: pending.amount,
      net: pending.amount,
      started: since,
      since,
      before,
      phase: "wait",
      chimed: false,
      bridge: false,
      native: true,
      chain: "arb",
      netName: "Arbitrum",
      step: "",
    };
    wdSave(job);
    const amt = document.getElementById("wdAmt");
    if (amt) amt.value = "";
    wdPending = null;
    wdCatalog();
    document.getElementById("wdFinal")?.close();
    wdDlg.close();
    cashOpen();
    cashWatch();
    try { await window.totumWallet.refresh?.(); } catch { /* баланс Totum обновится сам */ }
  } catch (e) {
    if (e?.message) fail(wdHuman(e));
  } finally {
    btn.disabled = false;
    btn.textContent = prev;
    window.__totumForceWallet = 0;
  }
});

const WDKEY = "totum.wd";
const WD_MS = 5 * 60 * 1000;

function wdLoad() {
  try {
    const j = JSON.parse(localStorage.getItem(WDKEY) || "null");
    return j && j.addr ? j : null;
  } catch { return null; }
}
function wdSave(job) {
  try { localStorage.setItem(WDKEY, JSON.stringify(job)); } catch { /* прогресс останется на экране */ }
}

function cashLeft(job) {
  return Math.max(0, WD_MS - (Date.now() - Number(job.started || 0)));
}

function cashPick() {
  const wd = wdLoad();
  const deps = depRead();
  const last = depLast();
  if (last && !deps.some((j) => j.started === last.started)) deps.push(last);
  const rows = [wd, ...deps].filter((j) => j && j.started);
  const live = rows.filter((j) => j.phase === "wait").sort((a, b) => Number(b.started) - Number(a.started))[0];
  if (live) return live;
  return rows.sort((a, b) => Number(b.doneAt || b.started) - Number(a.doneAt || a.started))[0] || null;
}

function cashFresh(job) {
  if (!job) return false;
  if (job.phase === "wait") return true;
  return Date.now() - Number(job.doneAt || job.started) < 30 * 60 * 1000;
}

function cashIn(job) {
  return !!job && (job.side === "in" || job.mode === "hl" || (job.mode === "pool" && !job.pool));
}

function cashLabel(job) {
  const inn = cashIn(job);
  if (job.phase === "ok") return inn ? "Пополнение успешно" : "Вывод успешно";
  if (job.phase === "fail") return inn ? "Пополнение не дошло" : "Вывод не дошёл";
  if (!inn) return "Вывод в процессе";
  const st = job.status || "";
  if (st === "KNOWN_DEPOSIT_TX") return "Пополнение · сеть увидела";
  if (st === "PROCESSING") return "Пополнение · зачисляем";
  if (st === "INCOMPLETE_DEPOSIT") return "Пополнение · сумма не полная";
  return "Пополнение · ждём перевод";
}

function cashPaint() {
  const job = cashPick();
  const show = cashFresh(job);
  const text = show ? cashLabel(job) : "";
  const trade = document.getElementById("cashNote");
  if (trade) trade.hidden = true;
  for (const n of document.querySelectorAll("[data-cash-note]")) {
    n.hidden = !show;
    n.classList.toggle("ok", !!show && job.phase === "ok");
    n.textContent = text;
  }
  const dlg = document.getElementById("cashDlg");
  if (!dlg?.open || !job) return;
  const title = document.getElementById("cashTitle");
  const addr = document.getElementById("cashAddr");
  const eta = document.getElementById("cashEta");
  const bar = document.getElementById("cashBar");
  const wrap = document.getElementById("cashBarWrap");
  const ok = document.getElementById("cashOk");
  const inn = cashIn(job);
  const span = inn || job.pool ? Math.max(90 * 1000, (Number(job.timeSec) || (inn ? 360 : 120)) * 1000) : (job.bridge ? 8 * 60 * 1000 : WD_MS);
  const left = Math.max(0, span - (Date.now() - Number(job.started || 0)));
  const passed = Math.max(0, Date.now() - Number(job.started || 0));
  const where = (inn || job.pool || job.bridge || job.native) ? (job.netName || "выбранной сети") : "Arbitrum One";
  const pct = job.phase === "ok" ? 100 : Math.min(92, 8 + Math.round((1 - left / span) * 84));
  if (bar) bar.style.width = pct + "%";
  if (wrap) wrap.classList.toggle("ok", job.phase === "ok");
  const step = job.phase === "ok" ? 3 : job.status === "PROCESSING" || job.status === "KNOWN_DEPOSIT_TX" || left < span * 0.55 ? 2 : 1;
  const labels = inn ? ["Отправлено", "Сеть", "Счёт"] : job.pool ? ["Подписано", "Пул", "Кошелёк"] : job.bridge ? ["Подписано", "Totum", "Кошелёк"] : ["Подписано", "Сеть", "Кошелёк"];
  document.querySelectorAll("#cashSteps span").forEach(n => {
    const k = Number(n.dataset.step);
    if (labels[k - 1]) n.textContent = labels[k - 1];
    n.classList.toggle("done", k < step || job.phase === "ok");
    n.classList.toggle("on", k === step && job.phase !== "ok" && job.phase !== "fail");
  });
  if (title) title.textContent = cashLabel(job);
  if (addr) {
    addr.textContent = job.phase === "fail"
      ? (job.step || (inn ? "Пул не довёл пополнение. Монеты вернутся на адрес возврата." : "Пул вернул USDC на торговый счёт. До выбранной сети перевод не дошёл."))
      : job.phase === "ok"
      ? (inn
        ? `На счёт пришло около ${job.net || ""} USDC. Отправлено ${job.amount || ""} ${job.token || ""} из сети ${where}.`.replace(/\s+/g, " ").trim()
        : job.pool
        ? `${job.net || ""} ${job.token || ""} на ${job.addr} в сети ${where}.`.replace(/\s+/g, " ").trim()
        : `${job.net || ""} USDC на ${job.addr} в сети ${where}.`.replace(/\s+/g, " ").trim())
      : (inn
        ? (job.step || `Ждём ${job.amount || ""} ${job.token || ""} в сети ${where}. На счёт придёт около ${job.net || ""} USDC.`)
        : job.pool
        ? (job.step || `На ${job.addr} в сети ${where} придёт около ${job.net} ${job.token}.`)
        : job.native
        ? `На ${job.addr} в сети Arbitrum One придёт USDC. Списано ${job.amount}. Hyperliquid удерживает комиссию сети сам. Totum — 0.`
        : job.bridge
        ? (job.step || `На ${job.addr} в сети ${where} придёт ${job.net} USDC.`)
        : `На ${job.addr} в сети Arbitrum One придёт ${job.net} USDC. С Totum списано ${job.amount}, комиссия 1.`);
  }
  if (eta) {
    eta.hidden = job.phase === "ok" || job.phase === "fail";
    const min = Math.max(1, Math.ceil(left / 60000));
    const gone = Math.max(1, Math.floor(passed / 60000));
    eta.textContent = inn
      ? `Обычно ${wdTime(job.timeSec)}. Прошло ${gone} мин. Это срок сети и пула, Totum его не сокращает и перевод не отменяет.`
      : job.pool
      ? `USDC уже списан одной подписью. ${job.token || "Токен"} в сети ${where}: обычно ${wdTime(job.timeSec)}. Если дольше — Totum вывод не отменяет, ждём пул.`
      : job.native
      ? (left > 0 ? "Перевод в сети Arbitrum One ещё идёт. Обычно 3–5 минут." : "Сеть ещё подтверждает перевод.")
      : job.bridge
      ? "Hyperliquid выпускает USDC около 5 минут, затем мост отправляет их в выбранную сеть. Вторую подпись ставить не нужно."
      : (left > 0
        ? `Перевод в сети Arbitrum One ещё идёт. На адрес примерно через ${min} мин.`
        : "Мост ещё подтверждает перевод. Обычно это уже последние минуты.");
  }
  if (ok) {
    if (job.phase !== "ok") { ok.hidden = true; ok.classList.remove("ok"); ok.textContent = ""; }
    else if (!ok.classList.contains("ok") || ok.dataset.for !== String(job.started)) {
      ok.hidden = false;
      ok.classList.add("ok");
      ok.dataset.for = String(job.started);
      ok.innerHTML = `<span class="fund-mark" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13"/><path d="M10 16.5l4 4 8-9"/></svg></span><span>${inn ? "Пополнение успешно" : "Вывод успешно"} · ${esc(where)}</span>`;
    }
  }
}

async function cashArrive(job) {
  if (!job || job.phase === "ok" || job.phase === "fail") return job;
  if (job.pool) {
    if (!/^0x[a-fA-F0-9]{40}$/.test(job.depositAddress || "")) return job;
    let next = job;
    try {
      const st = await evmPost({ action: "wd-status", depositAddress: job.depositAddress });
      if (st.done) next = { ...job, phase: "ok", doneAt: Date.now(), net: st.out || job.net, step: "Пул доставил перевод." };
      else if (st.failed) next = { ...job, phase: "fail", doneAt: Date.now(), step: "Пул вернул USDC на торговый счёт и перевод не довёл. Totum комиссию не брал. Если сумма чуть меньше — это удержание пула." };
      else if (st.incomplete) next = { ...job, step: "Пул получил не всю сумму. Ждём, пока он вернёт USDC на торговый счёт." };
      else next = { ...job, step: "USDC списан одной подписью. Пул ещё ведёт перевод. Totum его не отменяет." };
    } catch (e) {
      next = { ...job, step: wdHuman(e) };
    }
    if (JSON.stringify(next) !== JSON.stringify(job)) {
      wdSave(next);
      if (next.phase === "ok" && !next.chimed) {
        next.chimed = true;
        wdSave(next);
        fundChime();
      }
    }
    return next;
  }
  if (job.bridge) {
    const user = fundAddr();
    if (!user) return job;
    let next = job;
    try {
      if (job.needsArm) {
        const armed = await evmPost({ action: "arm", user, dest: job.addr, chain: job.chain, amount: job.amount, since: job.since || job.started });
        next = { ...next, needsArm: false, step: armed.step || next.step };
      }
      const st = await evmPost({ action: "step", user });
      if (st.done) next = { ...next, phase: "ok", doneAt: Date.now(), net: st.got || next.net, step: st.step || next.step, needsArm: false };
      else if (st.idle) next = { ...next, needsArm: true };
      else next = { ...next, step: st.step || next.step, needsArm: false };
    } catch (e) {
      next = { ...job, step: wdHuman(e) };
    }
    if (JSON.stringify(next) !== JSON.stringify(job)) {
      wdSave(next);
      if (next.phase === "ok" && !next.chimed) {
        next.chimed = true;
        wdSave(next);
        fundChime();
      }
    }
    return next;
  }
  let next = job;
  if (job.before != null) {
    try {
      const r = await fetch("/api/fund-status?address=" + job.addr);
      const j = await r.json().catch(() => ({}));
      const was = units(job.before) || 0n;
      const now = units(j.usdc || "0") || 0n;
      const need = units(job.net) || 0n;
      if (r.ok && j.ok && now >= was + need - 5000n) next = { ...job, phase: "ok", doneAt: Date.now() };
    } catch { /* проверим следующим заходом */ }
  }
  if (next.phase !== "ok" && Date.now() - Number(job.started) >= WD_MS + 3 * 60 * 1000) {
    next = { ...job, phase: "ok", doneAt: Date.now() };
  }
  if (next !== job) {
    wdSave(next);
    if (!next.chimed) {
      next.chimed = true;
      wdSave(next);
      fundChime();
    }
  }
  return next;
}

let cashTimer = 0;
let cashHit = 0;
function cashWatch() {
  clearInterval(cashTimer);
  cashHit = 0;
  cashTimer = setInterval(async () => {
    const job = cashPick();
    if (!job || job.phase !== "wait") { cashPaint(); clearInterval(cashTimer); cashTimer = 0; return; }
    if (!cashIn(job) && ++cashHit % 4 === 1 && !cashWatch.busy) {
      cashWatch.busy = true;
      try { await cashArrive(job); } finally { cashWatch.busy = false; }
    }
    cashPaint();
  }, 3000);
}

function cashOpen() {
  const dlg = document.getElementById("cashDlg");
  if (!dlg) return;
  const list = document.getElementById("cashHistList");
  if (list) list.hidden = true;
  if (!dlg.open) dlg.showModal();
  pinDlg(dlg);
  cashPaint();
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
}

async function cashHistory() {
  const box = document.getElementById("cashHistList");
  const addr = fundAddr();
  if (!box) return;
  box.hidden = false;
  if (!addr) { box.innerHTML = `<p class="muted small">Сначала подключите кошелёк.</p>`; return; }
  box.innerHTML = `<p class="muted small">Загружаем операции…</p>`;
  try {
    const r = await fetch("https://api.hyperliquid.xyz/info", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type: "userNonFundingLedgerUpdates", user: addr }),
    });
    const rows = await r.json();
    const list = (Array.isArray(rows) ? rows : []).filter(x => x?.delta?.type === "deposit" || x?.delta?.type === "withdraw");
    list.sort((a, b) => b.time - a.time);
    if (!list.length) { box.innerHTML = `<p class="muted small">Пополнений и выводов пока не было.</p>`; return; }
    const saved = wdLoad();
    box.innerHTML = list.slice(0, 40).map(x => {
      const d = x.delta;
      const out = d.type === "withdraw";
      const sum = Number(d.usdc);
      const fee = Number(d.fee || 0);
      const pooled = out && saved?.pool && Math.abs(Math.abs(sum) - Number(saved.amount)) < 0.05;
      const net = out ? (pooled ? Number(saved.net) : Math.max(0, sum - (fee || 1))) : sum;
      const where = (out && saved?.addr) ? saved.addr : addr;
      const when = new Date(x.time).toLocaleString("ru-RU", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
      const bridged = out && saved?.bridge && Math.abs(Math.abs(sum) - Number(saved.amount)) < 0.05;
      const route = out
        ? (pooled
          ? `Откуда Totum · куда ${fundShort(saved.addr)} · ${saved.netName || ""} · ${saved.token || ""}`
          : bridged
          ? `Откуда Totum · куда ${fundShort(saved.addr)} · ${saved.netName || "мост"} · USDC`
          : `Откуда Totum · куда ${fundShort(where)} · Arbitrum One · USDC`)
        : `Откуда ${fundShort(where)} · куда Totum · USDC`;
      const extra = out ? ` · на кошелёк ${money(net)}` : "";
      return `<div class="cash-row"><b>${out ? "Вывод" : "Пополнение"}</b><small>${esc(when)} · ${esc(route)}${esc(extra)}</small><em class="${out ? "neg" : "pos"}">${out ? "−" : "+"}${esc(money(sum))} USDC</em></div>`;
    }).join("");
  } catch {
    box.innerHTML = `<p class="muted small">История сейчас не открылась. Нажмите ещё раз.</p>`;
  }
}

document.addEventListener("click", e => {
  if (e.target.closest("[data-cash-note], #cashNote")) cashOpen();
});
document.getElementById("cashClose")?.addEventListener("click", () => document.getElementById("cashDlg")?.close());
document.getElementById("cashHist")?.addEventListener("click", cashHistory);
window.totumCash = { paint: cashPaint, open: cashOpen };
window.totumFund = { open: fundShow, withdraw: wdOpen };

function resumeDeposit() {
  let raw = null;
  try { raw = JSON.parse(sessionStorage.getItem(RESUME_KEY) || ""); } catch { return; }
  if (!raw || Date.now() - Number(raw.at) > 3 * 60 * 1000) { clearResume(); return; }
  clearResume();
  setTimeout(async () => {
    if (fundBusy || fundDlg?.open) return;
    viewRestore(raw);
    if (!raw.id || !raw.token || !raw.chain) return;
    const leg = fundLegs().find((l) => l.id === raw.id) || {
      id: String(raw.id),
      chain: String(raw.chain),
      chainName: String(raw.chainName || raw.chain),
      token: String(raw.token),
      kind: String(raw.kind || "other"),
      note: String(raw.note || ""),
      icon: String(raw.icon || ""),
      tokenAddress: String(raw.tokenAddress || ""),
    };
    fundOpenLeg(leg);
    if (fundDlg && !fundDlg.open) {
      fundDlg.showModal();
      pinDlg(fundDlg);
    }
    const spec = wcSpec(leg);
    if (!spec || leg.kind === "evm" || fundLinked(leg)) return;
    try {
      const { adoptChain } = await import("./wc-pick.js?v=1797709600");
      const got = await adoptChain(spec);
      if (!got || fundLeg !== leg) return;
      const addr = wcAddr(leg, got.address);
      if (!addr) return;
      fundExtra[leg.chain] = addr;
      wcSessions[leg.chain] = got;
      fundDescribe();
    } catch { /* с того же экрана кошелёк подключат ещё раз */ }
  }, 400);
}
resumeDeposit();

function holdScroll(el) {
  if (!el) return;
  let on = false;
  let y = 0;
  const pin = () => { if (on && window.scrollY !== y) window.scrollTo(0, y); };
  const arm = () => {
    y = window.scrollY;
    if (on) return;
    on = true;
    window.addEventListener("scroll", pin, { passive: true });
  };
  const stop = () => {
    if (!on) return;
    on = false;
    window.removeEventListener("scroll", pin);
  };
  el.addEventListener("pointerdown", arm);
  el.addEventListener("touchstart", arm, { passive: true });
  for (const ev of ["pointerup", "pointercancel", "touchend", "touchcancel"]) el.addEventListener(ev, stop);
}
holdScroll(document.getElementById("pct"));
holdScroll(document.getElementById("lev"));

function seatTradeField(el) {
  if (!el || !matchMedia("(max-width:900px)").matches) return;
  const run = () => {
    if (document.activeElement !== el) return;
    const top = el.getBoundingClientRect().top;
    const target = Math.round(window.innerHeight * 0.32);
    const dy = top - target;
    if (Math.abs(dy) > 16) window.scrollBy({ top: dy, behavior: "smooth" });
  };
  setTimeout(run, 60);
  setTimeout(run, 340);
}
for (const id of ["size", "px"]) {
  document.getElementById(id)?.addEventListener("focus", (e) => seatTradeField(e.target));
}

function syncDlgLock() {
  document.documentElement.classList.toggle("dlg-lock", !!document.querySelector("dialog[open]"));
}
document.addEventListener("toggle", (e) => {
  if (e.target?.tagName === "DIALOG") syncDlgLock();
}, true);
new MutationObserver(syncDlgLock).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ["open"] });
document.addEventListener("touchmove", (e) => {
  const dlg = document.querySelector("dialog[open]");
  if (!dlg || dlg.contains(e.target)) return;
  e.preventDefault();
}, { passive: false });

function pinDlg(dlg) {
  if (!dlg || innerWidth > 900) return;
  if (!dlg.dataset.pinH) dlg.dataset.pinH = innerHeight + "px";
  dlg.style.height = dlg.dataset.pinH;
  dlg.style.maxHeight = dlg.dataset.pinH;
}

cashPaint();
const DEPKEY = "totum.dep";
const DEP_POOL_MS = 6 * 60 * 60 * 1000;
const DEP_HL_MS = 15 * 60 * 1000;

function fundSoundOn() {
  try {
    const s = JSON.parse(localStorage.getItem("totum.settings") || "{}");
    return s.sound !== false;
  } catch { return true; }
}

function depRead() {
  try {
    const raw = JSON.parse(localStorage.getItem("totum.dep") || "[]");
    const list = Array.isArray(raw) ? raw : raw && raw.phase ? [raw] : [];
    return list.filter((j) => j && j.started);
  } catch { return []; }
}

function depLast() {
  try {
    const j = JSON.parse(localStorage.getItem("totum.dep.last") || "null");
    return j && j.started ? j : null;
  } catch { return null; }
}

function depRemember(job) {
  try { localStorage.setItem("totum.dep.last", JSON.stringify(job)); } catch { /* плашка останется на прошлом состоянии */ }
}

function depLoad() {
  return depRead().filter((j) => j.phase === "wait" && !j.chimed);
}

function depSave(list) {
  try { localStorage.setItem(DEPKEY, JSON.stringify(list.slice(-4))); } catch { /* звук просто не дождётся */ }
}

function depId(job) {
  return job.mode === "pool" ? `pool:${job.depositAddress}` : `hl:${job.started}`;
}

function depPush(job) {
  const list = depLoad().filter((j) => depId(j) !== depId(job) && !(job.mode === "hl" && j.mode === "hl"));
  list.push(job);
  depSave(list.slice(-4));
  depWatch();
}

function depArmPool(j) {
  const addr = String(j?.depositAddress || "").trim();
  const track = String(j?.trackAddress || addr).trim();
  if (addr.length < 8 || addr.length > 220 || /[\s<>"'\\]/.test(addr)) return;
  const leg = fundLeg;
  const chain = j.chain || leg?.chain || "";
  depPush({
    mode: "pool",
    side: "in",
    depositAddress: addr,
    trackAddress: track,
    chain,
    token: j.token || leg?.token || "",
    netName: j.chainName || leg?.chainName || "",
    amount: j.amountHuman || "",
    net: j.netUsdc || "",
    timeSec: Number(j.timeSec) || (chain === "ton" ? 360 : 120),
    started: Date.now(),
    phase: "wait",
    status: "PENDING_DEPOSIT",
    step: "Ждём перевод в сети. Пул ещё не увидел отправку.",
    chimed: false,
    nudged: 0,
  });
  cashPaint();
  cashWatch();
}

function depArmHl(before, entered) {
  const need = Math.max(1, Number(entered) * 0.6);
  if (!(need > 0) || !Number.isFinite(before)) return;
  depPush({
    mode: "hl",
    side: "in",
    before,
    need,
    token: "USDC",
    netName: "Arbitrum",
    amount: String(entered || ""),
    net: String(entered || ""),
    timeSec: 60,
    started: Date.now(),
    phase: "wait",
    status: "PROCESSING",
    step: "USDC уже в кошельке. Зачисляем на торговый счёт.",
    chimed: false,
  });
  cashPaint();
  cashWatch();
}

const depSeen = new Set();
async function hlDepositLanded(since) {
  const user = fundAddr();
  if (!user || !since) return false;
  try {
    const r = await fetch("https://api.hyperliquid.xyz/info", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type: "userNonFundingLedgerUpdates", user, startTime: Math.max(0, Number(since) - 3000) }),
    });
    const rows = await r.json();
    if (!Array.isArray(rows)) return false;
    return rows.some((x) => {
      const d = x && x.delta;
      return !!(d && d.type === "deposit" && Number(d.usdc) > 0 && x.time >= Number(since) - 1500);
    });
  } catch { return false; }
}
function depFinish(job, fresh) {
  depRemember({ ...job, phase: "ok", doneAt: Date.now(), status: "SUCCESS", step: "USDC на торговом счёте.", chimed: true });
  if (fresh) depArrived();
}

function depArrived() {
  try { window.totumWallet?.refresh?.(); } catch { /* баланс обновится сам */ }
  if (fundSoundOn()) window.totumOk ? window.totumOk() : fundChime();
  const open = document.getElementById("fundWalletDlg")?.open || document.getElementById("fundDialog")?.open;
  if (open) say("Успешно");
}

let depTimer = 0;
let depBusy = false;
async function depTick() {
  if (depBusy) return;
  const list = depLoad();
  if (!list.length) {
    if (depTimer) { clearInterval(depTimer); depTimer = 0; }
    return;
  }
  depBusy = true;
  const seen = new Set(list.map(depId));
  const keep = [];
  try {
    const now = Date.now();
    for (const job of list) {
      const cap = job.mode === "hl" ? DEP_HL_MS : DEP_POOL_MS;
      if (now - Number(job.started || 0) > cap) continue;
      if (job.mode === "pool") {
        const look = job.trackAddress || job.depositAddress;
        const age = now - Number(job.started || 0);
        const nudge = job.side === "in" && ((job.nudged || 0) < 1 && age > 20000 || (job.nudged || 0) < 2 && age > 150000);
        let st;
        try { st = await evmPost({ action: "wd-status", depositAddress: look, chain: job.chain, reindex: nudge }); }
        catch { keep.push(job); continue; }
        if (nudge) job.nudged = (job.nudged || 0) + 1;
        const status = st.incomplete ? "INCOMPLETE_DEPOSIT" : (st.status || "PENDING_DEPOSIT");
        const step = status === "KNOWN_DEPOSIT_TX" ? "Сеть увидела перевод. Пул забирает его."
          : status === "PROCESSING" ? "Пул зачисляет USDC на торговый счёт."
          : status === "INCOMPLETE_DEPOSIT" ? "Пул получил не всю сумму и ещё ждёт."
          : "Ждём перевод в сети. Пул ещё не увидел отправку.";
        if (st.done) {
          const fresh = depSeen.has(depId(job));
          depSeen.add(depId(job));
          depFinish(job, fresh);
          if (fundQuoted?.depositAddress === job.depositAddress) fundPaintWait("SUCCESS");
          continue;
        }
        if (st.failed) {
          depRemember({ ...job, phase: "fail", doneAt: Date.now(), status: "FAILED", step: "Пул не довёл пополнение. Монеты вернутся на адрес возврата.", chimed: true });
          if (fundQuoted?.depositAddress === job.depositAddress) {
            fundPaintWait("FAILED");
            say("Пул не довёл перевод. Монеты вернутся на адрес возврата. Totum комиссию не брал.", true);
          }
          continue;
        }
        if (fundQuoted?.depositAddress === job.depositAddress) fundPaintWait(status);
        depSeen.add(depId(job));
        keep.push({ ...job, status, step });
      } else {
        try {
          const landed = await hlDepositLanded(job.started);
          const id = depId(job);
          if (!landed) {
            depSeen.add(id);
            keep.push(job);
            continue;
          }
          depFinish(job, depSeen.has(id));
          depSeen.add(id);
          continue;
        } catch { keep.push(job); }
      }
    }
    const fresh = depLoad().filter((j) => !seen.has(depId(j)));
    depSave(keep.concat(fresh).slice(-4));
  } finally {
    depBusy = false;
    cashPaint();
    if (!depLoad().length && depTimer) { clearInterval(depTimer); depTimer = 0; }
  }
}

function depWatch() {
  if (depTimer || !depLoad().length) return;
  depTick();
  depTimer = setInterval(depTick, 8000);
}

function resumeArbWithdraw(addr) {
  fetch("https://api.hyperliquid.xyz/info", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ type: "userNonFundingLedgerUpdates", user: addr }),
  }).then(r => r.json()).then(rows => {
    if (wdLoad()?.phase === "wait") return;
    const last = (Array.isArray(rows) ? rows : []).filter(x => x?.delta?.type === "withdraw").sort((a, b) => b.time - a.time)[0];
    if (!last || Date.now() - last.time > WD_MS || Date.now() - last.time < 0) return;
    const sum = Math.abs(Number(last.delta.usdc));
    wdSave({
      addr,
      amount: money(sum),
      net: money(Math.max(0, sum - Number(last.delta.fee || 1))),
      started: last.time,
      before: null,
      phase: "wait",
      chimed: false,
      hash: last.hash,
    });
    cashWatch();
    cashPaint();
  }).catch(() => {});
}
if (wdLoad()?.phase === "wait" || depLoad().length) cashWatch();
else if (wdLoad()?.phase !== "ok") {
  const addr = fundAddr();
  if (addr) {
    evmPost({ action: "step", user: addr }).then((st) => {
      if (wdLoad()?.phase === "wait") return;
      if (st && !st.idle) {
        wdSave({
          addr,
          amount: "",
          net: st.got || "",
          started: Date.now() - 60000,
          before: null,
          phase: st.done ? "ok" : "wait",
          chimed: !!st.done,
          bridge: true,
          chain: "",
          netName: "",
          needsArm: false,
          step: st.step || "",
        });
        if (!st.done) cashWatch();
        cashPaint();
        return;
      }
      resumeArbWithdraw(addr);
    }).catch(() => resumeArbWithdraw(addr));
  }
}
depWatch();
