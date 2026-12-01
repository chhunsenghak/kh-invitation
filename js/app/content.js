/* ============================================================
   Text from js/config.js: names, dates, guest name,
   parents, couple monogram.
   ============================================================ */
(function (U) {
  "use strict";
  var C = U.C;

  /* any element with data-field="date.kh" gets that value from the config */
  U.$$("[data-field]").forEach(function (n) {
    var v = U.get(n.getAttribute("data-field"));
    if (v != null) n.textContent = v;
  });

  /* guest name from the link: ?to=Name */
  var params = new URLSearchParams(window.location.search);
  var guest = (params.get("to") || "").trim().slice(0, 80);
  U.$$("[data-guest]").forEach(function (n) {
    n.textContent = guest || C.defaultGuest || "ភ្ញៀវកិត្តិយស";
  });
  if (guest) U.$("#guest-line").hidden = false;

  /* parents */
  function fillParents(id, list) {
    var box = U.$(id);
    (list || []).forEach(function (name) {
      box.appendChild(U.el("p", null, name));
    });
  }
  fillParents("#parents-groom", C.parents && C.parents.groom);
  fillParents("#parents-bride", C.parents && C.parents.bride);

  /* couple monogram (first letter of each given name, or config.monogram) */
  function initialOf(name) {
    var word = String(name || "").trim().split(/\s+/).pop() || "";
    return Array.from(word)[0] || "";
  }
  var mono = C.monogram || {};
  U.$$('[data-mono="left"]').forEach(function (n) {
    n.textContent = mono.left || initialOf(C.groom && C.groom.kh);
  });
  U.$$('[data-mono="right"]').forEach(function (n) {
    n.textContent = mono.right || initialOf(C.bride && C.bride.kh);
  });
})(window.Invite);
