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
    clientP = import("https://esm.sh/@walletconnect/sign-client@2.21.1").then((m) => {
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

function accountOf(session, ns, chain) {
  const accounts = session?.namespaces?.[ns]?.accounts || [];
  const hit = accounts.find((a) => String(a).startsWith(`${chain}:`)) || "";
  const parts = String(hit).split(":");
  return parts.length >= 3 ? parts.slice(2).join(":") : "";
}

export async function connectChain(spec) {
  const Sign = await client();
  const { WalletConnectModal } = await import("https://esm.sh/@walletconnect/modal@2.7.0");
  if (!modal) {
    modal = new WalletConnectModal({
      projectId: PROJECT(),
      themeMode: document.documentElement.dataset.theme === "light" ? "light" : "dark",
    });
  }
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
  if (uri) modal.openModal({ uri });
  let session;
  try { session = await approval(); }
  finally { try { modal.closeModal(); } catch { /* модалка уже закрыта */ } }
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
