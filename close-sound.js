(function () {
  var prev = null;
  var audio;
  var SRC = "sounds/close.wav?v=1796281000";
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
  function play() {
    if (!on()) return;
    try {
      var a = clip();
      a.volume = 0.7;
      a.currentTime = 0;
      var p = a.play();
      if (p) p.catch(function () {});
    } catch (e) {}
  }
  document.addEventListener("pointerdown", function () {
    try {
      var a = clip();
      a.volume = 0;
      var p = a.play();
      if (p) p.then(function () { a.pause(); a.currentTime = 0; a.volume = 0.7; }).catch(function () {});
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
      for (var c in prev) if (!now[c]) closed = true;
      if (closed) play();
    }
    prev = now;
  };
})();
