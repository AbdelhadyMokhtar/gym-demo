/* Erada — renderer */
(function () {
  "use strict";
  var C = window.CONFIG || {};
  var LANG_KEY = C.storageKey || "erada-lang";
  var lang = localStorage.getItem(LANG_KEY) || C.defaultLang || "ar";
  var data = null;
  var page = document.body.getAttribute("data-page") || "home";

  var I = {
    dumbbell: '<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',
    bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/>',
    chart: '<path d="M4 19V5M4 19h16"/><path d="M8 15v-4M12 15V8M16 15v-6"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M17 6.5a3 3 0 0 1 0 5.8M18 20c0-2.4-.7-4-2-5"/>',
    wa: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z"/><path d="M9 8.5c0 3 2.5 5.5 5.5 5.5.8 0 1.2-.7 1.2-1.2l-1.8-.9-.9.9c-1.2-.4-2.3-1.5-2.7-2.7l.9-.9-.9-1.8c-.5 0-1.3.4-1.3 1.1Z"/>',
    check: '<path d="M5 13l4 4L19 7"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    phone: '<path d="M5 4h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    heart: '<path d="M12 20s-7-4.4-7-9.3A4 4 0 0 1 12 7a4 4 0 0 1 7 3.7C19 15.6 12 20 12 20Z"/>'
  };
  function ic(name, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[name] || I.dumbbell) + "</svg>";
  }
  function t(p) {
    var parts = p.split("."), v = data;
    for (var i = 0; i < parts.length; i++) { if (v == null) return ""; v = v[parts[i]]; }
    return v == null ? "" : v;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function num(n) {
    try { return Number(n).toLocaleString(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB"); } catch (e) { return String(n); }
  }
  function waLink(text) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text); }
  var NAV = ["home", "packages", "schedule", "coaches", "store", "join", "contact"];
  function href(p) { return p === "home" ? "index.html" : p + ".html"; }

  function chrome() {
    var nav = NAV.map(function (k) {
      var cur = page === k ? ' aria-current="page"' : "";
      return '<a href="' + href(k) + '"' + cur + ">" + esc(t("nav." + k)) + "</a>";
    }).join("");
    var top = document.getElementById("site-top");
    if (top) {
      top.innerHTML = '<div class="wrap">' +
        '<a class="logo" href="index.html"><b>' + esc(t("brand.name")) + "</b><span>" + esc(t("brand.nameAr")) + "</span></a>" +
        '<nav class="nav" aria-label="Main">' + nav + "</nav>" +
        '<div class="top-cta">' +
          '<button class="cartbtn" type="button" id="cartBtn" aria-label="' + esc(t("cart.h")) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1.2 10.5a2 2 0 0 1-2 1.5H9.2a2 2 0 0 1-2-1.5z"/><path d="M9 7V5.5a3 3 0 0 1 6 0V7"/></svg><span class="badge num hide" id="cartCount">0</span></button>' +
          '<button class="lang" type="button" id="langBtn">' + (lang === "ar" ? "EN" : "ع") + "</button>" +
          '<a class="btn btn-lime btn-sm" href="join.html">' + esc(t("cta.join")) + "</a>" +
        "</div></div>";
      var lb = document.getElementById("langBtn");
      if (lb) lb.addEventListener("click", function () {
        lang = lang === "ar" ? "en" : "ar";
        localStorage.setItem(LANG_KEY, lang);
        load();
      });
    }
    var foot = document.getElementById("site-foot");
    if (foot) {
      foot.innerHTML = '<div class="wrap"><div class="cols">' +
        '<div><a class="logo" href="index.html"><b>' + esc(t("brand.name")) + "</b><span>" + esc(t("brand.nameAr")) + "</span></a>" +
          '<p style="margin-top:14px;max-width:34ch;font-size:14.5px;color:#9BA396">' + esc(t("foot.about")) + "</p>" +
          '<p style="margin-top:16px"><span class="demo-tag">' + esc(t("foot.demo")) + "</span></p></div>" +
        '<div><h4>' + esc(t("foot.linksH")) + '</h4><div class="flinks">' +
          NAV.map(function (k) { return '<a href="' + href(k) + '">' + esc(t("nav." + k)) + "</a>"; }).join("") +
          '<a href="case-study.html">' + (lang === "ar" ? "دراسة الحالة" : "Case study") + "</a></div></div>" +
        '<div><h4>' + esc(t("foot.contactH")) + '</h4><div class="flinks">' +
          '<a class="num phn" href="tel:' + (C.phone || "").replace(/\s/g, "") + '">' + esc(C.phone || "") + "</a>" +
          '<a href="' + waLink(t("js.waIntro")) + '" target="_blank" rel="noopener">WhatsApp</a>' +
          '<a href="join.html">' + esc(t("cta.join")) + "</a></div></div>" +
        '<div><h4>' + (lang === "ar" ? "العنوان والمواعيد" : "Location &amp; hours") + '</h4><div class="flinks">' +
          "<span style=\"color:#9BA396\">" + esc(t("contact.addr")) + "</span>" +
          "<span style=\"color:#9BA396\">" + esc(t("top.hours")) + "</span></div></div>" +
        "</div>" +
        '<div class="base"><span>© ' + new Date().getFullYear() + " " + esc(t("brand.nameAr")) + " — " + esc(t("foot.rights")) + '</span><span>' + esc(t("foot.demo")) + "</span></div></div>";
    }
    var m = document.getElementById("mcta");
    if (m) {
      m.innerHTML = '<a class="btn btn-wa" href="' + waLink(t("js.waIntro")) + '" target="_blank" rel="noopener">' + ic("wa") + " " + esc(t("cta.wa")) + "</a>" +
        '<a class="btn btn-lime" href="join.html">' + esc(t("cta.join")) + "</a>";
    }
  }

  function pageHead(key, hKey, pKey) {
    return '<section class="phead"><div class="wrap">' +
      '<div class="crumbs">' + esc(t("nav.home")) + " / " + esc(t("nav." + key)) + "</div>" +
      "<h1>" + esc(t(hKey || (key + ".h"))) + "</h1>" +
      "<p>" + esc(t(pKey || (key + ".p"))) + "</p></div></section>";
  }

  function planCard(pl) {
    return '<div class="plan' + (pl.tag ? " pop" : "") + '">' +
      (pl.tag ? '<span class="tag">' + esc(pl.tag) + "</span>" : "") +
      "<h3>" + esc(pl.name) + "</h3>" +
      '<div class="sub">' + esc(pl.tagline) + "</div>" +
      '<div class="price"><b>' + esc(num(pl.price)) + "</b><small>" + esc(pl.period) + "</small></div>" +
      "<ul>" + (pl.features || []).map(function (f) {
        return '<li class="' + (f.on ? "" : "off") + '">' + ic(f.on ? "check" : "x") + "<span>" + esc(f.t) + "</span></li>";
      }).join("") + "</ul>" +
      '<a class="btn ' + (pl.tag ? "btn-lime" : "btn-ghost") + ' btn-full" href="join.html">' + esc(t("cta.join")) + "</a>" +
    "</div>";
  }

  function coachCard(c) {
    return '<div class="trainer"><div class="av">' + esc(c.init) + "</div>" +
      "<b>" + esc(c.n) + '</b><div class="role">' + esc(c.role) + "</div>" +
      "<p>" + esc(c.bio) + "</p></div>";
  }

  function joinBlock(prefix) {
    var goals = (t("join.goals") || []).map(function (g) { return "<option>" + esc(g) + "</option>"; }).join("");
    var slots = (t("join.slots") || []).map(function (g) { return "<option>" + esc(g) + "</option>"; }).join("");
    var plans = (t("plans.items") || []).map(function (p) { return "<option>" + esc(p.name) + "</option>"; }).join("") +
      "<option>" + esc(t("join.planOther")) + "</option>";
    var notes = (t("home.notes") || []).map(function (n) { return "<li>" + ic("check") + "<span>" + esc(n) + "</span></li>"; }).join("");
    return '<div class="join"><div>' +
      '<span class="kicker">' + esc(t("join.kicker")) + "</span>" +
      "<h2 style=\"margin-top:14px\">" + esc(t("join.h")) + "</h2>" +
      "<p>" + esc(t("join.p")) + "</p>" +
      '<ul class="notes">' + notes + "</ul></div>" +
      '<form class="form" id="' + prefix + 'Form" novalidate>' +
        '<div class="f-row">' +
          '<div class="f-field"><label for="' + prefix + 'Name">' + esc(t("join.name")) + '</label><input id="' + prefix + 'Name" type="text" placeholder="' + esc(t("join.namePh")) + '"></div>' +
          '<div class="f-field"><label for="' + prefix + 'Goal">' + esc(t("join.goal")) + '</label><select id="' + prefix + 'Goal">' + goals + "</select></div>" +
        "</div>" +
        '<div class="f-row">' +
          '<div class="f-field"><label for="' + prefix + 'Plan">' + esc(t("join.plan")) + '</label><select id="' + prefix + 'Plan">' + plans + "</select></div>" +
          '<div class="f-field"><label for="' + prefix + 'Time">' + esc(t("join.time")) + '</label><select id="' + prefix + 'Time">' + slots + "</select></div>" +
        "</div>" +
        '<div class="f-field"><label for="' + prefix + 'Phone">' + esc(t("join.phone")) + '</label><input id="' + prefix + 'Phone" type="tel" placeholder="' + esc(t("join.phonePh")) + '" dir="ltr"></div>' +
        '<div class="f-field"><label for="' + prefix + 'Note">' + esc(t("join.note")) + '</label><input id="' + prefix + 'Note" type="text" placeholder="' + esc(t("join.notePh")) + '"></div>' +
        '<p class="sum" id="' + prefix + 'Sum"></p>' +
        '<button class="btn btn-wa btn-full" type="submit">' + esc(t("cta.send")) + "</button>" +
        '<p class="err" id="' + prefix + 'Err"></p>' +
      "</form></div>";
  }

  function wireJoin(prefix) {
    var f = document.getElementById(prefix + "Form");
    if (!f) return;
    var name = document.getElementById(prefix + "Name"), goal = document.getElementById(prefix + "Goal"),
      plan = document.getElementById(prefix + "Plan"), time = document.getElementById(prefix + "Time"),
      phone = document.getElementById(prefix + "Phone"), note = document.getElementById(prefix + "Note"),
      sum = document.getElementById(prefix + "Sum"), err = document.getElementById(prefix + "Err");
    function build() {
      var s = t("js.summaryTpl").replace("{name}", name.value.trim() || "…")
        .replace("{goal}", goal.value).replace("{plan}", plan.value).replace("{time}", time.value);
      if (phone.value.trim()) s += "\n" + t("js.phoneTpl").replace("{phone}", phone.value.trim());
      if (note.value.trim()) s += "\n" + t("js.noteTpl").replace("{note}", note.value.trim());
      sum.textContent = t("join.summary") + "\n" + s;
      return s;
    }
    ["input", "change"].forEach(function (ev) {
      f.addEventListener(ev, build);
    });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!name.value.trim()) { err.textContent = t("js.required"); err.style.display = "block"; name.focus(); return; }
      err.style.display = "none";
      window.open(waLink(t("js.waIntro") + "\n" + build()), "_blank", "noopener");
    });
    build();
  }


  function calcSection() {
    var items = t("plans.items") || [];
    function price(id) { for (var i = 0; i < items.length; i++) { if (items[i].id === id) return items[i].price; } return 0; }
    function sessions(id, fb) {
      for (var i = 0; i < items.length; i++) {
        if (items[i].id !== id) continue;
        var fs = items[i].features || [];
        for (var j = 0; j < fs.length; j++) { var m = String(fs[j].t).match(/[0-9٠-٩]+/); if (m) return parseInt(String(m[0]).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }), 10); }
      }
      return fb;
    }
    var pG = price("group") || 1400, pP = price("pt") || 3200;
    var sG = sessions("group", 12) || 12, sP = sessions("pt", 8) || 8;
    var rG = Math.round(pG / sG), rP = Math.round(pP / sP);
    return '<section class="calc" id="calc" data-rate-g="' + rG + '" data-rate-p="' + rP + '" data-plan-g="' + pG + '" data-plan-p="' + pP + '"' +
      ' data-unit="' + esc(t("calc.unit")) + '" data-msg-hdr="' + esc(t("calc.msgHdr")) + '" data-n-l="' + esc(t("calc.nL")) + '"' +
      ' data-kind-l="' + esc(t("calc.kindL")) + '" data-kind-g="' + esc(t("calc.kindG")) + '" data-kind-p="' + esc(t("calc.kindP")) + '"' +
      ' data-total-l="' + esc(t("calc.totalL")) + '" data-tip-g="' + esc(t("calc.tipG")) + '" data-tip-p="' + esc(t("calc.tipP")) + '">' +
      '<div class="wrap"><div class="calc-in">' +
      '<div class="calc-hd"><span class="kicker">' + esc(t("calc.kicker")) + "</span><h2>" + esc(t("calc.h")) + "</h2><p>" + esc(t("calc.p")) + "</p></div>" +
      '<div class="calc-bd">' +
      '<div class="calc-f"><span class="calc-l">' + esc(t("calc.kindL")) + '</span><div class="calc-opts" id="gxKind">' +
      '<button type="button" class="on" data-kind="group">' + esc(t("calc.kindG")) + "</button>" +
      '<button type="button" data-kind="pt">' + esc(t("calc.kindP")) + "</button></div></div>" +
      '<label class="calc-f"><span class="calc-l">' + esc(t("calc.nL")) + '<b id="gxSessionsOut">3</b></span>' +
      '<input type="range" id="gxSessions" min="1" max="6" step="1" value="3" aria-label="' + esc(t("calc.nL")) + '"></label>' +
      '<div class="calc-rows"><div><span>' + esc(t("calc.perL")) + '</span><b id="gxPer">—</b></div></div>' +
      '<div class="calc-out"><span>' + esc(t("calc.totalL")) + '</span><b id="gxTotal">1,404</b><small>' + esc(t("calc.unit")) + "</small></div>" +
      '<p class="calc-tip" id="gxTip" style="display:none"></p>' +
      '<a class="btn btn-lime calc-cta" id="gxCta" href="#" target="_blank" rel="noopener">' + esc(t("calc.cta")) + "</a>" +
      '<p class="calc-note">' + esc(t("calc.note")) + "</p>" +
      "</div></div></div></section>";
  }
  var R = {};

  R.home = function () {
    var plans = t("plans.items") || [];
    var coaches = t("coaches.items") || [];
    return '<section class="hero"><div class="wrap">' +
      '<div><span class="kicker">' + esc(t("home.kicker")) + "</span>" +
        "<h1>" + t("home.h1") + "</h1><p>" + esc(t("home.lead")) + "</p>" +
        '<div class="hero-actions"><a class="btn btn-lime" href="join.html">' + esc(t("cta.join")) + "</a>" +
        '<a class="btn btn-ghost" href="packages.html">' + esc(t("cta.plans")) + "</a></div>" +
        '<div class="hero-note"><span>' + ic("check") + " " + esc(t("home.noteA")) + "</span><span>" + ic("check") + " " + esc(t("home.noteB")) + "</span></div>" +
      "</div>" +
      '<div class="hero-art"><div class="hpanel">' +
        '<span class="big">12</span>' +
        '<svg class="hsvg" viewBox="0 0 240 240" aria-hidden="true">' +
          '<circle cx="120" cy="120" r="102" class="ring"/>' +
          '<rect x="44" y="104" width="14" height="32" rx="5" class="bar"/>' +
          '<rect x="182" y="104" width="14" height="32" rx="5" class="bar"/>' +
          '<rect x="61" y="111" width="11" height="18" rx="4" class="bar2"/>' +
          '<rect x="168" y="111" width="11" height="18" rx="4" class="bar2"/>' +
          '<rect x="75" y="117" width="90" height="6" rx="3" class="bar"/>' +
        "</svg>" +
        '<div class="hchip">' + ic("chart") + "<span>" + (lang === "ar" ? "متابعة كل 4 أسابيع" : "Check-in every 4 weeks") + "</span></div>" +
      "</div></div>" +
    "</div></section>" +
    '<div class="trustbar"><div class="wrap">' + (t("home.trust") || []).map(function (x, i) {
      var tic = ["dumbbell", "chart", "wa"][i] || "check";
      return '<div><span class="ti">' + ic(tic) + "</span><span><b>" + esc(x.t) + "</b><small>" + esc(x.d) + "</small></span></div>";
    }).join("") + "</div></div>" +
    '<div class="stats"><div class="wrap">' + (t("stats") || []).map(function (s) {
      return '<div class="stat"><b class="phn">' + esc(s.v) + "</b><span>" + esc(s.label) + "</span></div>";
    }).join("") + "</div></div>" +
    '<section class="section"><div class="wrap">' +
      '<div class="head"><span class="kicker">' + esc(t("home.featsKicker")) + "</span><h2>" + esc(t("home.featsH")) + "</h2><p>" + esc(t("home.featsP")) + "</p></div>" +
      '<div class="feats">' + (t("home.features") || []).map(function (f, i) {
        var ics = ["dumbbell", "chart", "users", "wa"];
        return '<div class="feat">' + ic(ics[i] || "check") + "<b>" + esc(f.t) + "</b><p>" + esc(f.d) + "</p></div>";
      }).join("") + "</div>" +
    "</div></section>" +
    '<section class="section surf"><div class="wrap">' +
      '<div class="head"><span class="kicker">' + esc(t("home.plansKicker")) + "</span><h2>" + esc(t("home.plansH")) + "</h2><p>" + esc(t("home.plansP")) + "</p></div>" +
      '<div class="plans">' + plans.map(planCard).join("") + "</div>" +
    "</div></section>" +
    '<section class="section"><div class="wrap">' +
      '<div class="head"><span class="kicker">' + esc(t("home.coachesKicker")) + "</span><h2>" + esc(t("home.coachesH")) + "</h2><p>" + esc(t("home.coachesP")) + "</p></div>" +
      '<div class="coaches">' + coaches.map(coachCard).join("") + "</div>" +
      '<div style="margin-top:30px"><a class="btn btn-ghost" href="schedule.html">' + esc(t("cta.schedule")) + " " + ic("arrow", "i-inline arrow-i") + "</a></div>" +
    "</div></section>" +
    '<section class="section surf"><div class="wrap">' + joinBlock("home") + "</div></section>" + calcSection();
  };

  R.packages = function () {
    return pageHead("packages", "plans.h", "plans.p") +
      '<section class="section"><div class="wrap">' +
        '<div class="plans">' + (t("plans.items") || []).map(planCard).join("") + "</div>" +
        '<p style="margin-top:26px;font-size:13.5px;color:var(--muted)">' + esc(t("plans.note")) + "</p>" +
      "</div></section>" +
      '<section class="section surf"><div class="wrap">' + joinBlock("page") + "</div></section>";
  };

  R.schedule = function () {
    var days = t("schedule.days") || [];
    var classes = t("schedule.classes") || [];
    var cols = t("schedule.cols") || {};
    var tabs = days.map(function (d, i) {
      return '<button class="tab' + (i === 0 ? " on" : "") + '" type="button" data-day="' + esc(d.id) + '">' + esc(d.label) + "</button>";
    }).join("");
    function rows(day) {
      var list = classes.filter(function (c) { return c.day === day; });
      if (!list.length) return '<div class="srow"><span></span><b>—</b><span></span><span></span><span></span></div>';
      return list.map(function (c) {
        return '<div class="srow"><span class="time num">' + esc(c.time) + "</span>" +
          "<b>" + esc(c.name) + '</b><span class="cch">' + esc(c.coach) + '</span>' +
          '<span class="dur">' + esc(c.dur) + '</span>' +
          '<span><span class="badge ' + (c.status === "hot" ? "hot" : c.status === "full" ? "full" : "") + '">' + esc(c.spots) + "</span></span></div>";
      }).join("");
    }
    return pageHead("schedule") +
      '<section class="section"><div class="wrap">' +
        '<div class="tabs" id="dayTabs">' + tabs + "</div>" +
        '<div class="sched"><div class="srow shd"><span>' + esc(cols.time) + "</span><span>" + esc(cols.class) + "</span><span>" + esc(cols.coach) + "</span><span>" + esc(cols.dur) + "</span><span>" + esc(cols.spots) + "</span></div>" +
          '<div id="schedRows">' + rows(days[0].id) + "</div></div>" +
        '<div style="margin-top:26px;display:flex;gap:12px;flex-wrap:wrap">' +
          '<a class="btn btn-lime" href="' + waLink(t("js.waIntro")) + '" target="_blank" rel="noopener">' + esc(t("cta.wa")) + "</a>" +
          '<a class="btn btn-ghost" href="join.html">' + esc(t("cta.join")) + "</a></div>" +
      "</div></section>";
  };

  R.coaches = function () {
    return pageHead("coaches") +
      '<section class="section"><div class="wrap">' +
        '<div class="coaches">' + (t("coaches.items") || []).map(coachCard).join("") + "</div>" +
      "</div></section>" +
      '<section class="section surf"><div class="wrap">' + joinBlock("page") + "</div></section>";
  };


  var ART = {
    protein: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="30" y="34" width="60" height="66" rx="7"/><rect x="37" y="23" width="46" height="11" rx="3"/><path d="M42 60h36M42 71h22"/></svg>',
    shaker: '<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M45 40h30l-4 60H49z"/><rect x="47" y="27" width="26" height="13" rx="3"/><path d="M49 60h22M49 72h22"/></svg>',
    tee: '<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M43 30 26 41l9 15 8-5v39h34V51l8 5 9-15-17-11-10 6h-14z"/><path d="M50 36h20"/></svg>',
    gloves: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="38" y="44" width="44" height="46" rx="13"/><path d="M49 44v-9M60 44v-11M71 44v-9M38 68h44"/></svg>',
    belt: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="24" y="50" width="72" height="21" rx="4"/><rect x="33" y="55" width="17" height="11" rx="2"/><path d="M63 50v21M74 50v21"/></svg>',
    towel: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="33" y="42" width="54" height="38" rx="5"/><path d="M33 54h54M33 66h54M45 42v38"/></svg>'
  };

  /* ---- cart ---- */
  var CK = C.cartKey || "erada-cart";
  var ARD = "٠١٢٣٤٥٦٧٨٩";
  function num(v) {
    return parseFloat(String(v).replace(/[٠-٩]/g, function (d) { return ARD.indexOf(d); }).replace(/[^0-9.]/g, "")) || 0;
  }
  function fmt(n) { return String(Math.round(n * 100) / 100); }
  function cartGet() { try { return JSON.parse(localStorage.getItem(CK) || "[]"); } catch (e) { return []; } }
  function cartSet(v) { try { localStorage.setItem(CK, JSON.stringify(v)); } catch (e) {} }
  function cartBadge() {
    var b = document.getElementById("cartCount");
    if (!b) return;
    var n = cartGet().reduce(function (a, i) { return a + i.q; }, 0);
    b.textContent = fmt(n);
    b.className = "badge num" + (n ? "" : " hide");
  }
  function cartTotal() { return cartGet().reduce(function (a, i) { return a + i.p * i.q; }, 0); }
  function cartAdd(id, kind, name, price, unit) {
    var c = cartGet(), f = null;
    for (var i = 0; i < c.length; i++) { if (c[i].id === id) f = c[i]; }
    if (f) { f.q += 1; } else { c.push({ id: id, k: kind, n: name, p: num(price), u: unit || "", q: 1 }); }
    cartSet(c); cartRender(); toast(t("cart.added"));
  }
  function cartQty(id, d) {
    var c = cartGet();
    for (var i = 0; i < c.length; i++) {
      if (c[i].id === id) { c[i].q += d; if (c[i].q < 1) { c.splice(i, 1); } break; }
    }
    cartSet(c); cartRender();
  }
  function cartRemove(id) { cartSet(cartGet().filter(function (x) { return x.id !== id; })); cartRender(); }
  function cartMsg() {
    var c = cartGet();
    var lines = c.map(function (i) { return "• " + i.n + " × " + fmt(i.q) + " — " + fmt(i.p * i.q) + " " + t("js.egp"); });
    return t("cart.msgHdr") + "\n" + lines.join("\n") + "\n" + t("cart.msgTotal") + ": " + fmt(cartTotal()) + " " + t("js.egp");
  }
  function cartRender() {
    var box = document.getElementById("cartItems");
    if (!box) return;
    var c = cartGet();
    box.innerHTML = c.length ? c.map(function (i) {
      return '<div class="ci"><div class="ci-t"><b>' + esc(i.n) + '</b><span>' + esc(i.u) + "</span></div>" +
        '<div class="ci-q"><button type="button" data-q="-1" data-id="' + esc(i.id) + '" aria-label="-">−</button><b class="num">' + fmt(i.q) + "</b>" +
        '<button type="button" data-q="1" data-id="' + esc(i.id) + '" aria-label="+">+</button></div>' +
        '<b class="ci-p num">' + fmt(i.p * i.q) + "</b>" +
        '<button type="button" class="ci-x" data-rm="' + esc(i.id) + '" aria-label="' + esc(t("cart.remove")) + '">×</button></div>';
    }).join("") : '<p class="ci-empty">' + esc(t("cart.empty")) + "</p>";
    var tot = document.getElementById("cartTotal");
    if (tot) tot.textContent = fmt(cartTotal()) + " " + t("js.egp");
    var snd = document.getElementById("cartSend");
    if (snd) { snd.href = waLink(cartMsg()); snd.className = "btn btn-lime send" + (c.length ? "" : " off"); }
    cartBadge();
  }
  function toast(m) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = m; el.className = "toast on";
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.className = "toast"; }, 1800);
  }
  function cartOpen(open) {
    var d = document.getElementById("cartDrawer");
    if (!d) return;
    var on = open === undefined ? !d.classList.contains("open") : !!open;
    d.classList.toggle("open", on);
    var ov = document.getElementById("cartOv");
    if (ov) ov.classList.toggle("open", on);
    document.documentElement.classList.toggle("lock", on);
  }
  function cartShell() {
    if (document.getElementById("cartShell")) return;
    var el = document.createElement("div");
    el.id = "cartShell"; el.className = "cartshell";
    el.innerHTML = '<div class="cartov" id="cartOv"></div>' +
      '<aside class="cartdrw" id="cartDrawer" aria-label="' + esc(t("cart.h")) + '">' +
      '<div class="cart-hd"><b>' + esc(t("cart.h")) + '</b><button type="button" id="cartClose" aria-label="' + esc(t("cart.close")) + '">×</button></div>' +
      '<div class="cart-bd" id="cartItems"></div>' +
      '<div class="cart-ft"><div class="cart-tot"><span>' + esc(t("cart.total")) + '</span><b id="cartTotal" class="num"></b></div>' +
      '<a class="btn btn-lime send off" id="cartSend" href="#" target="_blank" rel="noopener">' + esc(t("cart.send")) + '</a>' +
      '<p class="cart-note">' + esc(t("cart.note")) + '</p></div></aside>' +
      '<div class="toast" id="toast"></div>';
    document.body.appendChild(el);
    cartRender();
  }

  function prodCard(p, i) {
    var pstr = fmt(num(p.price)) + " " + t("js.egp");
    var msg = t("js.orderTpl").replace("{name}", p.name).replace("{price}", pstr);
    return '<article class="prod"><div class="art">' + (ART[p.art] || ART.shaker) + "</div>" +
      '<div class="pinfo"><span class="ptag">' + esc(p.tag) + "</span>" +
      "<h3>" + esc(p.name) + "</h3><p>" + esc(p.desc) + "</p>" +
      '<div class="prow"><b class="pprice num">' + esc(pstr) + "</b>" +
      '<div class="prow-b"><button class="add" type="button" data-add="g' + i + '" data-k="p" data-n="' + esc(p.name) + '" data-p="' + esc(p.price) + '" data-u="' + esc(p.tag) + '">' + esc(t("cart.add")) + "</button>" +
      '<a class="btn btn-lime btn-sm" href="' + waLink(msg) + '" target="_blank" rel="noopener">' + esc(t("cta.order")) + "</a></div></div>" +
      "</div></article>";
  }
  R.store = function () {
    return pageHead("store") +
      '<section class="section"><div class="wrap">' +
        '<div class="shop">' + (t("store.items") || []).map(prodCard).join("") + "</div>" +
        '<p class="shopnote">' + esc(t("store.note")) + "</p>" +
        '<div style="margin-top:26px;display:flex;gap:12px;flex-wrap:wrap">' +
          '<a class="btn btn-wa" href="' + waLink(t("js.waIntro")) + '" target="_blank" rel="noopener">' + esc(t("cta.wa")) + "</a>" +
          '<a class="btn btn-ghost" href="join.html">' + esc(t("cta.join")) + "</a></div>" +
      "</div></section>";
  };

  R.join = function () {
    var pol = t("join.policy") || [];
    return pageHead("join") +
      '<section class="section"><div class="wrap">' + joinBlock("page") + "</div></section>" +
      '<section class="section surf"><div class="wrap cgrid">' +
        "<div><h2 style=\"font-size:22px\">" + esc(t("join.policyH")) + "</h2>" +
          '<ul class="notes" style="margin-top:16px">' + pol.map(function (p) { return "<li>" + ic("check") + "<span>" + esc(p) + "</span></li>"; }).join("") + "</ul></div>" +
        "<div><h2 style=\"font-size:22px\">" + esc(t("contact.hoursH")) + "</h2>" +
          '<div style="margin-top:14px">' + (t("contact.hours") || []).map(function (h) {
            return '<div class="hrow"><span>' + esc(h.d) + "</span><b>" + esc(h.t) + "</b></div>";
          }).join("") + "</div></div>" +
      "</div></section>";
  };

  R.contact = function () {
    var faq = t("contact.faq") || [];
    return pageHead("contact") +
      '<section class="section"><div class="wrap cgrid">' +
        "<div>" +
          '<div class="crow">' + ic("pin") + "<div><small>" + esc(t("contact.addrH")) + "</small><b>" + esc(t("contact.addr")) + '</b><p style="font-size:14px;color:var(--muted)">' + esc(t("contact.addrNote")) + "</p></div></div>" +
          '<div class="crow">' + ic("phone") + "<div><small>" + esc(t("contact.phoneH")) + '</small><b><a class="num phn" href="tel:' + (C.phone || "").replace(/\s/g, "") + '">' + esc(C.phone || "") + '</a></b><p style="font-size:14px;color:var(--muted)">' + (lang === "ar" ? "واتساب" : "WhatsApp") + ': <span class="num phn">' + esc(C.phone || "") + "</span></p></div></div>" +
          '<div class="crow">' + ic("clock") + "<div><small>" + esc(t("contact.hoursH")) + "</small>" + (t("contact.hours") || []).map(function (h) {
            return '<div class="hrow"><span>' + esc(h.d) + "</span><b>" + esc(h.t) + "</b></div>";
          }).join("") + "</div></div>" +
          '<div class="crow">' + ic("dumbbell") + "<div><small>" + esc(t("contact.extraH")) + "</small><p>" + esc(t("contact.extra")) + "</p></div></div>" +
          '<div style="display:flex;gap:10px;margin-top:26px;flex-wrap:wrap">' +
            '<a class="btn btn-wa" href="' + waLink(t("js.waIntro")) + '" target="_blank" rel="noopener">' + ic("wa") + " " + esc(t("cta.wa")) + "</a>" +
            '<a class="btn btn-ghost" href="tel:' + (C.phone || "").replace(/\s/g, "") + '">' + esc(t("cta.call")) + "</a></div>" +
        "</div>" +
        "<div><h2 style=\"font-size:22px\">" + esc(t("contact.faqH")) + '</h2><div class="faq">' + faq.map(function (f) {
          return '<div class="fq"><b>' + esc(f.q) + "</b><p>" + esc(f.a) + "</p></div>";
        }).join("") + "</div></div>" +
      "</div></section>";
  };

  function wireSchedule() {
    var tabs = document.getElementById("dayTabs");
    var box = document.getElementById("schedRows");
    if (!tabs || !box) return;
    var classes = t("schedule.classes") || [];
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("[data-day]");
      if (!b) return;
      var day = b.getAttribute("data-day");
      Array.prototype.forEach.call(tabs.querySelectorAll(".tab"), function (x) { x.classList.toggle("on", x === b); });
      box.innerHTML = classes.filter(function (c) { return c.day === day; }).map(function (c) {
        return '<div class="srow"><span class="time num">' + esc(c.time) + "</span>" +
          "<b>" + esc(c.name) + '</b><span class="cch">' + esc(c.coach) + '</span>' +
          '<span class="dur">' + esc(c.dur) + '</span>' +
          '<span><span class="badge ' + (c.status === "hot" ? "hot" : c.status === "full" ? "full" : "") + '">' + esc(c.spots) + "</span></span></div>";
      }).join("");
    });
  }

  function load() {
    fetch("content/" + lang + ".json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
      data = d;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.title = t("meta.title");
      var m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", t("meta.desc"));
      chrome();
      cartShell();
      var host = document.querySelector("[data-render]");
      var key = host ? host.getAttribute("data-render") : page;
      if (R[key]) host.innerHTML = R[key]();
      if (key === "home") wireJoin("home");
      if (key === "packages" || key === "coaches" || key === "join") wireJoin("page");
      if (key === "schedule") wireSchedule();
    }).catch(function (e) { console.error(e); });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]");
    if (a) { e.preventDefault(); cartAdd(a.getAttribute("data-add"), a.getAttribute("data-k") || "p", a.getAttribute("data-n"), a.getAttribute("data-p"), a.getAttribute("data-u")); return; }
    var q = e.target.closest("[data-q]");
    if (q) { e.preventDefault(); cartQty(q.getAttribute("data-id"), parseInt(q.getAttribute("data-q"), 10)); return; }
    var r = e.target.closest("[data-rm]");
    if (r) { e.preventDefault(); cartRemove(r.getAttribute("data-rm")); return; }
    if (e.target.closest("#cartBtn")) { e.preventDefault(); cartOpen(); return; }
    if (e.target.closest("#cartClose") || e.target.closest("#cartOv")) { e.preventDefault(); cartOpen(false); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") cartOpen(false); });

  load();
})();

/* ================= PRO layer: reveal, count-up, plan calculator ================= */
(function () {
  "use strict";
  var C = window.CONFIG || {};
  var RM = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var STAG = ".plan,.coach,.feat,.stat,.calc-opts button";
  var CNT = ".stat b";

  function toNum(v) {
    return parseFloat(String(v).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/[^0-9.]/g, "")) || 0;
  }
  function animNum(el, to) {
    if (!el) return;
    if (RM) { el.textContent = to.toLocaleString("en-US"); return; }
    var from = toNum(el.textContent);
    el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    if (from === to) { el.textContent = to.toLocaleString("en-US"); return; }
    var t0 = performance.now(), D = 520;
    function step(now) {
      var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e).toLocaleString("en-US");
      if (k < 1) requestAnimationFrame(step); else el.textContent = to.toLocaleString("en-US");
    }
    requestAnimationFrame(step);
  }
  function countUp(el) {
    if (el.__c) return; el.__c = 1;
    var raw = el.textContent.trim();
    var m = raw.match(/^([^0-9٠-٩]*)([0-9٠-٩][0-9٠-٩,.]*)([^0-9]*)$/);
    if (!m) return;
    var pre = m[1], digits = m[2], suf = m[3], target = toNum(digits);
    if (!isFinite(target) || target <= 0) return;
    if (RM) { el.textContent = raw; return; }
    var dec = (digits.split(".")[1] || "").length, t0 = performance.now(), D = 900;
    function step(now) {
      var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3), v = target * e;
      el.textContent = pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-US")) + suf;
      if (k < 1) requestAnimationFrame(step); else el.textContent = raw;
    }
    el.textContent = pre + (dec ? (0).toFixed(dec) : "0") + suf;
    requestAnimationFrame(step);
  }

  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return;
      if (en.target.hasAttribute("data-cnt")) countUp(en.target);
      else en.target.classList.add("in");
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }) : null;

  function watch(el) {
    if (!io) { el.classList.add("in"); if (el.hasAttribute("data-cnt")) countUp(el); return; }
    io.observe(el);
  }
  var busy = false;
  function enhance() {
    if (busy) return; busy = true;
    var root = document.querySelector("[data-render]") || document.body;
    if (root) {
      Array.prototype.forEach.call(root.querySelectorAll("section,.stats,.trustbar,.calc"), function (s) {
        if (s.classList.contains("reveal") || s.closest(".hero") || s.id === "calc") return;
        s.classList.add("reveal"); watch(s);
      });
      Array.prototype.forEach.call(root.querySelectorAll(STAG), function (el) {
        if (el.classList.contains("reveal")) return;
        var sibs = el.parentNode ? el.parentNode.children : [], idx = Array.prototype.indexOf.call(sibs, el);
        el.classList.add("reveal");
        el.style.setProperty("--d", Math.min(idx, 6) * 70 + "ms");
        watch(el);
      });
      Array.prototype.forEach.call(root.querySelectorAll(CNT), function (el) {
        if (el.hasAttribute("data-cnt")) return;
        el.setAttribute("data-cnt", "1"); watch(el);
      });
    }
    busy = false;
  }

  /* ---- plan calculator ---- */
  function waLink(x) { return "https://wa.me/" + (C.whatsapp || "") + "?text=" + encodeURIComponent(x); }
  function calc() {
    var box = document.getElementById("calc");
    if (!box || box.__w) return;
    box.__w = 1;
    var st = { n: 3, kind: "group" };
    var rateG = parseFloat(box.getAttribute("data-rate-g")) || 0;
    var rateP = parseFloat(box.getAttribute("data-rate-p")) || 0;
    var planG = parseFloat(box.getAttribute("data-plan-g")) || 0;
    var planP = parseFloat(box.getAttribute("data-plan-p")) || 0;
    var inp = document.getElementById("gxSessions"), out = document.getElementById("gxSessionsOut");
    var tot = document.getElementById("gxTotal"), per = document.getElementById("gxPer");
    var tip = document.getElementById("gxTip"), cta = document.getElementById("gxCta");
    var unit = box.getAttribute("data-unit") || "";
    function render(anim) {
      var rate = st.kind === "group" ? rateG : rateP;
      var monthly = Math.round(st.n * 4 * rate);
      animNum(tot, monthly);
      if (per) per.textContent = Math.round(rate).toLocaleString("en-US") + " " + unit;
      if (out) out.textContent = st.n;
      var planPrice = st.kind === "group" ? planG : planP;
      var txt = "";
      if (planPrice && monthly >= planPrice) txt = box.getAttribute(st.kind === "group" ? "data-tip-g" : "data-tip-p").replace("{p}", planPrice.toLocaleString("en-US"));
      if (tip) { tip.textContent = txt; tip.style.display = txt ? "" : "none"; }
      var msg = box.getAttribute("data-msg-hdr") + "\n" +
        "• " + box.getAttribute("data-n-l") + ": " + st.n + "\n" +
        "• " + box.getAttribute("data-kind-l") + ": " + (st.kind === "group" ? box.getAttribute("data-kind-g") : box.getAttribute("data-kind-p")) + "\n" +
        box.getAttribute("data-total-l") + ": " + monthly + " " + unit;
      if (cta) cta.href = waLink(msg);
    }
    if (inp) inp.addEventListener("input", function () { st.n = parseInt(inp.value, 10) || 1; render(true); });
    box.addEventListener("click", function (e) {
      var b = e.target.closest("#gxKind button");
      if (!b) return;
      Array.prototype.forEach.call(b.parentNode.children, function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      st.kind = b.getAttribute("data-kind");
      render(true);
    });
    render(false);
  }

  function boot() {
    var host = document.querySelector("[data-render]");
    if (host && !host.__mo) {
      host.__mo = 1;
      new MutationObserver(function () { setTimeout(function () { enhance(); calc(); }, 60); }).observe(host, { childList: true });
    }
    enhance(); calc();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  var iv = setInterval(function () {
    var host = document.querySelector("[data-render]");
    if (host && host.children.length) { clearInterval(iv); boot(); }
  }, 80);
})();
