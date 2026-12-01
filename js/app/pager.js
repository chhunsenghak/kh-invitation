/* ============================================================
   Full-screen pages: every section fills the screen.
   A short swipe (or one mouse-wheel turn, arrow key, or a tap on the
   dots at the side) slides the next page up over the current one.
   A page taller than the screen scrolls inside first; the swipe after
   reaching its end moves to the next page.

   Other files can listen for:  document "invite:page"  { index, id }
   ============================================================ */
(function (U) {
  "use strict";
  var doc = U.doc;
  var root = U.root;

  var main = U.$("#main");
  var pages = U.$$("#main > .section:not([hidden]), #main > .footer");
  var last = pages.length - 1;
  var ANIM = U.reduced ? 0 : 900; // must match --page-speed in css/parts/pager.css
  var SWIPE = 30; // px: a short swipe is enough to change page
  var cur = 0;
  var started = false;
  var changedAt = 0;
  var lastWheel = 0;
  var hideTimer = null;

  root.classList.add("pager");
  pages.forEach(function (p, i) {
    p.classList.add("page");
    p.style.zIndex = i + 1; // later pages slide in over earlier ones
    U.stagger(p);
  });

  /* ---------- dots on the right: where am I, jump to a page ---------- */
  var dots = U.el("nav", "pager-dots");
  dots.setAttribute("aria-label", "Pages");
  pages.forEach(function (p, i) {
    var b = U.el("button", "pager-dot");
    b.type = "button";
    var h = U.$("h2", p);
    b.setAttribute("aria-label", h ? h.textContent : "សូមអរគុណ");
    b.addEventListener("click", function () {
      go(i);
    });
    dots.appendChild(b);
  });
  main.appendChild(dots);

  /* "swipe up" arrow at the bottom of the first page */
  var hint = U.el("div", "pager-hint");
  hint.setAttribute("aria-hidden", "true");
  hint.appendChild(U.icon("i-chevron"));
  main.appendChild(hint);

  /* slim silk sbai frame (like the cover) that stays still while pages slide under it */
  var silk = U.el("div", "page-silk");
  silk.setAttribute("aria-hidden", "true");
  ["band page-silk__band--top", "band page-silk__band--bottom", "pearls page-silk__pearls--top",
    "pearls page-silk__pearls--bottom", "side page-silk__side--left", "side page-silk__side--right"].forEach(function (c) {
    silk.appendChild(U.el("div", "page-silk__" + c));
  });
  main.appendChild(silk);

  /* ---------- moving between pages ---------- */
  function atTop(p) {
    return p.scrollTop <= 1;
  }
  function atBottom(p) {
    return p.scrollTop + p.clientHeight >= p.scrollHeight - 1;
  }

  function paint(animate) {
    root.classList.toggle("pager-still", !animate);
    clearTimeout(hideTimer);
    pages.forEach(function (p, i) {
      p.style.transform = "";
      p.classList.toggle("is-past", i < cur);
      p.classList.toggle("is-current", i === cur);
      p.classList.toggle("is-future", i > cur);
      p.classList.remove("is-away");
      p.setAttribute("aria-hidden", String(i !== cur));
    });
    // replay the entrance of the page that arrives (not while the cover is still closed)
    if (started) pages[cur].classList.add("in");
    U.$$(".pager-dot", dots).forEach(function (d, i) {
      d.classList.toggle("is-active", i === cur);
      if (i === cur) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
    hint.classList.toggle("is-shown", cur === 0);
    // once the slide is over: hide the pages we can't see, reset their entrance
    hideTimer = setTimeout(function () {
      pages.forEach(function (p, i) {
        if (i === cur) return;
        p.classList.add("is-away");
        p.classList.remove("in");
      });
    }, ANIM + 50);
    doc.dispatchEvent(new CustomEvent("invite:page", { detail: { index: cur, id: pages[cur].id } }));
  }

  function go(i, instant) {
    i = Math.max(0, Math.min(last, i));
    if (i === cur && !instant) {
      paint(true); // snap back after a short drag
      return;
    }
    var from = cur;
    cur = i;
    // going down → start the new page at its top; going up → at its bottom
    var p = pages[cur];
    p.classList.remove("is-away");
    p.scrollTop = cur > from ? 0 : p.scrollHeight;
    changedAt = Date.now();
    paint(!instant);
  }

  function blocked() {
    return !started || root.classList.contains("is-locked");
  }

  /* ---------- touch: a short swipe flips the page ---------- */
  var t = null;
  main.addEventListener(
    "touchstart",
    function (e) {
      if (blocked() || e.touches.length > 1) return;
      var p = pages[cur];
      t = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        top: atTop(p),
        bottom: atBottom(p),
        mode: null,
        dy: 0,
      };
    },
    { passive: true }
  );
  main.addEventListener(
    "touchmove",
    function (e) {
      if (!t) return;
      var dx = e.touches[0].clientX - t.x;
      var dy = e.touches[0].clientY - t.y;
      if (!t.mode) {
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) t.mode = "side"; // gallery swipe etc.
        else if (Math.abs(dy) > 6) {
          var next = dy < 0 && t.bottom && cur < last;
          var prev = dy > 0 && t.top && cur > 0;
          t.mode = next || prev ? "page" : "scroll";
          t.dir = dy < 0 ? -1 : 1;
        }
      }
      if (t.mode !== "page") return;
      e.preventDefault();
      // keep to the direction the swipe started in
      dy = t.dir < 0 ? Math.min(dy, 0) : Math.max(dy, 0);
      t.dy = dy;
      // the next (or current) page follows the finger a little
      root.classList.add("pager-still");
      if (dy < 0) pages[cur + 1].style.transform = "translateY(calc(100% + " + dy + "px))";
      else pages[cur].style.transform = "translateY(" + dy + "px)";
      if (dy < 0) pages[cur + 1].classList.remove("is-away");
      else pages[cur - 1].classList.remove("is-away");
    },
    { passive: false }
  );
  function touchEnd() {
    if (!t) return;
    var mode = t.mode;
    var dy = t.dy;
    t = null;
    if (mode !== "page") return;
    root.classList.remove("pager-still");
    if (dy <= -SWIPE) go(cur + 1);
    else if (dy >= SWIPE) go(cur - 1);
    else go(cur); // too small: slide back
  }
  main.addEventListener("touchend", touchEnd);
  main.addEventListener("touchcancel", touchEnd);

  /* ---------- mouse wheel / trackpad ---------- */
  main.addEventListener(
    "wheel",
    function (e) {
      if (blocked() || Math.abs(e.deltaY) < 2) return;
      var now = Date.now();
      var gap = now - lastWheel;
      lastWheel = now;
      var sinceChange = now - changedAt;
      // still sliding, or the trackpad is still coasting from the last flick
      if (sinceChange < ANIM || (sinceChange < 1600 && gap < 160)) {
        e.preventDefault();
        return;
      }
      var p = pages[cur];
      var down = e.deltaY > 0;
      if (down ? atBottom(p) && cur < last : atTop(p) && cur > 0) {
        e.preventDefault();
        go(cur + (down ? 1 : -1));
      }
    },
    { passive: false }
  );

  /* ---------- keyboard ---------- */
  doc.addEventListener("keydown", function (e) {
    if (blocked() || e.altKey || e.ctrlKey || e.metaKey) return;
    var p = pages[cur];
    var tag = (e.target.tagName || "").toLowerCase();
    var typing = tag === "input" || tag === "textarea" || tag === "select";
    var down = e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !typing && tag !== "button");
    var up = e.key === "ArrowUp" || e.key === "PageUp";
    if (down && atBottom(p) && cur < last) {
      e.preventDefault();
      go(cur + 1);
    } else if (up && atTop(p) && cur > 0) {
      e.preventDefault();
      go(cur - 1);
    } else if (e.key === "Home" && !typing) {
      go(0);
    } else if (e.key === "End" && !typing) {
      go(last);
    }
  });

  // keyboard focus moving into another page (Tab): show that page
  main.addEventListener("focusin", function (e) {
    var p = e.target.closest && e.target.closest(".page");
    var i = pages.indexOf(p);
    if (started && i > -1 && i !== cur) go(i, true);
  });
  // the page column itself never scrolls (only the page inside it)
  main.addEventListener("scroll", function () {
    main.scrollTop = 0;
  });

  // first page, set instantly (still behind the cover)
  go(0, true);

  /* intro.js calls start() when the cover has opened, stop() when "Back to start" closes it */
  U.pager = {
    start: function () {
      started = true;
      go(0, true);
    },
    stop: function () {
      started = false;
      go(0, true);
      pages.forEach(function (p) {
        p.classList.remove("in"); // the entrance plays again on the next open
      });
    },
    go: go,
  };
})(window.Invite);
