/* ============================================================
   Wedding program: one tab per day, tap a ceremony to open its details.
   Data: config.program = [{ day, dayEn, date, dateEn, items: [...] }, ...]
   ============================================================ */
(function (U) {
  "use strict";
  var el = U.el;

  var progDays = U.C.program || [];

  var timelineHost = U.$("#timeline");
  var progWrap = el("div", "pg-days");
  timelineHost.parentNode.replaceChild(progWrap, timelineHost);

  var dayTabs = null;
  var dayPanels = [];
  var detailUid = 0;
  if (progDays.length > 1) {
    dayTabs = el("div", "day-tabs rise");
    dayTabs.setAttribute("role", "tablist");
    dayTabs.setAttribute("aria-label", "Wedding days");
    progWrap.appendChild(dayTabs);
  }

  function buildCeremony(p, k) {
    var li = el("li", "pg rise");
    li.style.setProperty("--k", k);
    var ic = el("span", "pg__icon");
    var iconName = p.icon || "lotus-sm";
    // the lotus is a wide shape: give it a wider box so it isn't tiny
    ic.appendChild(U.icon("i-" + iconName, iconName.indexOf("lotus") === 0 ? "ico ico--wide" : "ico"));
    li.appendChild(ic);

    var card = el("div", "pg__card");
    var head = el("button", "pg__head");
    head.type = "button";
    head.appendChild(el("span", "pg__time", p.time));
    head.appendChild(el("span", "pg__kh", p.kh));
    var en = el("span", "pg__en", p.en);
    en.lang = "en";
    head.appendChild(en);
    card.appendChild(head);

    if (p.about || p.aboutEn) {
      var chev = el("span", "pg__chev");
      chev.appendChild(U.icon("i-chevron"));
      head.appendChild(chev);
      var det = el("div", "pg__detail");
      det.id = "pg-detail-" + detailUid++;
      var inner = el("div", "pg__detail-in");
      if (p.about) inner.appendChild(el("p", "pg__about", p.about));
      if (p.aboutEn) {
        var ae = el("p", "pg__about-en", p.aboutEn);
        ae.lang = "en";
        inner.appendChild(ae);
      }
      det.appendChild(inner);
      card.appendChild(det);
      head.setAttribute("aria-expanded", "false");
      head.setAttribute("aria-controls", det.id);
      head.addEventListener("click", function () {
        var open = !li.classList.contains("is-open");
        li.classList.toggle("is-open", open);
        head.setAttribute("aria-expanded", String(open));
      });
    } else {
      head.disabled = true;
    }
    li.appendChild(card);
    return li;
  }

  function showDay(d, animate) {
    dayPanels.forEach(function (panel, k) {
      panel.hidden = k !== d;
    });
    if (dayTabs) {
      U.$$(".day-tab", dayTabs).forEach(function (t, k) {
        t.classList.toggle("is-active", k === d);
        t.setAttribute("aria-selected", String(k === d));
        t.tabIndex = k === d ? 0 : -1;
      });
    }
    if (animate && !U.reduced) {
      var panel = dayPanels[d];
      panel.classList.remove("is-entering");
      void panel.offsetWidth; // restart the entrance animation
      panel.classList.add("is-entering");
    }
  }

  progDays.forEach(function (day, d) {
    var panel = el("div", "day-panel");
    panel.id = "day-panel-" + d;
    if (day.date || day.dateEn) {
      var dt = el("p", "day-date", day.date || "");
      if (day.dateEn) {
        var dten = el("span", null, day.dateEn);
        dten.lang = "en";
        dt.appendChild(dten);
      }
      panel.appendChild(dt);
    }
    var ol = el("ol", "timeline");
    (day.items || []).forEach(function (p, k) {
      ol.appendChild(buildCeremony(p, k));
    });
    panel.appendChild(ol);

    if (dayTabs) {
      var tab = el("button", "day-tab");
      tab.type = "button";
      tab.id = "day-tab-" + d;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      tab.appendChild(el("span", "day-tab__kh", day.day || "ថ្ងៃទី" + (d + 1)));
      if (day.dayEn) tab.setAttribute("aria-label", day.day + " · " + day.dayEn);
      tab.addEventListener("click", function () {
        showDay(d, true);
      });
      tab.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        var next = (d + (e.key === "ArrowRight" ? 1 : -1) + progDays.length) % progDays.length;
        showDay(next, true);
        U.$("#day-tab-" + next).focus();
      });
      dayTabs.appendChild(tab);
    }
    dayPanels.push(panel);
    progWrap.appendChild(panel);
  });
  showDay(0, false);
})(window.Invite);
