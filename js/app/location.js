/* ============================================================
   Location: Google map + "Open map" link.
   The map only moves after a tap ("Tap to move"), so a swipe on it
   still turns the page; "Done" (or leaving the page) locks it again.
   Data: config.venue
   ============================================================ */
(function (U) {
  "use strict";
  var $ = U.$;

  var venue = U.C.venue || {};
  var q = encodeURIComponent(venue.mapQuery || "Phnom Penh");
  $("#map").src = "https://www.google.com/maps?q=" + q + "&output=embed";
  $("#map-link").href = venue.mapLink || "https://www.google.com/maps/search/?api=1&query=" + q;

  var frame = $("#map-frame");
  var done = $("#map-done");
  function setLive(on) {
    frame.classList.toggle("is-live", on);
    done.hidden = !on;
    $("#map").tabIndex = on ? 0 : -1;
  }
  $("#map-lock").addEventListener("click", function () {
    setLive(true);
  });
  done.addEventListener("click", function () {
    setLive(false);
  });
  U.doc.addEventListener("invite:page", function (e) {
    if (e.detail.id !== "location") setLive(false);
  });
})(window.Invite);
