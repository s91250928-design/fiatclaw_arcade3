const PROJECT = () => window.TERM_CONFIG?.walletConnectProjectId || "";

let clientP = null;

function origin() {
  return location.origin.startsWith("http") ? location.origin : "https://totum.trade";
}

async function client() {
  const projectId = PROJECT();
  if (!projectId) throw new Error("WalletConnect не настроен.");
  if (!clientP) {
    clientP = import("./vendor/wc-connect.js?v=1797709000").then((m) => {
      const SignClient = m.SignClient || m.default;
      return SignClient.init({
        projectId,
        metadata: {
          name: "Totum",
          description: "Пополнение Totum",
          url: origin(),
          icons: [`${origin()}/favicon.ico`],
        },
      });
    }).catch((e) => {
      clientP = null;
      throw new Error(e?.message || "Список кошельков не открылся.");
    });
  }
  return clientP;
}

export function warmup() {
  client().catch(() => {});
}

function accountOf(session, ns, chain) {
  const accounts = session?.namespaces?.[ns]?.accounts || [];
  const hit = accounts.find((a) => String(a).startsWith(`${chain}:`)) || "";
  const parts = String(hit).split(":");
  return parts.length >= 3 ? parts.slice(2).join(":") : "";
}

function pinRank(name) {
  const n = String(name || "").toLowerCase();
  if (n.startsWith("trust")) return 0;
  if (n.startsWith("okx")) return 1;
  if (n.startsWith("bitget")) return 2;
  if (n.startsWith("safepal")) return 3;
  if (n.startsWith("binance")) return 4;
  return 9;
}

function walletLink(universal, uri) {
  const base = String(universal || "").trim();
  if (!base.startsWith("https://") || base.startsWith("https://t.me")) return "";
  if (base.includes("?")) {
    if (/[?&]uri=/.test(base)) return "";
    return `${base}${base.endsWith("?") || base.endsWith("&") ? "" : "&"}uri=${encodeURIComponent(uri)}`;
  }
  const root = base.endsWith("/") ? base : `${base}/`;
  return `${root}wc?uri=${encodeURIComponent(uri)}`;
}

function imageUrl(imageId, projectId) {
  if (!/^[A-Za-z0-9-]{8,80}$/.test(imageId || "")) return "";
  return `https://explorer-api.walletconnect.com/w3m/v1/getWalletImage/${imageId}?projectId=${encodeURIComponent(projectId)}&sdkType=wcm&sdkVersion=js-2.7.0`;
}

async function loadWallets() {
  const projectId = PROJECT();
  const url = `https://explorer-api.walletconnect.com/v3/wallets?projectId=${encodeURIComponent(projectId)}&entries=24&page=1`;
  const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(String(r.status));
  const j = await r.json();
  const rows = Object.values(j.listings || {});
  rows.sort((a, b) => pinRank(a?.name) - pinRank(b?.name) || String(a?.name || "").localeCompare(String(b?.name || "")));
  return rows;
}

function openOut(url) {
  if (!url.startsWith("https://")) return;
  const tg = window.Telegram?.WebApp;
  if (typeof tg?.openLink === "function") {
    tg.openLink(url, { try_instant_view: false });
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

function paintList(uri, wallets) {
  const box = document.getElementById("fundWallets");
  if (!box) throw new Error("Список кошельков не открылся.");
  box.replaceChildren();
  box.hidden = false;
  const note = document.createElement("p");
  note.className = "muted small";
  note.textContent = "Выберите кошелёк. Откроется его приложение: подтвердите одно подключение, не безлимитное разрешение.";
  box.appendChild(note);
  const projectId = PROJECT();
  let shown = 0;
  for (const w of wallets) {
    const href = walletLink(w?.mobile?.universal, uri);
    if (!href || shown >= 12) continue;
    shown += 1;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn ghost";
    const img = document.createElement("img");
    img.alt = "";
    img.referrerPolicy = "no-referrer";
    const src = imageUrl(w.image_id, projectId);
    if (src) {
      img.src = src;
      img.addEventListener("error", () => img.remove());
      b.appendChild(img);
    }
    const name = document.createElement("span");
    name.textContent = String(w.name || "Кошелёк").slice(0, 42);
    b.appendChild(name);
    b.addEventListener("click", () => openOut(href));
    box.appendChild(b);
  }
  if (!shown) {
    const empty = document.createElement("p");
    empty.className = "muted small";
    empty.textContent = "Список с сервера не пришёл. Скопируйте ссылку и вставьте её в кошельке в WalletConnect.";
    box.appendChild(empty);
  }
  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "btn ghost";
  copy.textContent = "Скопировать ссылку";
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(uri);
      copy.textContent = "Ссылка скопирована";
    } catch {
      copy.textContent = "Не удалось скопировать";
    }
  });
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.className = "btn ghost";
  cancel.textContent = "Отмена";
  box.append(copy, cancel);
  const go = document.getElementById("fundGo");
  if (go) go.textContent = "Ждём кошелёк";
  box.scrollIntoView({ block: "nearest" });
  return new Promise((_, reject) => {
    cancel.addEventListener("click", () => reject(new Error("Подпись отменена. Деньги не уходили.")), { once: true });
  });
}

function hideList() {
  const box = document.getElementById("fundWallets");
  if (!box) return;
  box.hidden = true;
  box.replaceChildren();
}

export async function connectChain(spec) {
  const Sign = await client();
  for (const s of Sign.session.getAll()) {
    if (!s.namespaces?.[spec.ns]) continue;
    try { await Sign.disconnect({ topic: s.topic, reason: { code: 6000, message: "switch" } }); } catch { /* старая сессия не мешает новой */ }
  }
  const { uri, approval } = await Sign.connect({
    requiredNamespaces: {},
    optionalNamespaces: {
      [spec.ns]: {
        methods: spec.methods,
        chains: spec.chains,
        events: spec.events || [],
      },
    },
  });
  if (!uri || !uri.startsWith("wc:")) throw new Error("Список кошельков не открылся. Нажмите ещё раз.");
  let wallets = [];
  try { wallets = await loadWallets(); } catch { wallets = []; }
  let session;
  try {
    session = await Promise.race([approval(), paintList(uri, wallets)]);
  } finally {
    hideList();
  }
  const address = accountOf(session, spec.ns, spec.chains[0]);
  const methods = session?.namespaces?.[spec.ns]?.methods || [];
  if (!address) {
    try { await Sign.disconnect({ topic: session.topic, reason: { code: 6000, message: "no account" } }); } catch { /* нет счёта этой сети */ }
    throw new Error("Этот кошелёк не отдал счёт этой сети. В списке выберите другой.");
  }
  return {
    address,
    methods,
    request: (method, params) => Sign.request({
      topic: session.topic,
      chainId: spec.chains[0],
      request: { method, params },
    }),
  };
}
