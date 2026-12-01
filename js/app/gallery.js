/* ============================================================
   Photo gallery (auto-plays while its page is on screen)
   + full-screen photo viewer (lightbox). Photos: config.photos
   ============================================================ */
(function (U) {
  "use strict";
  var el = U.el;
  var $ = U.$;

  /* photo node: the image over a coloured placeholder (shown if the file is missing) */
  function photoNode(src, i, cls, label) {
    var wrap = el("div", cls);
    wrap.style.setProperty("--tone", U.TONES[i % U.TONES.length]);
    var ph = el("span", "ph");
    ph.appendChild(U.icon("i-camera"));
    ph.appendChild(el("span", null, label));
    wrap.appendChild(ph);
    if (src) {
      var img = el("img");
      img.alt = "Pre-wedding photo " + (i + 1);
      img.decoding = "async";
      img.loading = i === 0 ? "eager" : "lazy";
      img.onerror = function () {
        img.remove();
      };
      img.src = src;
      wrap.appendChild(img);
    }
    return wrap;
  }

  /* ---------- gallery ---------- */
  var photos = U.C.photos && U.C.photos.length ? U.C.photos : ["", "", ""];
  var slidesBox = $("#slides");
  var thumbsBox = $("#thumbs");
  var countEl = $("#count");
  var slides = [];
  var thumbs = [];
  var current = 0;
  var autoTimer = null;
  var galleryVisible = false;

  photos.forEach(function (src, i) {
    var s = photoNode(src, i, "slide", "[Photo " + (i + 1) + "]");
    slidesBox.appendChild(s);
    slides.push(s);

    var t = el("button", "thumb");
    t.type = "button";
    t.setAttribute("aria-label", "Show photo " + (i + 1));
    t.style.setProperty("--tone", U.TONES[i % U.TONES.length]);
    t.appendChild(el("span", "ph", String(i + 1)));
    if (src) {
      var ti = el("img");
      ti.alt = "";
      ti.loading = "lazy";
      ti.onerror = function () {
        ti.remove();
      };
      ti.src = src;
      t.appendChild(ti);
    }
    t.addEventListener("click", function () {
      show(i);
      restartAuto();
    });
    thumbsBox.appendChild(t);
    thumbs.push(t);
  });
  thumbsBox.style.gridTemplateColumns = "repeat(" + Math.min(photos.length, 6) + ", minmax(0, 1fr))";

  function show(i) {
    current = (i + photos.length) % photos.length;
    slides.forEach(function (s, k) {
      s.classList.toggle("is-active", k === current);
    });
    thumbs.forEach(function (t, k) {
      t.classList.toggle("is-active", k === current);
      t.setAttribute("aria-current", k === current ? "true" : "false");
    });
    countEl.textContent = current + 1 + " / " + photos.length;
  }
  function restartAuto() {
    clearInterval(autoTimer);
    if (U.reduced || photos.length < 2) return;
    autoTimer = setInterval(function () {
      if (galleryVisible && lightbox.hidden && !U.doc.hidden) show(current + 1);
    }, 4500);
  }
  show(0);
  restartAuto();

  // only auto-play while the gallery page is the one on screen (see pager.js)
  U.doc.addEventListener("invite:page", function (e) {
    galleryVisible = e.detail.id === "gallery";
  });

  $("#prev").addEventListener("click", function () {
    show(current - 1);
    restartAuto();
  });
  $("#next").addEventListener("click", function () {
    show(current + 1);
    restartAuto();
  });
  var stageOpen = $("#stage-open");
  U.swipe(
    stageOpen,
    function () {
      show(current + 1);
      restartAuto();
    },
    function () {
      show(current - 1);
      restartAuto();
    }
  );
  stageOpen.addEventListener("click", function () {
    openLightbox(current);
  });

  /* ---------- lightbox ---------- */
  var lightbox = $("#lightbox");
  var lbStage = $("#lb-stage");
  var lbCount = $("#lb-count");
  var lbIndex = 0;
  var lastFocus = null;

  function lbShow(i) {
    lbIndex = (i + photos.length) % photos.length;
    lbStage.textContent = "";
    lbStage.appendChild(photoNode(photos[lbIndex], lbIndex, "lb-photo", "[Photo " + (lbIndex + 1) + "]"));
    lbCount.textContent = lbIndex + 1 + " / " + photos.length;
  }
  function openLightbox(i) {
    lastFocus = U.doc.activeElement;
    lbShow(i);
    lightbox.hidden = false;
    U.root.classList.add("is-locked");
    requestAnimationFrame(function () {
      lightbox.classList.add("is-open");
    });
    $("#lb-close").focus();
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    U.root.classList.remove("is-locked");
    show(lbIndex);
    setTimeout(function () {
      lightbox.hidden = true;
    }, U.reduced ? 0 : 350);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $("#lb-close").addEventListener("click", closeLightbox);
  $("#lb-prev").addEventListener("click", function () {
    lbShow(lbIndex - 1);
  });
  $("#lb-next").addEventListener("click", function () {
    lbShow(lbIndex + 1);
  });
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  U.swipe(
    lbStage,
    function () {
      lbShow(lbIndex + 1);
    },
    function () {
      lbShow(lbIndex - 1);
    }
  );
  U.doc.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") lbShow(lbIndex - 1);
    else if (e.key === "ArrowRight") lbShow(lbIndex + 1);
    else if (e.key === "Tab") {
      // keep focus inside the viewer
      var f = U.$$("button", lightbox);
      var first = f[0];
      var last = f[f.length - 1];
      if (e.shiftKey && U.doc.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && U.doc.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})(window.Invite);
