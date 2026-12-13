(function () {
  var prev = null;
  var audio;
  var SRC = "sounds/ok.mp3?v=1796798000";
  var last = 0;
  var live = false;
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
    var h = window.Telegram && Telegram.WebApp && Telegram.WebApp.HapticFeedback;
    if (!h) return;
    try { h.impactOccurred("medium"); } catch (e) {}
    setTimeout(function () {
      try { h.impactOccurred("soft"); } catch (e) {}
    }, 90);
  }
  function play() {
    var now = Date.now();
    if (now - last < 450) return;
    if (!on()) return;
    last = now;
    live = true;
    buzz();
    try {
      var a = clip();
      a.volume = 0.7;
      a.currentTime = 0;
      var p = a.play();
      if (p) p.catch(function () {});
    } catch (e) {}
  }
  window.totumOk = play;
  document.addEventListener("pointerdown", function () {
    try {
      var a = clip();
      a.volume = 0;
      var p = a.play();
      var done = function () { try { if (live) { a.volume = 0.7; return; } a.pause(); a.currentTime = 0; a.volume = 0.7; } catch (e) {} };
      if (p) p.then(done).catch(function () {});
      else done();
    } catch (e) {}
  }, { once: true });
  window.totumOnPositions = function (rows) {
    var now = Object.create(null);
    (rows || []).forEach(function (r) {
      var coin = r && r.coin;
      var sz = Number(r && r.szi);
      if (!coin || !sz) return;
      now[coin] = sz;
    });
    if (prev) {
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
