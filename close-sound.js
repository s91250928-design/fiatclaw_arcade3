(function () {
  var prev = null;
  var audio;
  var SRC = "sounds/ok.mp3?v=1796799000";
  var last = 0;
  function on() {
    try {
      var s = JSON.parse(localStorage.getItem("totum.settings") || "{}");
      return s.sound !== false;
    } catch (e) { return true; }
  }
  function clip() {
    audio = audio || new Audio(SRC);
    return audio;
  }
  function rawHaptic(style) {
    var params = { type: "impact", impact_style: style || "medium" };
    var data = JSON.stringify(params);
    var ev = "web_app_trigger_haptic_feedback";
    try { if (window.TelegramWebviewProxy) TelegramWebviewProxy.postEvent(ev, data); } catch (e) {}
    try { if (window.TelegramWebviewProxyProto) TelegramWebviewProxyProto.postEvent(ev, data); } catch (e) {}
    try {
      var hs = window.webkit && window.webkit.messageHandlers;
      if (hs) {
        ["performAction", "telegramWebview", "TelegramWebview"].forEach(function (name) {
          var h = hs[name];
          if (!h || !h.postMessage) return;
          try { h.postMessage({ eventType: ev, eventData: params }); } catch (e) {}
          try { h.postMessage(JSON.stringify({ eventType: ev, eventData: params })); } catch (e2) {}
        });
      }
    } catch (e) {}
    try {
      var api = window.Telegram && Telegram.WebApp && Telegram.WebApp.HapticFeedback;
      if (api) api.impactOccurred(style || "medium");
    } catch (e) {}
    try { if (navigator.vibrate) navigator.vibrate(style === "light" ? 12 : [16, 36, 18]); } catch (e) {}
  }
  function buzz() { rawHaptic("medium"); }
  function play() {
    var now = Date.now();
    if (now - last < 450) return;
    if (!on()) return;
    last = now;
    buzz();
    try {
      var a = clip();
      a.volume = 0.7;
      a.currentTime = 0;
      var p = a.play();
      if (p) p.catch(function () {});
    } catch (e) {}
  }
  var booted = Date.now();
  window.totumOk = play;
  document.addEventListener("pointerdown", function (e) {
    var b = e.target && e.target.closest && e.target.closest("#btnBuy,#btnSell,#btnEnable,.az-acts button,.az-ico");
    if (b) rawHaptic("light");
  }, true);
  window.totumOnPositions = function (rows) {
    var now = Object.create(null);
    (rows || []).forEach(function (r) {
      var coin = r && r.coin;
      var sz = Number(r && r.szi);
      if (!coin || !sz) return;
      now[coin] = sz;
    });
    if (prev) {
      if (Date.now() - booted < 3000) {
        prev = now;
        return;
      }
      var closed = false;
      for (var c in prev) {
        var was = prev[c], got = now[c] || 0;
        if (!got || Math.sign(got) !== Math.sign(was) || Math.abs(got) < Math.abs(was) - 1e-8) closed = true;
      }
      if (closed) play();
    }
    prev = now;
  };
})();
