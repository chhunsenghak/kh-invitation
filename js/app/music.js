/* ============================================================
   Background music (config.music) with the round play/pause button.
   Other files can call U.music.play() / U.music.pause().
   ============================================================ */
(function (U) {
  "use strict";
  var audio = U.$("#bgm");
  var btn = U.$("#music-btn");
  var wantMusic = false;

  function setPlaying(on) {
    btn.classList.toggle("is-playing", on);
    btn.setAttribute("aria-pressed", String(on));
    btn.setAttribute("aria-label", on ? "Pause music" : "Play music");
  }
  function play() {
    if (!U.C.music) return;
    wantMusic = true;
    var p = audio.play();
    if (p && p.catch)
      p.catch(function () {
        setPlaying(false);
      });
  }
  function pause() {
    wantMusic = false;
    audio.pause();
  }
  U.music = { play: play, pause: pause };

  if (!U.C.music) {
    btn.hidden = true;
    return;
  }
  audio.src = U.C.music;
  audio.addEventListener("play", function () {
    setPlaying(true);
  });
  audio.addEventListener("pause", function () {
    setPlaying(false);
  });
  audio.addEventListener("error", function () {
    btn.hidden = true;
  });
  btn.addEventListener("click", function () {
    audio.paused ? play() : pause();
  });
  // pause when the guest switches app, resume when they come back
  U.doc.addEventListener("visibilitychange", function () {
    if (U.doc.hidden) audio.pause();
    else if (wantMusic) audio.play().catch(function () {});
  });
})(window.Invite);
