/* ============================================================
   Opening the invitation (runs last):
   1. tap "បើកសំបុត្រ" → seal spins away, light bursts, doors part (≈2s)
   2. opening scene: gold curtains draw back, monogram (until intro.seconds)
   3. scene fades out, the first page animates in
   Tap anywhere on the scene (or "Skip") to go straight in.
   Data: config.intro = { scene: true, seconds: 5.5 }
   ============================================================ */
(function (U) {
  "use strict";
  var $ = U.$;
  var root = U.root;

  var cover = $("#cover");
  var openBtn = $("#open-btn");
  var scene = $("#scene");
  var intro = U.C.intro || {};
  var useScene = !U.reduced && intro.scene !== false;
  var sceneMs = Math.max(3, Number(intro.seconds) || 5.5) * 1000;
  var opened = false;
  var finished = false;
  var sceneTimer = null;

  U.stagger(cover);

  function finishIntro() {
    if (finished) return;
    finished = true;
    clearTimeout(sceneTimer);
    cover.classList.add("is-gone");
    cover.setAttribute("aria-hidden", "true");
    root.classList.remove("is-locked");
    root.classList.add("is-open");
    U.pager.start();
    if (useScene) {
      scene.classList.add("is-leaving");
      setTimeout(function () {
        scene.classList.remove("is-playing", "is-leaving");
      }, 1300);
    }
    $("#main").focus({ preventScroll: true });
  }

  function openInvitation() {
    if (opened) return;
    opened = true;
    cover.classList.add("is-opening");
    if (U.music) U.music.play();
    if (!useScene) {
      setTimeout(finishIntro, U.reduced ? 50 : 1900);
      return;
    }
    scene.classList.add("is-playing");
    setTimeout(function () {
      cover.classList.add("is-gone");
    }, 2000);
    sceneTimer = setTimeout(finishIntro, sceneMs);
  }

  /* "Back to start" (thank-you page): close the invitation and show the cover again,
     ready to be opened once more */
  function backToCover() {
    clearTimeout(sceneTimer);
    opened = false;
    finished = false;
    if (U.music) U.music.pause();
    scene.classList.remove("is-playing", "is-leaving");
    root.classList.remove("is-open");
    root.classList.add("is-locked");
    U.pager.stop();
    cover.classList.remove("is-opening", "is-gone"); // showing it again replays its entrance
    cover.classList.add("is-back");
    cover.removeAttribute("aria-hidden");
    openBtn.focus({ preventScroll: true });
  }

  var toStart = $("#to-start");
  if (toStart) toStart.addEventListener("click", backToCover);

  openBtn.addEventListener("click", openInvitation);
  scene.addEventListener("click", function () {
    if (opened) finishIntro();
  });
  openBtn.focus({ preventScroll: true });
})(window.Invite);
