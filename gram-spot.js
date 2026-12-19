const HL = "https://app.hyperliquid.xyz/coins/";
const USDT = "EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs";
const GRAM = "EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c";
const USDC = {
  symbol: "USDC",
  name: "USDC",
  address: USDT,
  decimals: 6,
  image: `${HL}USDC.svg`,
  account: true,
};
const GRAM_ASSET = {
  symbol: "GRAM",
  name: "GRAM",
  address: GRAM,
  decimals: 9,
  image: `${HL}GRAM.svg`,
  native: true,
  account: false,
};

const dlg = document.getElementById("gramDialog");
let pay = USDC;
let recv = GRAM_ASSET;
let quoteTimer = 0;
let tf = 1;
let source = "spot";
let gramBal = 0;
let desk = null;

function say(text, bad) {
  const n = document.getElementById("gramErr");
  if (!n) return;
  n.hidden = !text;
  n.textContent = text || "";
  n.className = bad ? "neg small" : "muted small";
}

function fmt(n, dp) {
  const x = Number(n);
  if (!Number.isFinite(x)) return "—";
  const d = dp ?? (x >= 1000 ? 2 : x >= 1 ? 4 : x >= 0.01 ? 4 : 6);
  return x.toLocaleString("ru-RU", { maximumFractionDigits: d });
}

function accountBook() {
  try {
    const info = window.totumWallet?.out?.();
    if (!info) return null;
    const perp = Number(info.perp);
    const spot = Number(info.spot);
    return {
      perp: Number.isFinite(perp) ? perp : 0,
      spot: Number.isFinite(spot) ? spot : 0,
    };
  } catch {
    return null;
  }
}

function available() {
  if (!pay.account) {
    const row = held.find((r) => r.address === pay.address || (pay.symbol === "GRAM" && r.symbol === "GRAM"));
    if (row) return Number(row.amount) || 0;
    return pay.symbol === "GRAM" ? gramBal : 0;
  }
  const book = accountBook();
  if (!book) return null;
  return source === "spot" ? book.spot : book.perp;
}

function maxAmount() {
  return available();
}

async function loadDesk() {
  const user = window.totumWallet?.addr?.() || "";
  try {
    desk = await api({ action: "gram-desk", user });
    gramBal = Number(desk.yours) || 0;
  } catch {
    desk = null;
  }
  if (dlg?.open) paintIcons();
}

function usdStr(n) {
  return (Math.floor(Number(n) * 1e6) / 1e6).toFixed(6).replace(/\.?0+$/, "");
}

async function swap() {
  if (!pay.account) return sellSwap();
  const raw = Number(amount());
  const have = available();
  const addr = window.totumWallet?.addr?.();
  if (!addr) {
    say("Сначала подключите кошелёк, которым торгуете", true);
    document.getElementById("btnConnect")?.click();
    return;
  }
  if (!(have > 0) || !(raw > 0) || raw > have + 1e-8) { say("Нет денег", true); return; }
  if (raw < 8) { say("Минимум 8 USDC", true); return; }
  const amt = usdStr(raw);
  let j = await api({ action: "pool-step", user: addr, amount: amt, look: true });
  if (j.idle) {
    const ex = window.totumWallet.ex?.();
    if (!ex?.withdraw3 || !j.desk) { say("Подключите кошелёк ещё раз", true); return; }
    say("Подтвердите в кошельке транзакцию");
    if (source === "spot") {
      const agent = window.totumWallet?.agent?.();
      const dest = window.totumWallet.addr();
      if (agent?.agentSendAsset && dest) {
        await agent.agentSendAsset({
          destination: dest,
          sourceDex: "spot",
          destinationDex: "",
          token: "USDC:0x6d1e7cde53ba9467b783cb7c530ce054",
          amount: amt,
          fromSubAccount: "",
        });
      } else {
        say("Подтвердите перевод на фьючерсы в кошельке");
        try { await ex.usdClassTransfer({ amount: amt, toPerp: true }); }
        catch (err) {
          if (/insufficient|balance/i.test(String(err?.message || ""))) throw err;
        }
      }
    }
    await ex.withdraw3({ destination: j.desk, amount: amt });
    await api({ action: "pool-arm", user: addr, amount: amt, token: recv.address });
  }
  for (let i = 0; i < 60; i++) {
    try {
      j = await api({ action: "pool-step", user: addr, amount: amt, token: recv.address });
    } catch (err) {
      say(err.message || "Обмен идёт");
      await new Promise((r) => setTimeout(r, 5000));
      continue;
    }
    if (j.done) {
      say(j.step || `Готово: ${j.got} ${recv.symbol} в активах`);
      const input = document.getElementById("gramAmt");
      if (input) input.value = "";
      schedule();
      loadHoldings();
      window.totumWallet?.refresh?.().catch(() => {});
      return;
    }
    say(progress(j));
    await new Promise((r) => setTimeout(r, 5000));
  }
  say("Обмен ещё идёт. Откройте его снова: повторно деньги не спишутся.", true);
}

async function sellSwap() {
  const have0 = available();
  let raw = amount();
  if (!(have0 > 0)) { say("На споте нет GRAM", true); return; }
  const n = Number(raw);
  if (!(n > 0)) { say("Введите сумму GRAM", true); return; }
  if (n > have0 + 1e-8) {
    if (n - have0 < 0.0002) raw = String(Math.floor(have0 * 1e9) / 1e9);
    else { say(`На споте ${fmt(have0, 4)} GRAM. Введено больше, чем есть.`, true); return; }
  }
  const addr = window.totumWallet?.addr?.();
  if (!addr) {
    say("Сначала подключите счёт Totum", true);
    document.getElementById("btnConnect")?.click();
    return;
  }
  let j = await api({ action: "sell-arm", user: addr, amount: raw, token: pay.address || "" });
  for (let i = 0; i < 80; i++) {
    if (j.done) {
      say(j.step || `Готово: ${j.got} USDC на фьючерсах`);
      const input = document.getElementById("gramAmt");
      if (input) input.value = "";
      schedule();
      loadHoldings();
      window.totumWallet?.refresh?.().catch(() => {});
      return;
    }
    say(progress(j));
    await new Promise((r) => setTimeout(r, 5000));
    j = await api({ action: "sell-step", user: addr });
  }
  say("Обмен ещё идёт. Откройте снова: повторно GRAM не спишутся.", true);
}

function progress(j) {
  let text = j.step || "Обмен идёт";
  const min = j.since ? Math.floor((Date.now() - Number(j.since)) / 60000) : 0;
  if (min >= 1) text += `. Уже ${min} мин`;
  return text;
}

async function api(body) {
  const r = await fetch("/api/ton-manifest", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ kind: "ton-swap", ...body }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.ok) throw new Error(j.error || "Не посчиталось");
  return j;
}

function paintIcons() {
  for (const [img, sym, asset] of [
    [document.getElementById("tsPayIc"), document.getElementById("tsPaySym"), pay],
    [document.getElementById("tsRecvIc"), document.getElementById("tsRecvSym"), recv],
  ]) {
    if (sym) sym.textContent = asset.symbol;
    if (img) img.src = asset.image;
  }
  const pair = document.getElementById("tsPair");
  if (pair) pair.textContent = recv.symbol;
  const have = available();
  const book = accountBook();
  const sub = document.getElementById("tsPayUsd");
  const max = document.getElementById("tsMax");
  const src = document.getElementById("tsSource");
  if (src) src.hidden = !pay.account;
  const spotB = document.getElementById("tsSpotBal");
  const perpB = document.getElementById("tsPerpBal");
  if (spotB) spotB.textContent = book ? `${fmt(book.spot, 2)} USDC` : "—";
  if (perpB) perpB.textContent = book ? `${fmt(book.perp, 2)} USDC` : "—";
  src?.querySelectorAll("[data-src]").forEach((b) => b.classList.toggle("on", b.dataset.src === source));
  if (sub && !sub.dataset.usd) {
    if (!pay.account) sub.textContent = have > 0 ? `На споте ${fmt(have, 4)} GRAM` : "Нет денег";
    else if (have == null) sub.textContent = "На счёте";
    else if (!(have > 0)) sub.textContent = "Нет денег";
    else sub.textContent = source === "spot" ? `На споте ${fmt(have, 2)} USDC` : `На фьючерсах ${fmt(have, 2)} USDC`;
  }
  if (max) max.hidden = !(have > 0);
  const where = document.getElementById("tsRecvUsd");
  if (where && !where.dataset.usd) where.textContent = pay.account ? "В активы" : "На фьючерсы";
}

function paintGramPrice(price) {
  if (!price) return;
  document.querySelectorAll("[data-ton-px]").forEach((n) => { n.textContent = `$${fmt(price, 4)}`; });
}

function drawChart(points) {
  const svg = document.getElementById("tsChart");
  const px = document.getElementById("tsPx");
  const ch = document.getElementById("tsCh");
  if (!svg) return;
  if (!points || points.length < 2) {
    svg.innerHTML = "";
    const scrub = document.getElementById("tsScrub");
    if (scrub) scrub.removeAttribute("data-pts");
    if (px) px.textContent = "—";
    if (ch) ch.textContent = "";
    return;
  }
  const first = points[0];
  const last = points[points.length - 1];
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || Math.abs(max) * 0.02 || 1;
  const w = 320;
  const h = 84;
  const pad = 4;
  const coords = points.map((y, i) => {
    const x = (i / (points.length - 1)) * w;
    const yy = pad + (1 - (y - min) / span) * (h - pad * 2);
    return [x, yy];
  });
  const up = last >= first;
  const color = up ? "#22c55e" : "#f43f5e";
  const line = coords.map((c, i) => `${i ? "L" : "M"}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join("");
  svg.innerHTML = `<defs><linearGradient id="tsFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity="0.35"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs><path d="${line}L${w},${h}L0,${h}Z" fill="url(#tsFill)"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
  const scrub = document.getElementById("tsScrub");
  if (scrub) {
    const pts = coords.map((c, i) => ({ x: +c[0].toFixed(1), y: +c[1].toFixed(1), b: `$${fmt(points[i], 4)}` }));
    scrub.setAttribute("data-pts", encodeURIComponent(JSON.stringify(pts)));
    scrub.setAttribute("data-h", String(h));
  }
  if (px) px.textContent = `$${fmt(last, 4)}`;
  if (ch && first) {
    const p = (last / first - 1) * 100;
    ch.textContent = `${p >= 0 ? "+" : ""}${p.toFixed(2).replace(".", ",")}%`;
    ch.className = p >= 0 ? "pos" : "neg";
  }
  paintGramPrice(last);
}

function chartOf() {
  return (!pay.account ? pay.address : recv.address) || GRAM;
}

async function loadChart() {
  try {
    const j = await api({ action: "chart", address: chartOf(), days: tf });
    drawChart(j.points || []);
  } catch {
    drawChart([]);
  }
}

function amount() {
  return String(document.getElementById("gramAmt")?.value || "").trim().replace(",", ".");
}

async function refresh() {
  const box = document.getElementById("gramQuote");
  const out = document.getElementById("tsRecv");
  const payUsd = document.getElementById("tsPayUsd");
  const recvUsd = document.getElementById("tsRecvUsd");
  const raw = amount();
  if (!raw || Number(raw) <= 0) {
    if (out) out.textContent = "—";
    if (box) box.replaceChildren();
    return;
  }
  if (!pay.account) {
    const known = catalog.find((a) => a.address === pay.address);
    if (known?.price && Number(raw) > 0) {
      const guess = Number(raw) * Number(known.price);
      if (out) out.textContent = fmt(guess, 4);
      if (box) box.textContent = `1 ${pay.symbol} ≈ ${fmt(known.price)} USDC`;
    }
    try {
      const j = await api({ action: "sell-quote", amount: raw, token: pay.address || "" });
      if (out) out.textContent = j.receive;
      if (payUsd) {
        payUsd.dataset.usd = "1";
        const have = available();
        payUsd.textContent = `≈ $${j.payUsd || "—"} · в активах ${fmt(have, 4)}`;
      }
      if (recvUsd) {
        recvUsd.dataset.usd = "1";
        recvUsd.textContent = `≈ $${j.recvUsd || "—"} · на фьючерсы`;
      }
      if (box) {
        box.replaceChildren();
        for (const text of [
          `1 ${j.paySymbol || pay.symbol} ≈ ${fmt(j.rate)} USDC`,
          `минимум ${j.minReceive} USDC`,
          "без второго подтверждения",
        ]) {
          const s = document.createElement("span");
          s.textContent = text;
          box.appendChild(s);
        }
      }
    } catch (err) {
      if (out && !known?.price) out.textContent = "—";
      if (box) box.textContent = err.message || "Курс не пришёл";
    }
    return;
  }
  try {
    const j = await api({ action: "pool-quote", amount: raw, token: recv.address });
    if (out) out.textContent = j.receive;
    if (payUsd) {
      payUsd.dataset.usd = "1";
      const have = available();
      const where = !pay.account
        ? " · нет денег"
        : have == null ? "" : ` · ${source === "spot" ? "на споте" : "на фьючерсах"} ${fmt(have, 2)}`;
      payUsd.textContent = `≈ $${j.payUsd || "—"}${where}`;
    }
    if (recvUsd) {
      recvUsd.dataset.usd = "1";
      recvUsd.textContent = `≈ $${j.recvUsd || "—"} · в активах`;
    }
    if (box) {
      box.replaceChildren();
      for (const text of [
        `1 ${pay.symbol} ≈ ${fmt(j.rate)} ${recv.symbol}`,
        `минимум ${j.minReceive} ${recv.symbol}`,
        `влияние ${j.impact}`,
      ]) {
        const s = document.createElement("span");
        s.textContent = text;
        box.appendChild(s);
      }
    }
  } catch (err) {
    if (out) out.textContent = "—";
    if (box) box.textContent = err.message || "Курс не пришёл";
  }
}

function schedule() {
  const sub = document.getElementById("tsPayUsd");
  const recvUsd = document.getElementById("tsRecvUsd");
  if (sub) delete sub.dataset.usd;
  if (recvUsd) delete recvUsd.dataset.usd;
  paintIcons();
  clearTimeout(quoteTimer);
  quoteTimer = setTimeout(refresh, 320);
}

function flip() {
  const next = pay;
  pay = recv;
  recv = next;
  const input = document.getElementById("gramAmt");
  if (input && !(available() > 0)) input.value = "";
  say("");
  loadChart();
  schedule();
}

function openGram() {
  if (!dlg) return;
  say("");
  dlg.showModal();
  paintIcons();
  loadChart();
  refresh();
  loadDesk();
  loadHoldings();
  window.totumWallet?.refresh?.().then(() => { if (dlg.open) paintIcons(); }).catch(() => {});
}

document.addEventListener("click", (e) => {
  const n = e.target.closest("[data-gram-open]");
  if (!n) return;
  e.preventDefault();
  openGram();
}, true);
document.getElementById("gramClose")?.addEventListener("click", () => dlg?.close());
document.getElementById("tsFlip")?.addEventListener("click", flip);
document.getElementById("tsTf")?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-tf]");
  if (!b) return;
  tf = Number(b.dataset.tf) === 7 ? 7 : 1;
  document.querySelectorAll("#tsTf button").forEach((n) => n.classList.toggle("on", n === b));
  loadChart();
});
document.getElementById("gramAmt")?.addEventListener("input", schedule);
document.getElementById("tsMax")?.addEventListener("click", () => {
  const have = maxAmount();
  const input = document.getElementById("gramAmt");
  if (!input || !(have > 0)) return;
  input.value = pay.account
    ? String(Math.floor(have * 100) / 100)
    : String(Math.floor(have * 1e4) / 1e4);
  schedule();
});
document.getElementById("tsSource")?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-src]");
  if (!b || b.dataset.src === source) return;
  source = b.dataset.src === "perp" ? "perp" : "spot";
  say("");
  schedule();
});
document.getElementById("gramGo")?.addEventListener("click", async () => {
  const btn = document.getElementById("gramGo");
  if (btn) btn.disabled = true;
  try {
    await swap();
  } catch (err) {
    say(err.message || "Обмен не прошёл", true);
  } finally {
    if (btn) btn.disabled = false;
  }
});

function esc(s) {
  const amp = String.fromCharCode(38) + "amp;";
  const lt = String.fromCharCode(38) + "lt;";
  const gt = String.fromCharCode(38) + "gt;";
  const quot = String.fromCharCode(38) + "quot;";
  return String(s ?? "").replace(/&/g, amp).replace(/</g, lt).replace(/>/g, gt).replace(/"/g, quot);
}

let held = [];
let painting = false;

function qty(n) {
  const x = Number(n);
  if (!Number.isFinite(x)) return "—";
  return x.toLocaleString("ru-RU", { maximumFractionDigits: x >= 100 ? 2 : 4 });
}

function tonIcon(row) {
  const own = String(row.image || "");
  const src = own.startsWith("https://asset.ston.fi/")
    ? own
    : (row.symbol === "GRAM" ? "https://asset.ston.fi/img/EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c/7e9ffa3a3fc433184f7f2dd80b2bb9bfb4371f9d505f33cae81a41b5e0a50107" : "");
  if (!src) return `<span class="coin-ic">${esc(String(row.symbol || "?").slice(0, 1))}</span>`;
  return `<span class="coin-ic"><img alt="" decoding="async" src="${esc(src)}"></span>`;
}
function money(n) {
  const x = Number(n);
  if (!Number.isFinite(x)) return "—";
  return `${x.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} $`;
}

function shownHold(row) {
  return Number(row.amount) >= 0.0001;
}

function spotCardOf(page) {
  return [...(page?.querySelectorAll(".card-block") || [])].find((n) => n.querySelector(".cb-head")?.textContent?.includes("Спот"));
}

function paintHoldings() {
  if (painting) return;
  painting = true;
  try {
    document.querySelectorAll("#spotBody [data-ton-hold]").forEach((n) => n.remove());
    const rows = held.filter(shownHold);
    const tonUsd = rows.reduce((sum, row) => sum + (Number(row.usd) || 0), 0);
    window.totumTonUsd = tonUsd;
    const body = document.getElementById("spotBody");
    if (body) {
      const total = [...body.rows].find((tr) => tr.dataset.hl != null || tr.textContent.includes("Итого"));
      for (const row of rows) {
        const tr = document.createElement("tr");
        tr.dataset.tonHold = "1";
        const img = tonIcon(row);
        const usd = Number(row.usd) > 0 ? money(row.usd) : "—";
        tr.innerHTML = `<td><div class="pp-name">${img}<b>${esc(row.symbol)}</b></div></td><td>${qty(row.amount)}</td><td>${qty(row.amount)}</td><td>—</td><td>${usd}</td><td>—</td><td>—</td><td class="muted">TON</td>`;
        if (total) body.insertBefore(tr, total);
        else body.appendChild(tr);
      }
      if (total?.dataset.hl != null) {
        const base = Number(total.dataset.hl) || 0;
        const cell = total.querySelector("b");
        if (cell) cell.textContent = money(base + tonUsd);
      }
    }
    const page = document.getElementById("pgAssets");
    const spotCard = spotCardOf(page);
    spotCard?.querySelectorAll("[data-ton-hold]").forEach((n) => n.remove());
    if (spotCard) {
      for (const row of rows) {
        const div = document.createElement("div");
        div.className = "as-row";
        div.dataset.tonHold = "1";
        const img = tonIcon(row);
        const usd = Number(row.usd) > 0 ? money(row.usd) : "";
        div.innerHTML = `${img}<div><b>${esc(row.symbol)}</b><small class="muted">${qty(row.amount)}</small></div><span>${usd}</span>`;
        spotCard.appendChild(div);
      }
    }
    const sum = page?.querySelector(".hc-sum");
    if (sum && !sum.closest("#pgAssets")) {
      const included = Number(sum.dataset.ton || 0);
      if (included !== tonUsd) {
        const cur = Number(String(sum.textContent).replace(/[^\d,.-]/g, "").replace(/\.(?=.*\.)/g, "").replace(",", ".")) || 0;
        sum.textContent = money(cur - included + tonUsd);
        sum.dataset.ton = String(tonUsd);
      }
    }
  } finally {
    queueMicrotask(() => { painting = false; });
  }
}

function remember(rows) {
  held = (rows || []).filter(shownHold);
  window.totumTonHold = held;
  window.totumTonUsd = held.reduce((sum, row) => sum + (Number(row.usd) || 0), 0);
  try { localStorage.setItem("totum-ton-hold", JSON.stringify(held)); } catch { /* останется в памяти */ }
}

async function loadHoldings() {
  const user = window.totumWallet?.addr?.();
  if (!user) return;
  try {
    const j = await api({ action: "holdings", user });
    remember(j.assets || []);
    window.dispatchEvent(new Event("totum-hold"));
  } catch { /* баланс уже показан из сохранённого */ }
}

function watchHoldings() {
  const spot = document.getElementById("spotBody");
  const page = document.getElementById("pgAssets");
  const kick = () => {
    if (painting || !held.length) return;
    const body = document.getElementById("spotBody");
    const page = document.getElementById("pgAssets");
    const spotMissing = body && !body.querySelector("[data-ton-hold]");
    const spotCard = spotCardOf(page);
    const pageMissing = !!(spotCard && !spotCard.querySelector("[data-ton-hold]"));
    if (spotMissing || pageMissing) paintHoldings();
  };
  if (spot) new MutationObserver(kick).observe(spot, { childList: true });
  if (page) new MutationObserver(kick).observe(page, { childList: true });
  setInterval(loadHoldings, 20000);
  loadHoldings();
}

let catalog = [];
function drawList(list) {
  const box = document.getElementById("tsList");
  if (!box) return;
  box.replaceChildren();
  for (const a of list) {
    if (a.symbol === "USDC") continue;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ts-opt";
    const img = String(a.image || "").startsWith("https://asset.ston.fi/") ? `<img src="${esc(a.image)}" alt="">` : "";
    b.innerHTML = `${img}<span><b>${esc(a.symbol)}</b><small>${esc(a.name || "")}</small></span><em>${a.price ? "$" + fmt(a.price, 4) : ""}</em>`;
    b.addEventListener("click", () => {
      recv = {
        symbol: a.symbol,
        name: a.name,
        address: a.address,
        decimals: a.decimals,
        image: a.image || "",
        native: !!a.native,
        account: false,
      };
      document.getElementById("tsMain").hidden = false;
      document.getElementById("tsPick").hidden = true;
      document.getElementById("tsBack").hidden = true;
      paintIcons();
      loadChart();
      schedule();
    });
    box.appendChild(b);
  }
}

document.getElementById("tsRecvBtn")?.addEventListener("click", async () => {
  document.getElementById("tsMain").hidden = true;
  document.getElementById("tsPick").hidden = false;
  document.getElementById("tsBack").hidden = false;
  try {
    if (!catalog.length) catalog = (await api({ action: "assets" })).assets || [];
    drawList(catalog);
  } catch (err) {
    const box = document.getElementById("tsList");
    if (box) box.textContent = err.message || "Список не пришёл";
  }
});
document.getElementById("tsBack")?.addEventListener("click", () => {
  document.getElementById("tsMain").hidden = false;
  document.getElementById("tsPick").hidden = true;
  document.getElementById("tsBack").hidden = true;
});
document.getElementById("tsSearch")?.addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  drawList(catalog.filter((a) => `${a.symbol} ${a.name}`.toLowerCase().includes(q)));
});

watchHoldings();

api({ action: "assets" }).then((j) => {
  if (!catalog.length) catalog = j.assets || [];
  const g = catalog.find((a) => a.symbol === "GRAM");
  if (g?.price) paintGramPrice(g.price);
}).catch(() => {});
paintIcons();
