/* Компьютер: меню шапки, обзор рынков и адрес. На телефоне молчит. */
(function () {
  var nav = document.getElementById("xnav");
  var board = document.getElementById("deskBoard");
  if (!nav || !board) return;

  function wide() { return matchMedia("(min-width:901px)").matches; }

  function mark() {
    var app = document.body.dataset.app || "";
    nav.querySelectorAll(".xn").forEach(function (n) {
      n.classList.toggle("on", n.dataset.xn === app);
    });
  }

  function syncUrl(app) {
    if (!wide() || !app) return;
    var trade = app === "futures" || app === "trade";
    var isTrade = /\/trade\/?$/.test(location.pathname);
    if (trade && !isTrade) history.pushState({ totum: app }, "", "/trade");
    else if (!trade && isTrade) history.pushState({ totum: app }, "", "/");
  }

  function go(name) {
    var btn = document.querySelector('#mnav [data-app="' + name + '"]');
    if (btn) btn.click();
  }

  function openTool(name) {
    if (document.body.dataset.app !== "futures") go("futures");
    setTimeout(function () {
      var card = document.querySelector('#landing [data-ln-tool="' + name + '"]');
      if (card) card.click();
    }, 60);
  }

  nav.addEventListener("click", function (e) {
    var desk = e.target.closest("[data-desk]");
    if (desk && nav.contains(desk)) {
      if (desk.dataset.desk === "positions") {
        go("futures");
        setTimeout(function () {
          var b = document.querySelector(".bottom");
          if (b) b.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      } else go(desk.dataset.desk);
    }
    var tool = e.target.closest("[data-tool]");
    if (tool && nav.contains(tool)) openTool(tool.dataset.tool);
    var item = e.target.closest(".xn-pop button");
    var label = e.target.closest(".xn > button");
    if (item || label) shutMenus();
  });

  function placeMega(xn) {
    var pop = xn.querySelector(".xn-mega");
    var bar = document.querySelector(".top");
    if (!pop || !bar) return;
    var bottom = Math.round(bar.getBoundingClientRect().bottom);
    var w = Math.min(1080, window.innerWidth - 32);
    var left = Math.max(16, Math.round((window.innerWidth - w) / 2));
    pop.style.top = (bottom - 8) + "px";
    pop.style.left = left + "px";
    pop.style.width = w + "px";
  }
  nav.querySelectorAll(".xn").forEach(function (xn) {
    var timer = 0;
    var pop = xn.querySelector(".xn-pop");
    if (pop) pop.inert = true;
    function show() {
      clearTimeout(timer);
      nav.querySelectorAll(".xn.open").forEach(function (n) { if (n !== xn) n.classList.remove("open"); });
      xn.classList.remove("shut");
      xn.classList.add("open");
      if (pop) pop.inert = false;
      placeMega(xn);
    }
    function hideSoon() {
      clearTimeout(timer);
      timer = setTimeout(function () {
        xn.classList.remove("open");
        xn.classList.add("shut");
        if (pop) pop.inert = true;
      }, 180);
    }
    xn.addEventListener("mouseenter", show);
    xn.addEventListener("mouseleave", hideSoon);
    xn.addEventListener("focusin", show);
    xn.addEventListener("focusout", hideSoon);
  });
  nav.addEventListener("input", function (e) {
    var input = e.target.closest && e.target.closest("[data-xn-q]");
    if (!input || !nav.contains(input)) return;
    menuQ[input.dataset.xnQ] = input.value;
    if (input.dataset.xnQ === "spot") paintCoins("xnSpot", menuLists.spot, true, menuQ.spot);
    if (input.dataset.xnQ === "fut") {
      paintCoins("xnPerps", menuLists.perp, false, menuQ.fut);
      paintCoins("xnTradfi", menuLists.tradfi, false, menuQ.fut);
    }
  });
  function shutMenus() {
    nav.querySelectorAll(".xn").forEach(function (n) {
      n.classList.remove("open");
      n.classList.add("shut");
      var pop = n.querySelector(".xn-pop");
      if (pop) pop.inert = true;
    });
    var a = document.activeElement;
    if (a && a.blur && nav.contains(a)) a.blur();
  }
  document.addEventListener("pointerdown", function (e) {
    if (!wide() || nav.contains(e.target)) return;
    shutMenus();
  }, true);
  var paneTools = document.getElementById("paneTools");
  if (paneTools) {
    paneTools.addEventListener("wheel", function (e) {
      if (!wide() || document.body.dataset.cp !== "tools") return;
      var wrap = paneTools.querySelector(".tl-wrap");
      if (!wrap || wrap.scrollHeight <= wrap.clientHeight + 1) return;
      var max = wrap.scrollHeight - wrap.clientHeight;
      var next = Math.max(0, Math.min(max, wrap.scrollTop + e.deltaY));
      if (next === wrap.scrollTop) return;
      wrap.scrollTop = next;
      e.preventDefault();
    }, { passive: false });
  }
  nav.addEventListener("keydown", function (e) {
    if (e.target.closest && e.target.closest("[data-xn-q]")) e.stopPropagation();
  });
  nav.addEventListener("error", function (e) { brokenIcon(e); }, true);
  function brokenIcon(e) {
    var img = e.target;
    if (!img || img.tagName !== "IMG") return;
    var alts = (img.getAttribute("data-alts") || "").split("|").filter(Boolean);
    if (alts.length) {
      var next = alts.shift();
      img.setAttribute("data-alts", alts.join("|"));
      img.src = iconSrc(next);
      return;
    }
    img.remove();
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return "&#" + c.charCodeAt(0) + ";";
    });
  }
  function enLang(){
    try { return localStorage.getItem("totum.lang") === "en"; } catch (e) { return false; }
  }
  function vol(n) {
    n = Number(n) || 0;
    var en = enLang();
    if (n >= 1e9) return (n / 1e9).toFixed(1).replace(".", en ? "." : ",") + (en ? "B" : " млрд");
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace(".", en ? "." : ",") + (en ? "M" : " млн");
    if (n >= 1e3) return Math.round(n / 1e3) + (en ? "K" : " тыс");
    return n ? String(Math.round(n)) : "";
  }
  function px(n) {
    n = Number(n) || 0;
    if (!n) return "—";
    var d = n >= 1000 ? 1 : n >= 1 ? 2 : n >= 0.01 ? 4 : 6;
    return n.toLocaleString(enLang() ? "en-US" : "ru-RU", { maximumFractionDigits: d });
  }
  function hue(s) {
    var h = 0;
    s = String(s || "");
    for (var i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0;
    return h % 360;
  }
  function letter(s) {
    s = String(s || "").replace(/[^A-Za-z0-9]/g, "");
    return (s.slice(0, 1) || "?").toUpperCase();
  }
  var tradfi = { stocks: 1, stock: 1, equity: 1, equities: 1, indices: 1, index: 1, commodities: 1, commodity: 1, fx: 1, preipo: 1, rates: 1, rwa: 1, bonds: 1, tradfi: 1 };

  function isTradfi(m, cats) {
    var raw = String((cats && m && cats[m.name]) || (m && (m.cat || m.group)) || "").toLowerCase();
    return !!tradfi[raw];
  }

  function pack(list, ctx, cats, spot) {
    return (list || []).map(function (m, idx) {
      var name = m && m.name;
      if (!name) return null;
      var c = (ctx && ctx[name]) || {};
      var mid = Number(c.midPx || c.markPx || 0);
      var prev = Number(c.prevDayPx || 0);
      var cut = name.indexOf(":");
      var base = spot ? (m.base || name) : (cut >= 0 ? name.slice(cut + 1) : name);
      return {
        name: name,
        label: spot ? (face(base) + "/" + face(m.quote || "USDC")) : (cut >= 0 ? name.slice(cut + 1) : name),
        base: base,
        dex: !spot && cut >= 0 ? name.slice(0, cut) : "",
        quote: spot ? (m.quote || "USDC") : "USDC",
        mid: mid,
        ch: prev ? mid / prev - 1 : 0,
        vol: Number(c.dayNtlVlm || 0),
        fund: c.funding == null || c.spot ? null : Number(c.funding),
        full: m.fullName || "",
        tradfi: isTradfi(m, cats) || (!spot && cut >= 0),
        spot: !!spot,
        ord: idx
      };
    }).filter(function (x) { return x && (x.mid > 0 || x.tradfi); }).sort(function (a, b) { return b.vol - a.vol; });
  }

  var spotAlias = { UFART: "FARTCOIN", HPENGU: "PENGU", FXRP: "XRP", ONEAR: "NEAR", USDT0: "USDT", KHYPE: "HYPE", UBTC: "BTC", UETH: "ETH", USOL: "SOL", UZEC: "ZEC", UPUMP: "PUMP", UXPL: "XPL", UENA: "ENA", UBONK: "BONK", UWLD: "WLD", UAVAX: "AVAX", UVIRT: "VIRTUAL", UMON: "MON", UMEGA: "MEGA", UANSEM: "ANSEM", UDZ: "2Z", UUUSPX: "SPX", USPYX: "xyz:SP500", UDOGE: "DOGE", kPEPE: "PEPE", kSHIB: "SHIB", kBONK: "BONK", kLUNC: "LUNC", kFLOKI: "FLOKI", kNEIRO: "NEIRO", ANTH: "ANT", USDE: "USDE_spot" };
  var faceName = { UBTC: "BTC", UETH: "ETH", USOL: "SOL", UZEC: "ZEC", UBONK: "BONK", UPUMP: "PUMP", UFART: "FARTCOIN", UXPL: "XPL", UENA: "ENA", UWLD: "WLD", UAVAX: "AVAX", UVIRT: "VIRTUAL", UMON: "MON", UMEGA: "MEGA", UANSEM: "ANSEM", UDZ: "2Z", UUUSPX: "SPX", USPYX: "SP500", USDT0: "USDT", UDOGE: "DOGE", UMOG: "MOG" };
  function face(sym) { return faceName[sym] || sym; }
  function markLetter(x) {
    var s = x && x.spot ? face(x.base) : String((x && x.base) || "").replace(/^k(?=[A-Z])/, "");
    return letter(s);
  }
  function iconList(x) {
    var name = x && x.name ? x.name : "";
    var base = (x && x.base) || "";
    var out = [];
    function add(s) { s = String(s || ""); if (s && out.indexOf(s) < 0) out.push(s); }
    if (x && !x.spot && name.indexOf(":") >= 0) {
      var cut = name.indexOf(":");
      var dex = name.slice(0, cut);
      var sym = name.slice(cut + 1);
      var alias = spotAlias[sym];
      add(name);
      if (dex !== "xyz") add("xyz:" + (alias && alias.indexOf(":") < 0 ? alias : sym));
      add(alias);
      add(sym);
      return out;
    }
    add(spotAlias[base]);
    if (/^k(?=[A-Z]{2})/.test(base)) add(base.slice(1));
    if (/^U(?!SDC|SDT|SDE|SDH)/.test(base) && base.length > 3) add(base.slice(1));
    if (/^EQ[A-Z]{2,}/.test(base)) add(base.slice(2));
    add(base);
    if (x && x.spot) add(base + "_spot");
    return out;
  }
  function iconSrc(name) {
    return "https://app.hyperliquid.xyz/coins/" + encodeURIComponent(name) + ".svg";
  }
  function iconImg(x) {
    var list = iconList(x);
    var first = list[0] || (x && x.base) || "";
    return '<img alt="" data-alts="' + esc(list.slice(1).join("|")) + '" src="' + iconSrc(first) + '">';
  }

  function row(x, spot) {
    var attr = spot ? "data-go-spot" : "data-go";
    var chCls = x.ch >= 0 ? "pos" : "neg";
    var ch = x.mid
      ? '<em class="ch ' + chCls + '">' + (x.ch >= 0 ? "+" : "−") + Math.abs(x.ch * 100).toFixed(2) + "%</em>"
      : '<em class="ch"></em>';
    return '<button type="button" class="xn-row" ' + attr + '="' + esc(x.name) + '">' +
      '<span class="coin-ic xn-ic" style="--h:' + hue(x.base) + '" data-letter="' + esc(letter(x.spot ? face(x.base) : String(x.base || "").replace(/^k(?=[A-Z])/, ""))) + '">' + iconImg(x) + '</span>' +
      '<b>' + esc(x.label || x.name) + '</b><span class="px">' + px(x.mid) + '</span>' + ch + '</button>';
  }

  var menuQ = { spot: "", fut: "" };
  var menuLists = { spot: [], perp: [], tradfi: [] };
  function matchQ(x, q) {
    if (!q) return true;
    return (x.label + " " + x.name + " " + x.base + " " + (x.dex || "")).toLowerCase().indexOf(q) >= 0;
  }
  function paintCoins(id, list, spot, q) {
    var box = document.getElementById(id);
    if (!box) return;
    var n = (q || "").trim().toLowerCase();
    var shown = (list || []).filter(function (x) { return matchQ(x, n); }).slice(0, n ? 18 : 8);
    var names = shown.map(function (x) { return x.name; }).join(",");
    if (box.dataset.names === names && box.querySelector(".xn-row")) {
      shown.forEach(function (x, i) {
        var btn = box.children[i];
        if (!btn) return;
        var p = btn.querySelector(".px");
        var c = btn.querySelector(".ch");
        if (p) p.textContent = px(x.mid);
        if (c) {
          c.textContent = (x.ch >= 0 ? "+" : "−") + Math.abs(x.ch * 100).toFixed(2) + "%";
          c.className = "ch " + (x.ch >= 0 ? "pos" : "neg");
        }
      });
      return;
    }
    box.dataset.names = names;
    box.innerHTML = shown.length
      ? shown.map(function (x) { return row(x, spot); }).join("")
      : '<p class="xn-note">' + (n ? "Ничего не найдено" : "Список появится вместе с рынками.") + "</p>";
  }

  var seen = "";
  var cached = null;
  function load() {
    var test = window.TERM_CONFIG && window.TERM_CONFIG.isTestnet;
    var text = "";
    try { text = localStorage.getItem("totum.mkts.v2." + (test ? "t" : "m")) || ""; } catch (e) { text = ""; }
    if (!text) { seen = ""; cached = null; return null; }
    if (text === seen && cached) return cached;
    var raw;
    try { raw = JSON.parse(text); } catch (e) { return null; }
    if (!raw || !raw.meta || !raw.meta.length) return null;
    seen = text;
    var cats = raw.cats || null;
    var perps = pack(raw.meta, raw.ctx || {}, cats, false).filter(function (x) { return listedPerp(x, cats); });
    var mains = {};
    perps.forEach(function (x) { if (!x.dex) mains[String(x.base || "").toUpperCase()] = 1; });
    cached = {
      perps: perps,
      spots: pack(raw.spot, raw.ctx || {}, cats, true).filter(function (x) { return !spotJunk(x, mains); })
    };
    return cached;
  }

  function listedPerp(x, cats) {
    if (!x.dex) return true;
    if (!cats || !Object.keys(cats).length) return true;
    return Object.prototype.hasOwnProperty.call(cats, x.name);
  }
  var spotDeny = { XMR1: 1, FXMR: 1, XMR2: 1, XMRN: 1, HXMR: 1 };
  function spotJunk(x, mains) {
    var base = String(x.base || "").toUpperCase();
    if (!base || spotDeny[base]) return true;
    var full = String(x.full || "").toLowerCase();
    if (/wagyu|beluga|noiho/.test(full)) return true;
    if (base.indexOf("XMR") >= 0 && base !== "XMR") return true;
    var num = base.match(/^([A-Z]{2,12})(\d+)$/);
    if (num && mains[num[1]] && !mains[base]) return true;
    if (/^(HYPE|PURR|USDC|USDT0|USDH|USDE|KHYPE|FEUSD)$/.test(base)) return false;
    return full.indexOf("unit ") !== 0;
  }

  function fill() {
    var data = load();
    if (!data) return false;
    var mains = data.perps.filter(function (x) { return !x.tradfi; });
    menuLists.perp = mains;
    menuLists.tradfi = data.perps.filter(function (x) { return x.tradfi; });
    menuLists.spot = data.spots;
    paintCoins("xnPerps", menuLists.perp, false, menuQ.fut);
    paintCoins("xnTradfi", menuLists.tradfi, false, menuQ.fut);
    paintCoins("xnSpot", menuLists.spot, true, menuQ.spot);
    return true;
  }

  var view = { tab: "perp", q: "", page: 0 };
  var PAGE = 12;
  var bodyEl = document.getElementById("dbBody");
  var tableEl = document.getElementById("dbTable");

  function textOf(id) {
    var n = document.getElementById(id);
    return n ? (n.textContent || "").trim() : "";
  }
  function put(id, value) {
    var n = document.getElementById(id);
    if (n && n.textContent !== value) n.textContent = value;
  }
  var asTab = "bal";
  function money(n, sign) {
    n = Number(n);
    if (!isFinite(n)) return "—";
    var t = Math.abs(n).toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (n < 0 ? "−" : (sign && n > 0 ? "+" : "")) + t + " $";
  }
  function metaNum(key) {
    var n = document.getElementById("accMeta");
    if (!n || n.dataset[key] == null || n.dataset[key] === "") return null;
    var x = Number(n.dataset[key]);
    return isFinite(x) ? x : null;
  }
  function L(ru, en) {
    try { if (localStorage.getItem("totum.lang") === "en") return en; } catch (e) {}
    return ru;
  }
  function paintAcc() {
    var on = document.body.classList.contains("connected");
    var eq = textOf("accValue") || "—";
    var av = textOf("avail") || "—";
    var pos = textOf("cntPos").replace(/[()]/g, "") || "0";
    put("dbEqBig", eq);
    put("dbEq2", eq);
    put("dbAvail2", on ? (av || "—") : "—");
    put("dbPos2", pos);
    var margin = metaNum("margin");
    var upnl = metaNum("upnl");
    var spotUsd = metaNum("spot");
    put("dbMargin", margin == null ? "—" : money(margin));
    var up = document.getElementById("dbUpnl");
    if (up) {
      up.textContent = upnl == null ? "—" : money(upnl, true);
      up.className = upnl == null ? "" : (upnl > 0 ? "pos" : upnl < 0 ? "neg" : "");
    }
    put("dbSpotUsdc", spotUsd == null ? "—" : money(spotUsd));
    var pnl = metaNum("pnl");
    var vlm = metaNum("vlm");
    var pnlLab = document.getElementById("dbPnlLab");
    var meta = document.getElementById("accMeta");
    if (pnlLab) pnlLab.textContent = meta && meta.dataset.pnllab ? "PnL " + meta.dataset.pnllab : "PnL";
    var pnlEl = document.getElementById("dbPnl");
    if (pnlEl) {
      pnlEl.textContent = pnl == null ? "—" : money(pnl, true);
      pnlEl.className = pnl == null ? "" : (pnl > 0 ? "pos" : pnl < 0 ? "neg" : "");
    }
    var vlmLab = document.getElementById("dbVlmLab");
    if (vlmLab) vlmLab.textContent = meta && meta.dataset.pnllab ? L("Объём", "Volume") + " " + meta.dataset.pnllab : L("Объём", "Volume");
    put("dbVlm", vlm == null ? "—" : money(vlm));
    var note = document.getElementById("dbNote");
    if (note) note.textContent = on
      ? "Деньги на вашем счёте Hyperliquid, не у Totum."
      : "Подключите кошелёк, чтобы видеть счёт. Деньги остаются у вас.";
    ["asDep", "asWd", "asMove"].forEach(function (id) {
      var n = document.getElementById(id);
      if (n) n.hidden = !on;
    });
    var c = document.getElementById("asConnect");
    if (c) c.hidden = on;
    if ((document.body.dataset.app || "") === "assets") paintAssets();
  }
  function usdcIcon() {
    return '<span class="coin-ic db-ic" style="--h:210" data-letter="U">' + iconImg({ spot: true, base: "USDC", name: "USDC" }) + "</span>";
  }
  function paintBal() {
    var box = document.getElementById("asBal");
    if (!box) return;
    if (!document.body.classList.contains("connected")) {
      box.innerHTML = '<p class="as-empty">Подключите кошелёк — здесь будет баланс USDC.</p>';
      return;
    }
    var margin = metaNum("margin");
    var upnl = metaNum("upnl");
    var spotUsd = metaNum("spot");
    var upCls = upnl == null || upnl === 0 ? "" : (upnl > 0 ? "pos" : "neg");
    var rows = '<tr><td><div class="as-asset">' + usdcIcon() + "<b>USDC</b><small>фьючерсы</small></div></td>" +
      "<td>" + (textOf("accValue") || "—") + "</td>" +
      "<td>" + (margin == null ? "—" : money(margin)) + "</td>" +
      '<td class="as-pnl ' + upCls + '">' + (upnl == null ? "—" : money(upnl, true)) + "</td>" +
      "<td>" + (textOf("avail") || "—") + "</td>" +
      '<td><div class="as-links"><button type="button" data-desk="futures">Торговать</button><button type="button" data-act="deposit">Пополнить</button><button type="button" data-act="withdraw">Вывести</button></div></td></tr>';
    if (spotUsd > 0) {
      rows += '<tr><td><div class="as-asset">' + usdcIcon() + "<b>USDC</b><small>спот</small></div></td>" +
        "<td>" + money(spotUsd) + "</td><td>—</td><td>—</td><td>" + money(spotUsd) + "</td>" +
        '<td><div class="as-links"><button type="button" data-desk="trade">Торговать</button><button type="button" data-act="transfer">Перевод</button></div></td></tr>';
    }
    box.innerHTML = '<table class="as-table"><thead><tr><th>Актив</th><th>Баланс</th><th>Маржа</th><th>PnL</th><th>Доступно</th><th></th></tr></thead><tbody>' + rows + "</tbody></table>";
  }
  function paintPos() {
    var box = document.getElementById("asPos");
    if (!box) return;
    var rows = [].slice.call(document.querySelectorAll("#posBody tr[data-pos-coin]"));
    if (!rows.length) { box.innerHTML = '<p class="as-empty">' + L("Открытых позиций нет.", "No open positions.") + "</p>"; return; }
    box.innerHTML = '<table class="as-table"><thead><tr><th>Пара</th><th>Размер</th><th>PnL</th><th>Маржа</th><th></th></tr></thead><tbody>' +
      rows.map(function (tr) {
        var td = tr.children;
        return "<tr><td><b>" + esc(td[0] ? td[0].textContent.replace(/\s+/g, " ").trim() : "") + "</b></td><td>" +
          esc(td[1] ? td[1].textContent.trim() : "") + "</td><td>" +
          esc(td[4] ? td[4].textContent.trim() : "") + "</td><td>" +
          esc(td[8] ? td[8].textContent.trim() : "") + "</td><td><div class=\"as-links\"><button type=\"button\" data-go=\"" +
          esc(tr.getAttribute("data-pos-coin") || "") + "\">Торговать</button></div></td></tr>";
      }).join("") + "</tbody></table>";
  }
  function paintSpotHold() {
    var box = document.getElementById("asSpot");
    if (!box) return;
    var rows = [].slice.call(document.querySelectorAll("#spotBody tr")).filter(function (tr) {
      return tr.children.length > 4 && !tr.querySelector("[colspan]");
    });
    if (!rows.length) { box.innerHTML = '<p class="as-empty">На спот-счёте пусто. USDC переводится кнопкой «Перевод».</p>'; return; }
    box.innerHTML = '<table class="as-table"><thead><tr><th>Монета</th><th>Всего</th><th>Доступно</th><th>Стоимость</th></tr></thead><tbody>' +
      rows.map(function (tr) {
        var td = tr.children;
        return "<tr><td><b>" + esc(td[0].textContent.replace(/\s+/g, " ").trim()) + "</b></td><td>" +
          esc(td[1].textContent.trim()) + "</td><td>" + esc(td[2].textContent.trim()) + "</td><td>" +
          esc(td[4].textContent.trim()) + "</td></tr>";
      }).join("") + "</tbody></table>";
  }
  function paintAssets() {
    document.querySelectorAll(".as-tabs [data-as]").forEach(function (b) {
      b.classList.toggle("on", b.dataset.as === asTab);
    });
    ["bal", "pos", "spot"].forEach(function (name) {
      var n = document.getElementById(name === "bal" ? "asBal" : name === "pos" ? "asPos" : "asSpot");
      if (n) n.hidden = asTab !== name;
    });
    if (asTab === "bal") paintBal();
    else if (asTab === "pos") paintPos();
    else paintSpotHold();
  }

  function rowsFor() {
    var data = load();
    if (!data) return null;
    var list = view.tab === "spot" ? data.spots.slice()
      : view.tab === "tradfi" ? data.perps.filter(function (x) { return x.tradfi; })
      : view.tab === "gain" || view.tab === "loss" ? data.perps.slice()
      : data.perps.filter(function (x) { return !x.tradfi; });
    if (view.tab === "gain") list.sort(function (a, b) { return b.ch - a.ch; });
    if (view.tab === "loss") list.sort(function (a, b) { return a.ch - b.ch; });
    var q = view.q.trim().toLowerCase();
    if (q) list = list.filter(function (x) {
      return (x.label + " " + x.name + " " + x.base).toLowerCase().indexOf(q) >= 0;
    });
    return list;
  }

  function chTxt(n) {
    return (n >= 0 ? "+" : "−") + Math.abs(n * 100).toFixed(2) + "%";
  }
  function fundTxt(x) {
    if (x.spot || x.fund == null || !isFinite(x.fund)) return "—";
    var n = x.fund * 100;
    return (n >= 0 ? "+" : "−") + Math.abs(n).toFixed(4) + "%";
  }

  function cardRow(x) {
    var attr = x.spot ? "data-go-spot" : "data-go";
    return '<button type="button" class="db-card-row" ' + attr + '="' + esc(x.name) + '">' +
      '<span class="coin-ic db-ic" style="--h:' + hue(x.base) + '" data-letter="' + esc(markLetter(x)) + '">' + iconImg(x) + '</span>' +
      '<b>' + esc(x.label) + '</b>' +
      '<span class="px">' + px(x.mid) + '</span>' +
      (x.mid
        ? '<span class="' + (x.ch >= 0 ? "pos" : "neg") + '">' + chTxt(x.ch) + '</span>'
        : '<span class="px">—</span>') + '</button>';
  }

  function newest(perps) {
    var by = {};
    perps.forEach(function (x) {
      if (!x.dex) return;
      (by[x.dex] || (by[x.dex] = [])).push(x);
    });
    var scored = [];
    Object.keys(by).forEach(function (dex) {
      var arr = by[dex].slice().sort(function (a, b) { return a.ord - b.ord; });
      arr.forEach(function (x, i) {
        scored.push({ x: x, fromEnd: arr.length - 1 - i });
      });
    });
    scored.sort(function (a, b) { return a.fromEnd - b.fromEnd || b.x.vol - a.x.vol; });
    var out = [], seen = {};
    scored.forEach(function (s) {
      if (out.length >= 3 || seen[s.x.base] || s.fromEnd > 6) return;
      seen[s.x.base] = 1;
      out.push(s.x);
    });
    return out;
  }

  function paintCards() {
    var pop = document.getElementById("dbCardPop");
    var neu = document.getElementById("dbCardNew");
    var gain = document.getElementById("dbCardGain");
    if (!pop || !neu || !gain) return;
    var data = load();
    if (!data) return;
    var perps = data.perps.filter(function (x) { return x.mid > 0; });
    var popular = perps.filter(function (x) { return !x.tradfi; }).slice(0, 3);
    var fresh = newest(data.perps);
    var gainers = perps.filter(function (x) { return x.vol >= 10000; }).slice().sort(function (a, b) { return b.ch - a.ch; }).slice(0, 3);
    var sig = [popular, fresh, gainers].map(function (list) {
      return list.map(function (x) { return x.name + ":" + x.mid + ":" + x.ch.toFixed(4); }).join(",");
    }).join("|");
    if (sig && sig === paintCards.sig) return;
    paintCards.sig = sig;
    pop.innerHTML = popular.map(cardRow).join("") || '<p class="db-hot-empty">Рынки появятся через секунду.</p>';
    neu.innerHTML = fresh.map(cardRow).join("") || '<p class="db-hot-empty">Новых пар пока нет.</p>';
    gain.innerHTML = gainers.map(cardRow).join("") || '<p class="db-hot-empty">Рынки появятся через секунду.</p>';
  }

  function paintPages(pages, total) {
    var el = document.getElementById("dbPages");
    if (!el) return;
    if (!total || pages <= 1) { el.hidden = true; el.innerHTML = ""; el.dataset.html = ""; return; }
    el.hidden = false;
    var cur = view.page;
    var btns = ['<button type="button" data-page="prev"' + (cur === 0 ? " disabled" : "") + ' aria-label="Назад">‹</button>'];
    var from = Math.max(0, cur - 2);
    var to = Math.min(pages - 1, from + 4);
    from = Math.max(0, to - 4);
    var nums = [];
    if (from > 0) nums.push(0);
    for (var i = from; i <= to; i++) nums.push(i);
    if (to < pages - 1) nums.push(pages - 1);
    var prev = -1;
    nums.forEach(function (n) {
      if (prev >= 0 && n - prev > 1) btns.push('<span class="db-ellipsis">…</span>');
      btns.push('<button type="button" data-page="' + n + '"' + (n === cur ? ' class="on"' : "") + ">" + (n + 1) + "</button>");
      prev = n;
    });
    btns.push('<button type="button" data-page="next"' + (cur >= pages - 1 ? " disabled" : "") + ' aria-label="Дальше">›</button>');
    var html = btns.join("");
    if (el.dataset.html !== html) { el.dataset.html = html; el.innerHTML = html; }
  }

  function paintTable() {
    if (!bodyEl) return;
    board.querySelectorAll("[data-db]").forEach(function (b) {
      b.classList.toggle("on", b.dataset.db === view.tab);
    });
    if (tableEl) tableEl.classList.toggle("spot", view.tab === "spot");
    var list = rowsFor();
    var count = document.getElementById("dbCount");
    if (!list) {
      if (count) count.textContent = "";
      bodyEl.innerHTML = '<tr><td class="db-empty" colspan="6">Загружаем рынки…</td></tr>';
      paintPages(0, 0);
      return;
    }
    var pages = Math.max(1, Math.ceil(list.length / PAGE));
    if (view.page > pages - 1) view.page = pages - 1;
    if (view.page < 0) view.page = 0;
    var start = view.page * PAGE;
    var slice = list.slice(start, start + PAGE);
    if (count) count.textContent = list.length ? (start + 1) + "–" + (start + slice.length) + " из " + list.length : "";
    paintPages(pages, list.length);
    paintCards();
    if (!list.length) {
      bodyEl.dataset.names = "";
      bodyEl.innerHTML = '<tr><td class="db-empty" colspan="6">Ничего не найдено</td></tr>';
      return;
    }
    var names = slice.map(function (x) { return x.name; }).join(",");
    if (bodyEl.dataset.names === names && bodyEl.querySelector("tr")) {
      slice.forEach(function (x, i) {
        var tr = bodyEl.children[i];
        if (!tr) return;
        var cells = tr.children;
        if (cells[1]) cells[1].textContent = px(x.mid);
        if (cells[2]) { cells[2].textContent = chTxt(x.ch); cells[2].className = x.ch >= 0 ? "pos" : "neg"; }
        if (cells[3]) cells[3].textContent = vol(x.vol) || "—";
        if (cells[4]) {
          var fundCls = x.fund == null ? "" : x.fund >= 0 ? " pos" : " neg";
          cells[4].textContent = fundTxt(x);
          cells[4].className = "db-fund" + fundCls;
        }
      });
      return;
    }
    bodyEl.dataset.names = names;
    bodyEl.innerHTML = slice.map(function (x) {
      var attr = x.spot ? "data-go-spot" : "data-go";
      var fundCls = x.fund == null ? "" : x.fund >= 0 ? " pos" : " neg";
      return '<tr tabindex="0" ' + attr + '="' + esc(x.name) + '">' +
        '<td><div class="db-pair"><span class="coin-ic db-ic" style="--h:' + hue(x.base) + '" data-letter="' + esc(markLetter(x)) + '">' + iconImg(x) + '</span><b>' + esc(x.label) + '</b>' +
        (x.dex ? '<small>' + esc(x.dex) + '</small>' : '<small>' + esc(face(x.quote)) + '</small>') +
        '</div></td>' +
        '<td>' + px(x.mid) + '</td>' +
        '<td class="' + (x.ch >= 0 ? "pos" : "neg") + '">' + chTxt(x.ch) + '</td>' +
        '<td>' + (vol(x.vol) || "—") + '</td>' +
        '<td class="db-fund' + fundCls + '">' + fundTxt(x) + '</td>' +
        '<td class="db-go">Торговать</td></tr>';
    }).join("");
  }

  function paintHot() {
    var box = document.getElementById("dbHotList");
    if (!box) return;
    var data = load();
    if (!data) return;
    var list = data.perps.filter(function (x) { return !x.tradfi; }).slice(0, 5);
    var sig = list.map(function (x) { return x.name + "|" + x.mid + "|" + x.ch.toFixed(4); }).join(";");
    if (sig && sig === paintHot.sig) return;
    paintHot.sig = sig;
    if (!list.length) {
      box.innerHTML = '<p class="db-hot-empty">Рынки появятся через секунду.</p>';
      return;
    }
    box.innerHTML = list.map(function (x) {
      return '<button type="button" class="db-hot-row" data-go="' + esc(x.name) + '">' +
        '<span class="db-hot-name"><span class="coin-ic db-ic" style="--h:' + hue(x.base) + '" data-letter="' + esc(markLetter(x)) + '">' + iconImg(x) + '</span><b>' + esc(x.label) + '</b><small>' + esc(x.quote) + '</small></span>' +
        '<span class="px">' + px(x.mid) + '</span>' +
        '<span class="' + (x.ch >= 0 ? "pos" : "neg") + '">' + chTxt(x.ch) + '</span></button>';
    }).join("");
  }

  function syncLanding() {
    if (!wide()) return;
    var land = document.getElementById("landing");
    if (!land) return;
    var home = (document.body.dataset.app || "") === "home";
    if (land.hidden === !home) return;
    land.hidden = !home;
    if (!home && document.title.indexOf("Totum —") === 0) document.title = "Totum";
    if (home) window.scrollTo(0, 0);
  }

  function syncBoard() {
    var app = document.body.dataset.app || "";
    syncLanding();
    var show = wide() && (app === "markets" || app === "assets");
    board.hidden = !show;
    if (!show) return;
    paintAcc();
    if (app !== "assets") paintTable();
  }

  var land = document.getElementById("landing");
  if (land) land.addEventListener("click", function (e) {
    if (!wide()) return;
    var tool = e.target.closest("[data-ln-tool]");
    var open = e.target.closest("[data-open-term]");
    var coin = e.target.closest("[data-ln-coin]");
    if (!tool && !open && !coin) return;
    setTimeout(function () {
      if (tool) {
        go(tool.dataset.lnTool === "assets" ? "markets" : "futures");
        return;
      }
      if (open) { go("futures"); return; }
      var table = coin.closest("table");
      go(table && table.classList.contains("spot") ? "trade" : "futures");
    }, 0);
  });

  board.addEventListener("click", function (e) {
    var pageBtn = e.target.closest("[data-page]");
    if (pageBtn && board.contains(pageBtn)) {
      if (pageBtn.disabled) return;
      var v = pageBtn.dataset.page;
      if (v === "prev") view.page--;
      else if (v === "next") view.page++;
      else view.page = Number(v) || 0;
      paintTable();
      return;
    }
    var connect = e.target.closest("#asConnect");
    if (connect) {
      var btn = document.getElementById("btnConnect");
      if (btn) btn.click();
      return;
    }
    var tool = e.target.closest("[data-tool]");
    if (tool && board.contains(tool)) { openTool(tool.dataset.tool); return; }
    var desk = e.target.closest("[data-desk]");
    if (desk && board.contains(desk)) { go(desk.dataset.desk); return; }
    var as = e.target.closest("[data-as]");
    if (as && board.contains(as)) { asTab = as.dataset.as; paintAssets(); return; }
    var tab = e.target.closest("[data-db]");
    if (tab && board.contains(tab)) {
      view.tab = tab.dataset.db;
      view.page = 0;
      paintTable();
    }
  });
  board.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var row = e.target.closest("tr[data-go], tr[data-go-spot]");
    if (!row || !board.contains(row)) return;
    e.preventDefault();
    row.click();
  });
  board.addEventListener("error", function (e) { brokenIcon(e); }, true);
  var q = document.getElementById("dbQ");
  if (q) q.addEventListener("input", function () { view.q = q.value; view.page = 0; paintTable(); });

  new MutationObserver(function () {
    mark();
    var app = document.body.dataset.app;
    shutMenus();
    syncUrl(app);
    syncBoard();
    if (wide() && (app === "futures" || app === "trade")) {
      requestAnimationFrame(function () { window.dispatchEvent(new Event("resize")); });
    }
  }).observe(document.body, { attributes: true, attributeFilter: ["data-app"] });

  addEventListener("popstate", function () {
    if (!wide()) return;
    var trade = /\/trade\/?$/.test(location.pathname) || location.hash === "#trade";
    var want = trade ? "futures" : "home";
    if (document.body.dataset.app !== want) go(want);
  });

  var acc = document.getElementById("accValue");
  if (acc) new MutationObserver(paintAcc).observe(acc, { childList: true, characterData: true, subtree: true });
  var avail = document.getElementById("avail");
  if (avail) new MutationObserver(paintAcc).observe(avail, { childList: true, characterData: true, subtree: true });
  var accMeta = document.getElementById("accMeta");
  if (accMeta) new MutationObserver(paintAcc).observe(accMeta, { attributes: true, childList: true, characterData: true });
  new MutationObserver(function () { if (!board.hidden) paintAcc(); }).observe(document.body, { attributes: true, attributeFilter: ["class"] });

  mark();
  syncBoard();
  addEventListener("totum-ready", function () { fill(); syncBoard(); });
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    var ok = fill();
    if (!board.hidden) paintTable();
    if (ok || tries > 40) clearInterval(timer);
  }, 400);
  setInterval(function () {
    fill();
    if (!board.hidden && document.body.dataset.app !== "assets") paintTable();
  }, 4000);
  addEventListener("totum-lang", function () { paintAcc(); paintAssets(); });
  addEventListener("resize", function () { syncBoard(); });
})();
