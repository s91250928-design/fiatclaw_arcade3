const PROJECT = () => window.TERM_CONFIG?.walletConnectProjectId || "";

let clientP = null;
let modal = null;

function origin() {
  return location.origin.startsWith("http") ? location.origin : "https://totum.trade";
}

async function client() {
  const projectId = PROJECT();
  if (!projectId) throw new Error("WalletConnect не настроен.");
  if (!clientP) {
    clientP = import("./vendor/wc-connect.js?v=1797708000").then((m) => {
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

function placeModal() {
  const host = document.querySelector("wcm-modal");
  const dlg = document.querySelector("dialog[open]");
  if (!host || !dlg) return false;
  if (host.parentElement !== dlg) dlg.appendChild(host);
  return true;
}

async function seatModal() {
  for (let i = 0; i < 40; i++) {
    if (placeModal()) return true;
    await new Promise((r) => setTimeout(r, 100));
  }
  return false;
}

function accountOf(session, ns, chain) {
  const accounts = session?.namespaces?.[ns]?.accounts || [];
  const hit = accounts.find((a) => String(a).startsWith(`${chain}:`)) || "";
  const parts = String(hit).split(":");
  return parts.length >= 3 ? parts.slice(2).join(":") : "";
}

export async function connectChain(spec) {
  const Sign = await client();
  const { WalletConnectModal } = await import("./vendor/wc-connect.js?v=1797708000");
  if (!modal) {
    modal = new WalletConnectModal({
      projectId: PROJECT(),
      themeMode: document.documentElement.dataset.theme === "light" ? "light" : "dark",
      themeVariables: { "--wcm-z-index": "1000" },
    });
  }
  const seating = seatModal();
  for (const s of Sign.session.getAll()) {
    if (!s.namespaces?.[spec.ns]) continue;
    try { await Sign.disconnect({ topic: s.topic, reason: { code: 6000, message: "switch" } }); } catch { /* старая сессия не мешает новой */ }
  }
  const { uri, approval } = await Sign.connect({
    optionalNamespaces: {
      [spec.ns]: {
        methods: spec.methods,
        chains: spec.chains,
        events: spec.events || [],
      },
    },
  });
  if (!uri) throw new Error("Список кошельков не открылся. Нажмите ещё раз.");
  const opening = modal.openModal({ uri });
  await seating;
  placeModal();
  let sawOpen = false;
  let rejectClosed = null;
  const closed = new Promise((_, reject) => { rejectClosed = reject; });
  const unsub = modal.subscribeModal((state) => {
    if (state?.open) {
      sawOpen = true;
      placeModal();
      return;
    }
    if (sawOpen && rejectClosed) rejectClosed(new Error("Список закрыт. Нажмите ещё раз или выберите «С биржи»."));
  });
  const late = new Promise((_, reject) => {
    setTimeout(() => {
      if (!sawOpen) reject(new Error("Список кошельков не открылся. Нажмите ещё раз или выберите «С биржи»."));
    }, 12000);
  });
  let session;
  try {
    session = await Promise.race([approval(), opening.then(() => new Promise(() => {})), closed, late]);
  } finally {
    try { unsub(); } catch { /* подписка уже снята */ }
    try { modal.closeModal(); } catch { /* модалка уже закрыта */ }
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