/* Smart TWAP и айсберг. Ключ остаётся в браузере.
   Быстрые куски (от 3 секунд) идут, только пока вкладка открыта.
   От 5 минут TWAP можно отдать Hyperliquid: там шаг около 30 секунд, вкладку закрывают. */

export function planTwap({ total, chunk, every }) {
  const sum = Math.round(Number(total) * 100) / 100;
  const piece = Math.round(Number(chunk) * 100) / 100;
  const pause = Math.round(Number(every));
  if (!(sum >= 20)) return { error: "TWAP от 20 USDC: нужно хотя бы два захода" };
  if (!(piece >= 10)) return { error: "Кусок от 10 USDC" };
  if (!(piece < sum)) return { error: "Кусок должен быть меньше всей суммы" };
  if (!(pause >= 3 && pause <= 120)) return { error: "Пауза от 3 до 120 секунд" };
  const slices = [];
  let left = sum;
  while (left > 0.0001) {
    let n = Math.min(piece, left);
    left = Math.round((left - n) * 100) / 100;
    if (left > 0 && left < 10) {
      n = Math.round((n + left) * 100) / 100;
      left = 0;
    }
    slices.push(Math.round(n * 100) / 100);
  }
  if (slices.length < 2) return { error: "Нужно хотя бы два захода" };
  const sec = (slices.length - 1) * pause;
  return { slices, sec, pause, hand: sec >= 300 };
}

export function planIce({ total, show, price }) {
  const sum = Math.round(Number(total) * 100) / 100;
  const clip = Math.round(Number(show) * 100) / 100;
  if (!(sum >= 20)) return { error: "Айсберг от 20 USDC" };
  if (!(clip >= 10)) return { error: "Видимый кусок от 10 USDC" };
  if (!(clip < sum)) return { error: "Видимый кусок должен быть меньше всей суммы" };
  if (!(Number(price) > 0)) return { error: "Укажите лимитную цену" };
  let left = sum;
  let n = 0;
  while (left > 0.0001) {
    let part = Math.min(clip, left);
    left = Math.round((left - part) * 100) / 100;
    if (left > 0 && left < 10) left = 0;
    n += 1;
    if (n > 500) return { error: "Слишком много кусков" };
  }
  return { clips: n, clip, sum };
}

function el(id) { return document.getElementById(id); }

function sleep(ms, stop) {
  return new Promise(resolve => {
    const t0 = Date.now();
    const tick = () => {
      if (stop()) return resolve(false);
      if (Date.now() - t0 >= ms) return resolve(true);
      setTimeout(tick, 200);
    };
    tick();
  });
}

function boot() {
  const T = window.__totumTrade;
  if (!T || !el("twapBox")) return;
  let job = null;

  const kind = () => T.orderType();
  const on = () => kind() === "twap" || kind() === "ice";

  function read() {
    const total = typeof window.__totumNotional==="function"?window.__totumNotional():(Number(el("size")?.value)||0);
    if (kind() === "ice") return { ice: true, ...planIce({ total, show: el("twapChunk").value, price: el("px").value }) };
    const plan = planTwap({ total, chunk: el("twapChunk").value, every: el("twapEvery").value });
    return { ice: false, ...plan };
  }

  window.__totumTwapLine = () => {
    const p = read();
    if (p.error) return p.ice ? "Айсберг" : "TWAP";
    if (p.ice) return `Айсберг · видно ${p.clip} USDC · ${p.clips} заходов`;
    if (el("twapHandOn")?.checked && p.hand) return `TWAP биржи · ${Math.round(p.sec / 60)} мин · вкладку можно закрыть`;
    return `TWAP · ${p.slices.length} × куски · пауза ${p.pause} с · вкладку не закрывать`;
  };

  window.__totumTwapCheck = () => {
    if (!on()) return "";
    if (job) return "Сначала остановите текущее исполнение";
    if (!T.ready()) return "Сначала подтвердите доступ к сделкам";
    const p = read();
    return p.error || "";
  };

  async function ioc(long, usd, reduce) {
    const m = T.mkt(T.coin(), !!long, usd);
    if (!(Number(m.sz) > 0)) throw new Error("Кусок слишком мал для этой цены");
    const res = await T.ex().order({
      orders: [{ a: m.index, b: !!long, p: m.px, s: m.sz, r: !!reduce, t: { limit: { tif: "Ioc" } } }],
      grouping: "na",
      ...(T.builderSpread?T.builderSpread():(T.builder()?{builder:T.builder()}:{})),
    });
    const st = res?.response?.data?.statuses?.[0];
    if (st?.error) throw new Error(typeof st.error === "string" ? st.error : "Кусок не принят");
    if (!st?.filled) throw new Error("Кусок не исполнился, ликвидности не хватило");
    return Number(st.filled.totalSz) || 0;
  }

  async function handOff(long, reduce, plan) {
    const minutes = Math.min(1440, Math.max(5, Math.round(plan.sec / 60)));
    const usd = plan.slices.reduce((s, n) => s + n, 0);
    const m = T.mkt(T.coin(), !!long, usd);
    const res = await T.ex().twapOrder({
      twap: { a: m.index, b: !!long, s: m.sz, r: !!reduce, m: minutes, t: true },
    });
    const st = res?.response?.data?.status;
    const err = typeof st === "string" ? st : st?.error;
    if (err) throw new Error(typeof err === "string" ? err : "Биржа не приняла TWAP");
    const id = st?.running?.twapId;
    T.toast(`TWAP отдан бирже на ${minutes} мин${id != null ? `, номер ${id}` : ""}. Вкладку можно закрыть. Шаг около 30 секунд, не ${plan.pause}.`, "ok");
    T.touch();
    T.sheet();
    await T.refresh();
  }

  function say(text) {
    if (el("twapLive")) el("twapLive").textContent = text;
    if (el("execLive")) el("execLive").textContent = text;
  }
  function showStop(on) {
    el("twapStop").hidden = !on;
    if (el("execStop")) el("execStop").hidden = !on;
  }

  async function runTwap(long, reduce, plan) {
    let stopped = false;
    job = { stop: () => { stopped = true; } };
    showStop(true);
    let done = 0;
    let coins = 0;
    try {
      for (let i = 0; i < plan.slices.length; i++) {
        if (stopped) break;
        const usd = plan.slices[i];
        say(`Заход ${i + 1} из ${plan.slices.length} · ${usd} USDC`);
        coins += await ioc(long, usd, reduce);
        done += usd;
        T.sound(!!long);
        T.touch();
        if (i < plan.slices.length - 1) {
          const left = (plan.slices.length - 1 - i) * plan.pause;
          say(`Исполнено ${done.toFixed(2)} USDC · пауза ${plan.pause} с · ещё ${left} с`);
          const ok = await sleep(plan.pause * 1000, () => stopped);
          if (!ok) break;
        }
      }
      if (stopped) T.toast(`TWAP остановлен. Ушло ${done.toFixed(2)} USDC.`, "info");
      else T.toast(`TWAP исполнен: ${plan.slices.length} заходов, ${coins} ${T.coin()}.`, "ok");
    } finally {
      job = null;
      showStop(false);
      paint();
      T.sheet();
      await T.refresh();
    }
  }

  async function runIce(long, reduce, plan) {
    const asset = T.asset();
    const px = T.fmtPx(Number(el("px").value), asset);
    let stopped = false;
    let oid = 0;
    job = { stop: () => { stopped = true; } };
    showStop(true);
    let sent = 0;
    let left = plan.sum;
    try {
      while (left >= 10 && !stopped) {
        let usd = Math.min(plan.clip, left);
        const rest = Math.round((left - usd) * 100) / 100;
        if (rest > 0 && rest < 10) usd = left;
        const sz = T.fmtSz(usd / Number(px), asset.szDecimals);
        if (!(Number(sz) > 0)) throw new Error("Кусок слишком мал для этой цены");
        say(`В стакане ${usd.toFixed(2)} USDC из оставшихся ${left.toFixed(2)}`);
        const res = await T.ex().order({
          orders: [{ a: asset.index, b: !!long, p: px, s: sz, r: !!reduce, t: { limit: { tif: "Gtc" } } }],
          grouping: "na",
          ...(T.builderSpread?T.builderSpread():(T.builder()?{builder:T.builder()}:{})),
        });
        const st = res?.response?.data?.statuses?.[0];
        if (st?.error) throw new Error(typeof st.error === "string" ? st.error : "Кусок не принят");
        if (st?.filled) {
          sent += usd;
          left = Math.round((left - usd) * 100) / 100;
          T.sound(!!long);
          continue;
        }
        oid = Number(st?.resting?.oid) || 0;
        if (!oid) throw new Error("Биржа не оставила заявку в стакане");
        const posted = Number(sz);
        while (!stopped) {
          const ok = await sleep(1200, () => stopped);
          if (!ok) break;
          await T.refresh();
          const row = T.orders(T.coin()).find(o => Number(o.oid) === oid);
          if (!row) {
            sent += usd;
            left = Math.round((left - usd) * 100) / 100;
            oid = 0;
            break;
          }
          const now = Number(row.sz) || 0;
          say(`В стакане ${now} ${T.coin()} · после этого куска останется ${(left - usd).toFixed(2)} USDC`);
          if (now <= 0) {
            sent += usd;
            left = Math.round((left - usd) * 100) / 100;
            oid = 0;
            break;
          }
        }
        if (stopped && oid) {
          let remain = posted;
          const row = T.orders(T.coin()).find(o => Number(o.oid) === oid);
          if (row) remain = Number(row.sz) || posted;
          const filledUsd = usd * Math.max(0, Math.min(1, (posted - remain) / posted));
          sent += filledUsd;
          try { await T.cancel(T.coin(), [oid]); } catch { /* заявка могла уже уйти */ }
          oid = 0;
        }
      }
      if (stopped) T.toast(`Айсберг остановлен. Исполнено около ${sent.toFixed(2)} USDC, видимый кусок снят.`, "info");
      else T.toast(`Айсберг исполнен, около ${sent.toFixed(2)} USDC.`, "ok");
    } finally {
      job = null;
      showStop(false);
      paint();
      T.sheet();
      await T.refresh();
    }
  }

  window.__totumTwap = async ({ long, reduce, totalUsd }) => {
    const err = window.__totumTwapCheck();
    if (err) throw new Error(err);
    let total = Number(totalUsd) || 0;
    if (reduce) {
      const pos = T.pos(T.coin());
      if (!pos) throw new Error("Нет позиции, закрывать нечего");
      if (pos.long === !!long) throw new Error("Эта сторона не закрывает позицию");
      if (pos.value > 0 && total > pos.value) total = pos.value;
    }
    if (kind() === "ice") {
      const plan = planIce({ total, show: el("twapChunk").value, price: el("px").value });
      if (plan.error) throw new Error(plan.error);
      await runIce(long, reduce, plan);
      return;
    }
    const plan = planTwap({ total, chunk: el("twapChunk").value, every: el("twapEvery").value });
    if (plan.error) throw new Error(plan.error);
    if (el("twapHandOn")?.checked && plan.hand) {
      await handOff(long, reduce, plan);
      return;
    }
    await runTwap(long, reduce, plan);
  };

  function openTicket(kind) {
    document.querySelector(`#orderPanel [data-ot="${kind}"]`)?.click();
    if (document.body.dataset.mv === "full") document.body.classList.add("sheet");
    if (!el("mTools")?.hidden) el("mtClose")?.click();
    el("orderPanel")?.scrollIntoView({ block: "nearest" });
  }

  el("mtCat")?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-mtool='twap'],[data-mtool='ice']");
    if (!card) return;
    e.preventDefault();
    e.stopPropagation();
    openTicket(card.dataset.mtool);
  }, true);

  let execMode = "";
  function pinTools() {
    const pane = el("paneTools");
    if (pane) pane.scrollTop = 0;
  }
  function paintExec() {
    if (!execMode || job) return;
    const ice = execMode === "ice";
    const plan = ice
      ? planIce({ total: el("execSum").value, show: el("execChunk").value, price: el("execPx").value })
      : planTwap({ total: el("execSum").value, chunk: el("execChunk").value, every: el("execEvery").value });
    const live = el("execLive");
    if (!live) return;
    if (plan.error) { live.innerHTML = `<b class="neg">${plan.error}</b>`; return; }
    if (ice) live.textContent = `${plan.clips} заходов, в стакане по ${plan.clip} USDC.`;
    else {
      const mins = plan.sec >= 60 ? `${Math.floor(plan.sec / 60)} мин ${plan.sec % 60} с` : `${plan.sec} с`;
      live.textContent = `${plan.slices.length} заходов, займёт ${mins}, если не закрывать вкладку.`;
    }
  }
  function showExec(mode) {
    execMode = mode;
    document.body.classList.add("exec-on");
    el("execPane").hidden = false;
    document.querySelectorAll("#tlTabs [data-exec]").forEach(b => b.classList.toggle("on", b.dataset.exec === mode));
    const ice = mode === "ice";
    el("execTitle").textContent = ice ? "Iceberg" : "TWAP";
    el("execNote").textContent = ice
      ? "В стакане виден только один кусок. Съели — встаёт следующий, полный размер туда не попадает. Вкладку не закрывайте."
      : "Сумма уходит кусками по рынку, пауза от 3 секунд. Вкладку не закрывайте: биржа сама так часто не режет.";
    el("execEveryLab").hidden = ice;
    el("execPxLab").hidden = !ice;
    pinTools();
    paintExec();
  }
  function hideExec() {
    execMode = "";
    document.body.classList.remove("exec-on");
    if (el("execPane")) el("execPane").hidden = true;
    document.querySelectorAll("#tlTabs [data-exec]").forEach(b => b.classList.remove("on"));
  }
  function fireExec(long) {
    if (!execMode) return;
    window.__totumSetUsd?window.__totumSetUsd(Number(el("execSum").value)||0):(el("size").value=el("execSum").value);
    el("twapChunk").value = el("execChunk").value;
    if (execMode !== "ice") el("twapEvery").value = el("execEvery").value;
    if (execMode === "ice") el("px").value = el("execPx").value;
    el("size").dispatchEvent(new Event("input", { bubbles: true }));
    el("px")?.dispatchEvent(new Event("input", { bubbles: true }));
    document.querySelector(`#orderPanel [data-ot="${execMode}"]`)?.click();
    (long ? el("btnBuy") : el("btnSell"))?.click();
  }
  el("tlTabs")?.addEventListener("click", (e) => {
    const ex = e.target.closest("[data-exec]");
    if (ex) { showExec(ex.dataset.exec); return; }
    if (e.target.closest("[data-tl]")) hideExec();
  });
  el("execLong")?.addEventListener("click", () => fireExec(true));
  el("execShort")?.addEventListener("click", () => fireExec(false));
  el("execStop")?.addEventListener("click", () => job?.stop());
  ["execSum", "execChunk", "execEvery", "execPx"].forEach(id => el(id)?.addEventListener("input", paintExec));
  new MutationObserver(() => { if (document.body.dataset.cp === "tools") pinTools(); })
    .observe(document.body, { attributes: true, attributeFilter: ["data-cp"] });
  pinTools();

  function paint() {
    const box = el("twapBox");
    const active = on();
    box.hidden = !active;
    if (!active) return;
    const ice = kind() === "ice";
    el("twapEveryLab").hidden = ice;
    el("twapNote").textContent = ice
      ? "В стакане виден только один кусок. Съели — встаёт следующий, пока не кончится сумма. Полный размер в стакан не попадает. Вкладку не закрывайте: ключ остаётся у вас. Тейк и стоп на этот режим не ставятся."
      : "Сумма уходит кусками по рынку, а не одним ударом. Вкладку не закрывайте: биржа не принимает шаг короче 30 секунд и срок короче 5 минут. Тейк и стоп на этот режим не ставятся.";
    el("twapChunkLab").querySelector("span").textContent = ice ? "Видно в стакане" : "Кусок";
    const plan = read();
    const hand = el("twapHand");
    hand.hidden = ice || !plan.hand;
    if (!plan.hand && el("twapHandOn")) el("twapHandOn").checked = false;
    if (job) return;
    const live = el("twapLive");
    if (plan.error) live.innerHTML = `<b class="neg">${plan.error}</b>`;
    else if (ice) live.textContent = `${plan.clips} заходов по ${plan.clip} USDC. Лимит ${T.px(Number(el("px").value))}.`;
    else if (el("twapHandOn")?.checked) live.textContent = `Биржа растянет на ${Math.max(5, Math.round(plan.sec / 60))} мин. После отправки вкладку можно закрыть.`;
    else {
      const mins = plan.sec >= 60 ? `${Math.floor(plan.sec / 60)} мин ${plan.sec % 60} с` : `${plan.sec} с`;
      live.textContent = `${plan.slices.length} заходов, последний ${plan.slices[plan.slices.length - 1]} USDC. Всё займёт ${mins}, если не закрывать вкладку.`;
    }
    paintExec();
  }

  el("twapStop").addEventListener("click", () => job?.stop());
  el("twapHandOn")?.addEventListener("change", paint);
  ["twapChunk", "twapEvery", "size", "px"].forEach(id => el(id)?.addEventListener("input", paint));
  document.querySelector(".ot-tabs")?.addEventListener("click", () => {
    setTimeout(() => {
      if (on()) {
        const lad = el("ladderOn");
        if (lad?.checked) { lad.checked = false; lad.dispatchEvent(new Event("change")); }
      }
      paint();
    }, 0);
  });
  paint();
  function otNow() {
    return document.querySelector("#orderPanel [data-ot].on")?.dataset.ot || "market";
  }
  function syncAlgo() {
    const ot = otNow();
    const ice = el("iceOn");
    const tw = el("twapOn");
    if (ice) ice.checked = ot === "ice";
    if (tw) tw.checked = ot === "twap";
  }
  function pick(kind) {
    document.querySelector(`#orderPanel [data-ot="${kind}"]`)?.click();
    syncAlgo();
  }
  el("iceOn")?.addEventListener("change", () => {
    if (el("iceOn").checked) {
      if (el("twapOn")) el("twapOn").checked = false;
      pick("ice");
    } else if (otNow() === "ice") pick("limit");
  });
  el("twapOn")?.addEventListener("change", () => {
    if (el("twapOn").checked) {
      if (el("iceOn")) el("iceOn").checked = false;
      pick("twap");
    } else if (otNow() === "twap") pick("market");
  });
  document.querySelector(".ot-tabs")?.addEventListener("click", () => setTimeout(syncAlgo, 0));
  syncAlgo();
  const hov = document.createElement("div");
  hov.className = "hov-tip";
  hov.hidden = true;
  document.body.appendChild(hov);
  let hovNode = null;
  function placeTip(node) {
    hov.textContent = node.dataset.tip || "";
    hov.hidden = !hov.textContent;
    if (hov.hidden) return;
    const r = node.getBoundingClientRect();
    const w = Math.min(280, window.innerWidth - 16);
    hov.style.maxWidth = `${w}px`;
    hov.style.left = "0px";
    hov.style.top = "0px";
    const tw = hov.offsetWidth;
    const th = hov.offsetHeight;
    let left = Math.max(8, Math.min(r.left, window.innerWidth - tw - 8));
    let top = r.top - th - 8;
    if (top < 8) top = r.bottom + 8;
    hov.style.left = `${left}px`;
    hov.style.top = `${top}px`;
  }
  document.addEventListener("pointerover", (e) => {
    const node = e.target.closest?.("[data-tip]");
    if (!node) return;
    hovNode = node;
    placeTip(node);
  });
  document.addEventListener("pointerout", (e) => {
    const node = e.target.closest?.("[data-tip]");
    if (node && node === hovNode) { hov.hidden = true; hovNode = null; }
  });
  document.getElementById("ordKinds")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ok]");
    if (!b) return;
    window.totumOrdF = b.dataset.ok;
    document.querySelectorAll("#ordKinds [data-ok]").forEach(x => x.classList.toggle("on", x === b));
    window.totumRedrawOrd?.();
  });
}

if (typeof document !== "undefined") {
  let started = false;
  const start = () => {
    if (started || !window.__totumTrade) return;
    started = true;
    boot();
  };
  start();
  window.addEventListener("totum-ready", start);
  const timer = setInterval(() => { start(); if (started) clearInterval(timer); }, 50);
  setTimeout(() => clearInterval(timer), 10000);
}
