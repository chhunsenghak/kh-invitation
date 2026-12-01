/* ============================================================
   Countdown: big gold dial for the days (the ring sweeps with the
   seconds), three small cards for hours / minutes / seconds,
   and the "Add to calendar" link.
   Data: config.date.iso (start), config.date.endIso (optional end)
   ============================================================ */
(function (U) {
  "use strict";
  var C = U.C;
  var $ = U.$;

  var date = C.date || {};
  var target = Date.parse(date.iso);
  var nums = { d: $("#cd-d"), h: $("#cd-h"), m: $("#cd-m"), s: $("#cd-s") };
  var sweep = $("#cd-sweep"); // gold arc: seconds left in this minute
  var orbit = $("#cd-orbit"); // bright dot riding on the end of the arc
  var timer = null;

  function setNum(node, text) {
    if (node.textContent === text) return;
    node.textContent = text;
    if (U.reduced) return;
    node.classList.remove("tick");
    void node.offsetWidth; // restart the flip animation
    node.classList.add("tick");
  }

  function tick() {
    var diff = target - Date.now();
    if (diff <= 0) {
      $("#countdown-grid").hidden = true;
      $("#countdown-done").hidden = false;
      clearInterval(timer);
      return;
    }
    var total = Math.floor(diff / 1000);
    var s = total % 60;
    setNum(nums.d, String(Math.floor(total / 86400)));
    setNum(nums.h, U.pad(Math.floor((total % 86400) / 3600)));
    setNum(nums.m, U.pad(Math.floor((total % 3600) / 60)));
    setNum(nums.s, U.pad(s));
    // arc length = seconds left (the circle has pathLength 60)
    sweep.style.strokeDasharray = (s || 60) + " 60";
    // the dot keeps turning the same way, one step per second (never jumps back)
    orbit.style.transform = "rotate(" + total * 6 + "deg)";
  }

  if (isNaN(target)) {
    $("#countdown-grid").hidden = true;
    $("#cal-link").hidden = true;
    return;
  }
  tick();
  timer = setInterval(tick, 1000);
  // from now on the arc and dot glide from second to second
  requestAnimationFrame(function () {
    $(".cd-dial").classList.add("is-live");
  });

  /* Google Calendar link */
  function gcal(iso) {
    return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  }
  var end = Date.parse(date.endIso) ? date.endIso : new Date(target + 4 * 3600e3).toISOString();
  var groom = (C.groom && C.groom.en) || "";
  var bride = (C.bride && C.bride.en) || "";
  $("#cal-link").href =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" + encodeURIComponent("Wedding · " + groom + " & " + bride) +
    "&dates=" + gcal(date.iso) + "/" + gcal(end) +
    "&location=" + encodeURIComponent((C.venue && C.venue.en) || "");
})(window.Invite);
