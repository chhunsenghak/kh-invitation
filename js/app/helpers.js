/* ============================================================
   Shared helpers used by every other file in js/app/.
   Everything is kept on one object: window.Invite (short name "U").
   ============================================================ */
(function () {
  "use strict";

  var doc = document;
  var SVGNS = "http://www.w3.org/2000/svg";
  var C = window.WEDDING || {};

  function $(sel, ctx) {
    return (ctx || doc).querySelector(sel);
  }
  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel));
  }
  // new element with an optional class and text
  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  // <svg><use href="#id"></svg> for an icon from the sprite in index.html
  function icon(id, cls) {
    var s = doc.createElementNS(SVGNS, "svg");
    s.setAttribute("class", cls || "ico");
    s.setAttribute("aria-hidden", "true");
    var u = doc.createElementNS(SVGNS, "use");
    u.setAttribute("href", "#" + id);
    s.appendChild(u);
    return s;
  }
  // read "date.kh" style paths from the config
  function get(path) {
    return path.split(".").reduce(function (o, k) {
      return o == null ? undefined : o[k];
    }, C);
  }
  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }
  function rand(a, b) {
    return a + Math.random() * (b - a);
  }

  // swipe left/right on an element
  function swipe(target, onLeft, onRight) {
    var x0 = null;
    var y0 = null;
    target.addEventListener("pointerdown", function (e) {
      x0 = e.clientX;
      y0 = e.clientY;
    });
    target.addEventListener("pointerup", function (e) {
      if (x0 == null) return;
      var dx = e.clientX - x0;
      var dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        (dx < 0 ? onLeft : onRight)();
      }
    });
    target.addEventListener("pointercancel", function () {
      x0 = null;
    });
  }

  // items marked .rise inside scope appear one after another (--i = order)
  function stagger(scope) {
    $$(".rise", scope).forEach(function (n, i) {
      n.style.setProperty("--i", Math.min(i, 10));
    });
  }

  window.Invite = {
    C: C,
    doc: doc,
    root: doc.documentElement,
    SVGNS: SVGNS,
    reduced:
      !!window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    // placeholder colours for photos that are missing
    TONES: ["#A97F30", "#8A6420", "#B8923F", "#6B4A1C", "#C9A24B", "#7A5418"],
    $: $,
    $$: $$,
    el: el,
    icon: icon,
    get: get,
    pad: pad,
    rand: rand,
    swipe: swipe,
    stagger: stagger,
  };
})();
