/* ============================================================
   Contacts (call buttons).
   Data: config.contacts
   ============================================================ */
(function (U) {
  "use strict";
  var C = U.C;
  var el = U.el;
  var $ = U.$;

  /* ---------- contacts ---------- */
  var contactsBox = $("#contacts");
  (C.contacts || []).forEach(function (c) {
    var col = el("div", "contact");
    // "ខាងកូនកំលោះ · Groom’s side" → Khmer line + English line
    var side = String(c.side || "").split(" · ");
    col.appendChild(el("p", "contact__side", side[0]));
    if (side[1]) {
      var sideEn = el("p", "contact__side-en", side[1]);
      sideEn.lang = "en";
      col.appendChild(sideEn);
    }
    if (c.name) col.appendChild(el("p", "contact__name", c.name));
    col.appendChild(el("p", "contact__phone", c.phone));
    var digits = String(c.phone || "").replace(/[^\d+]/g, "");
    if (digits.charAt(0) === "0") digits = "+855" + digits.slice(1);
    var call = el("a", "call-pill");
    call.href = digits ? "tel:" + digits : "#contact";
    call.appendChild(U.icon("i-phone"));
    call.appendChild(el("span", null, "ហៅ · Call"));
    call.setAttribute("aria-label", "ហៅ · Call " + (c.name || c.side));
    col.appendChild(call);
    contactsBox.appendChild(col);
  });
})(window.Invite);
