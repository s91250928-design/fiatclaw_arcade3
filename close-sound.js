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
  function buzz() {
    try { if (navigator.vibrate) navigator.vibrate([20, 70, 24]); } catch (e) {}
    var tg = window.Telegram && window.Telegram.WebApp;
    var h = tg && tg.HapticFeedback;
    if (!h) return;
    try { h.notificationOccurred("success"); } catch (e) {}
    try { h.impactOccurred("heavy"); } catch (e) {}
    setTimeout(function () {
      try { h.impactOccurred("medium"); } catch (e) {}
      try { if (navigator.vibrate) navigator.vibrate(18); } catch (e) {}
    }, 90);
  }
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
