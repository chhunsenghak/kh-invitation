/* ============================================================
   Decorations: falling flowers, gold dust, sparkles, gold chains.
   ============================================================ */
(function (U) {
  "use strict";
  var C = U.C;
  var el = U.el;
  var rand = U.rand;

  /* falling flowers: jasmine, rumduol, petals, gold sparks */
  function makePetals(box, n) {
    if (!box || U.reduced) return;
    for (var i = 0; i < n; i++) {
      var p = el("span", "petal");
      var kind = Math.random();
      p.style.setProperty("--x", rand(0, 94).toFixed(1) + "%");
      p.style.setProperty("--d", rand(9, 16).toFixed(1) + "s");
      p.style.setProperty("--delay", "-" + rand(0, 16).toFixed(1) + "s");
      p.style.setProperty("--sw", rand(1.8, 3.6).toFixed(1) + "s");
      if (kind < 0.32) {
        p.style.setProperty("--s", rand(12, 18).toFixed(0) + "px");
        p.appendChild(U.icon("i-jasmine", "petal__svg"));
      } else if (kind < 0.5) {
        p.style.setProperty("--s", rand(14, 20).toFixed(0) + "px");
        p.appendChild(U.icon("i-rumduol", "petal__svg"));
      } else if (kind < 0.85) {
        p.style.setProperty("--s", rand(8, 14).toFixed(0) + "px");
        p.appendChild(el("i"));
      } else {
        p.style.setProperty("--s", rand(7, 11).toFixed(0) + "px");
        p.appendChild(U.icon("i-spark", "petal__spark"));
      }
      box.appendChild(p);
    }
  }

  /* gold dust falling in the opening scene */
  function makeDust(box, n) {
    if (!box || U.reduced) return;
    for (var i = 0; i < n; i++) {
      var d = el("span", "dust");
      d.style.setProperty("--x", rand(0, 98).toFixed(1) + "%");
      d.style.setProperty("--s", rand(3, 8).toFixed(0) + "px");
      d.style.setProperty("--d", rand(4, 8).toFixed(1) + "s");
      d.style.setProperty("--delay", "-" + rand(0, 8).toFixed(1) + "s");
      box.appendChild(d);
    }
  }

  /* twinkling gold stars inside any .sparkles box */
  function makeSparkles(box, n) {
    if (!box || U.reduced) return;
    for (var i = 0; i < n; i++) {
      var s = U.icon("i-spark", "sparkle");
      s.style.setProperty("--x", rand(6, 92).toFixed(1) + "%");
      s.style.setProperty("--y", rand(6, 90).toFixed(1) + "%");
      s.style.setProperty("--s", rand(6, 13).toFixed(0) + "px");
      s.style.setProperty("--d", rand(2.4, 4.5).toFixed(1) + "s");
      s.style.setProperty("--delay", rand(0, 4).toFixed(1) + "s");
      box.appendChild(s);
    }
  }

  /* hanging gold chains: data-garland="len,len,..." (px per strand) */
  function makeGarland(box) {
    var lens = String(box.getAttribute("data-garland") || "")
      .split(",")
      .map(Number)
      .filter(Boolean);
    var n = lens.length;
    if (!n) return;
    var xs = lens.map(function (_, i) {
      return ((i + 0.5) / n) * 100;
    });

    // gold rope swagging between the strand tops
    var rope = U.doc.createElementNS(U.SVGNS, "svg");
    rope.setAttribute("class", "garland__rope");
    rope.setAttribute("viewBox", "0 0 100 18");
    rope.setAttribute("preserveAspectRatio", "none");
    var pts = [0].concat(xs, [100]);
    var d = "M0 2";
    for (var i = 1; i < pts.length; i++) {
      d += " Q" + ((pts[i - 1] + pts[i]) / 2).toFixed(2) + " 15 " + pts[i].toFixed(2) + " 2";
    }
    var path = U.doc.createElementNS(U.SVGNS, "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#D9B661");
    path.setAttribute("stroke-width", "1.2");
    path.setAttribute("vector-effect", "non-scaling-stroke");
    rope.appendChild(path);
    box.appendChild(rope);

    lens.forEach(function (len, idx) {
      box.appendChild(buildStrand(xs[idx], len, 2));
    });
  }

  function buildStrand(xPercent, len, top) {
    var s = el("div", "strand");
    s.style.left = xPercent + "%";
    s.style.top = top + "px";
    s.style.setProperty("--len", len + "px");
    s.style.setProperty("--dur", rand(3.2, 5.2).toFixed(1) + "s");
    s.style.setProperty("--delay", "-" + rand(0, 5).toFixed(1) + "s");
    // gold chain: beads, with a small kbach flower every third link
    var steps = Math.max(1, Math.floor(len / 10));
    for (var k = 0; k < steps; k++) {
      var y = 5 + k * 10;
      if (k % 3 === 2) {
        var f = U.icon("i-kflower", "strand__f");
        f.style.top = y + "px";
        f.style.setProperty("--sz", "11px");
        s.appendChild(f);
      } else {
        var bead = el("span", "strand__bead");
        bead.style.top = y + "px";
        s.appendChild(bead);
      }
    }
    var end = U.icon("i-kdrop", "strand__end");
    end.style.top = len + "px";
    s.appendChild(end);
    return s;
  }

  makePetals(U.$(".cover > .petals"), 16);
  makePetals(U.$(".petal-rain"), 14);
  makeDust(U.$(".scene__dust"), 30);
  U.$$(".sparkles").forEach(function (b) {
    makeSparkles(b, 10);
  });
  U.$$("[data-garland]").forEach(makeGarland);
})(window.Invite);
