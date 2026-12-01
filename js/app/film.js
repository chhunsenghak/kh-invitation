/* ============================================================
   Pre-wedding film: your own video file, loaded only when Play is tapped.
   The box takes the video's shape (tall for a phone video) before Play.
   Data: config.video (src, poster)
   ============================================================ */
(function (U) {
  "use strict";
  var el = U.el;
  var $ = U.$;

  var video = U.C.video || {};
  var box = $("#video");

  if (video.poster) {
    var probe = new Image();
    probe.onload = function () {
      $("#video-poster").style.backgroundImage = 'url("' + video.poster + '")';
    };
    probe.src = video.poster;
  }

  // read only the video's size (not the whole file) so the poster box has its shape
  var probeVid = el("video");
  probeVid.preload = "metadata";
  probeVid.muted = true;
  probeVid.addEventListener("loadedmetadata", function () {
    box.classList.toggle("is-portrait", probeVid.videoHeight > probeVid.videoWidth);
    probeVid.removeAttribute("src");
    probeVid.load(); // stop downloading
  });
  probeVid.src = video.src;

  $("#play-btn").addEventListener("click", function () {
    var v = el("video");
    v.src = video.src;
    v.controls = true;
    v.autoplay = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    if (video.poster) v.poster = video.poster;
    box.appendChild(v);
    var p = v.play();
    if (p && p.catch) p.catch(function () {}); // the controls are there if autoplay is blocked
    if (U.music) U.music.pause();
  });

  // leaving the film page pauses the video
  U.doc.addEventListener("invite:page", function (e) {
    var v = $("#video video");
    if (v && e.detail.id !== "film") v.pause();
  });
})(window.Invite);
