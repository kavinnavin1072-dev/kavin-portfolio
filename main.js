(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ---------- small helpers ---------- */
  var ICONS = {
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14"/></svg>',
    external: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/></svg>',
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z"/></svg>'
  };
  function iconEl(name) { var s = document.createElement("span"); s.innerHTML = ICONS[name] || ""; s.style.display = "contents"; return s; }

  function el(tag, props, kids) {
    var n = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === "text") n.textContent = props[k];
      else if (k === "class") n.className = props[k];
      else n.setAttribute(k, props[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); return n; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  /* ---------- storage (localStorage, with in-memory fallback if the browser blocks it) ---------- */
  var mem = {};
  function load(key, fallback) {
    try { var v = localStorage.getItem(key); if (v !== null) return JSON.parse(v); } catch (e) { /* use memory */ }
    return key in mem ? mem[key] : fallback;
  }
  function save(key, val) {
    mem[key] = val;
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* kept in memory only */ }
  }
  var K_PROJ = "portfolio.projects.v1", K_MSG = "portfolio.messages.v1";
  function getProjects() {
    var p = load(K_PROJ, null);
    if (!Array.isArray(p)) { p = clone(S.projects); }
    return p.sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
  }
  function getMessages() { var m = load(K_MSG, []); return Array.isArray(m) ? m : []; }

  /* ---------- static bindings ---------- */
  var P = S.profile;
  $$("[data-bind]").forEach(function (n) { n.textContent = P[n.getAttribute("data-bind")] || n.textContent; });
  $$("[data-icon]").forEach(function (n) { n.innerHTML = ICONS[n.getAttribute("data-icon")] || ""; n.style.display = "contents"; });
  $$("[data-link]").forEach(function (a) {
    var k = a.getAttribute("data-link");
    a.href = k === "email" ? "mailto:" + P.email : P[k];
  });
  document.title = P.name + " | " + P.tagline + " & " + P.role;
  $("#year").textContent = new Date().getFullYear();
  ["#hero-resume", "#resume-btn"].forEach(function (s) { var a = $(s); a.href = S.resume.file; a.setAttribute("download", S.resume.downloadName); });
  $("#resume-updated").textContent = S.resume.updated;

  /* ---------- section rendering ---------- */
  function renderAbout() {
    var intro = clear($("#about-intro"));
    S.about.intro.forEach(function (t) { intro.appendChild(el("p", { text: t })); });
    S.about.interests.forEach(function (t) { $("#about-interests").appendChild(el("li", { text: t })); });
    S.about.goals.forEach(function (t) { $("#about-goals").appendChild(el("li", { text: t })); });
  }
  function renderSkills() {
    var grid = $("#skill-grid");
    S.skills.forEach(function (g) {
      var card = el("div", { class: "glass pad skill-card" }, [el("h3", { text: g.group })]);
      g.items.forEach(function (s) {
        var fill = el("span"); fill.setAttribute("data-level", s.level);
        var bar = el("div", { class: "bar", role: "progressbar", "aria-label": s.name + " proficiency", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": s.level }, [fill]);
        card.appendChild(el("div", { class: "skill" }, [
          el("div", { class: "skill-top" }, [el("span", { text: s.name }), el("span", { class: "skill-pct", text: s.level + "%" })]), bar
        ]));
      });
      grid.appendChild(card);
    });
    S.tools.forEach(function (t) { $("#tools").appendChild(el("li", { text: t })); });
  }
  function renderEducation() {
    var c = S.education.current, main = $("#edu-main");
    main.appendChild(el("h3", { text: c.college }));
    var dl = el("dl", { class: "facts" });
    [["Degree", c.degree], ["Department", c.department], ["Academic year", c.year]].forEach(function (r) {
      dl.appendChild(el("div", {}, [el("dt", { text: r[0] }), el("dd", { text: r[1] })]));
    });
    main.appendChild(dl);
    main.appendChild(el("p", { class: "muted", text: c.note }));
    S.education.timeline.forEach(function (t) {
      $("#edu-timeline").appendChild(el("li", {}, [
        el("span", { class: "t-period", text: t.period }), el("h4", { text: t.title }),
        el("p", { text: t.place }), el("p", { class: "muted", text: t.detail })
      ]));
    });
  }
  function renderCerts() {
    S.certifications.forEach(function (c) {
      var li = el("li", { class: "glass cert" }, [
        el("span", { class: "kind kind-" + c.kind.toLowerCase(), text: c.kind }),
        el("div", {}, [el("h3", { text: c.title }), el("p", { text: c.issuer + " \u00b7 " + c.date })])
      ]);
      if (c.url) { var a = el("a", { href: c.url, target: "_blank", rel: "noopener", "aria-label": "View credential for " + c.title }); a.appendChild(iconEl("external")); li.appendChild(a); }
      $("#cert-grid").appendChild(li);
    });
  }
  function renderContact() {
    var box = $("#contact-links");
    [["mail", "Email", P.email, "mailto:" + P.email, false],
     ["linkedin", "LinkedIn", P.linkedin.replace(/^https?:\/\/(www\.)?/, ""), P.linkedin, true],
     ["github", "GitHub", P.github.replace(/^https?:\/\//, ""), P.github, true]].forEach(function (r) {
      var a = el("a", { class: "glass link-row", href: r[3] }, [iconEl(r[0]), el("span", {}, [el("b", { text: r[1] }), r[2]])]);
      if (r[4]) { a.target = "_blank"; a.rel = "noopener"; }
      box.appendChild(a);
    });
  }

  function attachCardFx(node) {
    node.addEventListener("pointermove", function (e) {
      var r = node.getBoundingClientRect();
      node.style.setProperty("--mx", (e.clientX - r.left) + "px");
      node.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }
  function attachTilt(card) {
    if (reduce || !window.matchMedia("(hover: hover)").matches) return;
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = "perspective(900px) rotateX(" + (-y * 4) + "deg) rotateY(" + (x * 5) + "deg) translateY(-4px)";
    });
    card.addEventListener("pointerleave", function () { card.style.transform = ""; });
  }
  function renderProjects() {
    var grid = clear($("#project-grid")), items = getProjects();
    if (!items.length) {
      grid.appendChild(el("p", { class: "empty glass pad", text: "No projects yet. Add your first one from the Admin panel (footer link)." }));
      return;
    }
    items.forEach(function (p) {
      var bar = el("div", { class: "proj-bar" }, [el("i"), el("i"), el("i"), el("span", { text: "~/projects/" + (p.slug || "project") })]);
      if (p.featured) bar.appendChild(el("b", { text: "Featured" }));
      var chips = el("ul", { class: "chips small" });
      (p.tech || []).forEach(function (t) { chips.appendChild(el("li", { text: t })); });
      var links = el("div", { class: "proj-links" });
      if (p.github) { var g = el("a", { href: p.github, target: "_blank", rel: "noopener" }, [iconEl("github"), "GitHub"]); links.appendChild(g); }
      if (p.demo) { var d = el("a", { href: p.demo, target: "_blank", rel: "noopener" }, [iconEl("external"), "Live demo"]); links.appendChild(d); }
      var card = el("article", { class: "glass project" + (p.featured ? " featured" : "") }, [
        bar,
        el("div", { class: "proj-body" }, [
          el("h3", { text: p.title }), el("p", { class: "proj-sum", text: p.summary }),
          el("p", { class: "proj-desc", text: p.description }), chips, links
        ])
      ]);
      attachCardFx(card); attachTilt(card);
      grid.appendChild(card);
    });
  }

  renderAbout(); renderSkills(); renderEducation(); renderCerts(); renderContact(); renderProjects();
  $$(".glass").forEach(attachCardFx);

  /* ---------- theme ---------- */
  var themeBtn = $("#theme-toggle");
  function syncTheme() { themeBtn.setAttribute("aria-label", root.getAttribute("data-theme") === "light" ? "Switch to dark theme" : "Switch to light theme"); }
  syncTheme();
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
    syncTheme();
  });

  /* ---------- mobile menu ---------- */
  var menu = $("#menu"), menuBtn = $("#menu-btn");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

  /* ---------- scroll progress, nav background, active link ---------- */
  var nav = $(".nav"), prog = $(".progress"), ticking = false;
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
    nav.classList.toggle("scrolled", window.scrollY > 12);
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  var links = $$(".menu a");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) { var s = $(a.getAttribute("href")); if (s) spy.observe(s); });
  }

  /* ---------- skill bars fill on scroll ---------- */
  var fills = $$(".bar span");
  function fill(n) { n.style.width = n.getAttribute("data-level") + "%"; }
  if ("IntersectionObserver" in window && !reduce) {
    var barObs = new IntersectionObserver(function (entries, o) {
      entries.forEach(function (en) { if (en.isIntersecting) { fill(en.target); o.unobserve(en.target); } });
    }, { threshold: 0.6 });
    fills.forEach(function (n) { barObs.observe(n); });
  } else { fills.forEach(fill); }

  /* ---------- hero terminal typewriter ---------- */
  (function () {
    var code = $("code", $("#terminal"));
    var script = [
      ["c", "# profile.py\n"], ["k", "class "], ["n", "Developer"], ["", ":\n"],
      ["", "    name   = "], ["s", '"' + P.name + '"\n'],
      ["", "    role   = "], ["s", '"' + P.role + '"\n'],
      ["", "    stack  = ["], ["s", '"Flask"'], ["", ", "], ["s", '"MongoDB"'], ["", ", "], ["s", '"JavaScript"'], ["", "]\n"],
      ["", "    status = "], ["s", '"Open to internships"\n\n'],
      ["", ">>> Developer."], ["f", "build"], ["", "("], ["s", '"something useful"'], ["", ")\n"],
      ["c", "# ready to ship"]
    ];
    if (reduce) {
      script.forEach(function (seg) { code.appendChild(el("span", seg[0] ? { class: seg[0], text: seg[1] } : { text: seg[1] })); });
      return;
    }
    var caret = el("span", { class: "caret", "aria-hidden": "true" });
    var i = 0, j = 0, node = null;
    function next() {
      if (i >= script.length) return;
      var seg = script[i];
      if (j === 0) { node = el("span", seg[0] ? { class: seg[0] } : {}); code.appendChild(node); }
      var ch = seg[1].charAt(j++);
      node.textContent += ch;
      code.appendChild(caret);
      if (j >= seg[1].length) { i++; j = 0; }
      setTimeout(next, ch === "\n" ? 140 : 22);
    }
    setTimeout(next, 900);
  })();

  /* ---------- contact form ---------- */
  var form = $("#contact-form"), statusEl = $("#form-status"), lastSent = 0;
  function setErrors(f) {
    $$(".err", form).forEach(function (n) { n.textContent = f[n.getAttribute("data-for")] || ""; });
    $$("input, textarea", form).forEach(function (n) { n.classList.toggle("invalid", !!f[n.name]); });
  }
  function setStatus(node, text, kind) { node.className = "form-status" + (kind ? " " + kind : ""); node.textContent = text; }
  function mailtoFor(m) {
    return "mailto:" + P.email + "?subject=" + encodeURIComponent(m.subject) + "&body=" + encodeURIComponent(m.message + "\n\n- " + m.name + " (" + m.email + ")");
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    setErrors({}); setStatus(statusEl, "");
    var d = {};
    new FormData(form).forEach(function (v, k) { d[k] = String(v); });
    if (d.website) { form.reset(); setStatus(statusEl, "Message sent. Thank you!", "ok"); return; }  // honeypot
    var errs = {};
    if (d.name.trim().length < 2) errs.name = "Enter your name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email.trim())) errs.email = "Enter a valid email address.";
    if (d.message.trim().length < 10) errs.message = "Write at least 10 characters.";
    if (Object.keys(errs).length) { setErrors(errs); setStatus(statusEl, "Check the highlighted fields.", "bad"); return; }
    if (Date.now() - lastSent < 15000) { setStatus(statusEl, "Please wait a few seconds before sending another message.", "bad"); return; }

    var msg = { id: uid(), name: d.name.trim().slice(0, 80), email: d.email.trim().slice(0, 120), subject: (d.subject || "").trim().slice(0, 120) || "New message from portfolio",
                message: d.message.trim().slice(0, 2000), read: false, created_at: new Date().toISOString() };
    var btn = $("button[type=submit]", form), label = $(".btn-label", btn);
    btn.disabled = true; label.textContent = "Sending...";

    function done(delivered) {
      var all = getMessages(); all.unshift(msg); save(K_MSG, all);
      lastSent = Date.now(); form.reset(); refreshAdmin();
      statusEl.className = "form-status ok"; statusEl.textContent = "";
      if (delivered) { statusEl.textContent = "Message sent. I'll reply by email soon."; }
      else {
        statusEl.appendChild(document.createTextNode("Message saved. "));
        statusEl.appendChild(el("a", { href: mailtoFor(msg), class: "inline-link", text: "Click here to send it from your email app." }));
      }
      btn.disabled = false; label.textContent = "Send message";
    }
    var endpoint = (S.settings.formEndpoint || "").trim();
    if (endpoint) {
      fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ name: msg.name, email: msg.email, subject: msg.subject, message: msg.message }) })
        .then(function (r) { done(r.ok); })
        .catch(function () { done(false); });
    } else { done(false); }
  });

  /* ---------- admin panel ---------- */
  var overlay = $("#admin"), loginForm = $("#admin-login"), app = $("#admin-app"), signedIn = false;
  try { signedIn = sessionStorage.getItem("portfolio.admin") === "1"; } catch (e) { /* ignore */ }
  var passcode = S.settings.adminPasscode || "";
  if (!passcode) signedIn = true;

  function showAdminView() {
    loginForm.hidden = signedIn; app.hidden = !signedIn; $("#admin-signout").hidden = !signedIn || !passcode;
    if (signedIn) { refreshAdmin(); } else { $("input", loginForm).focus(); }
  }
  function openAdmin() { overlay.hidden = false; document.body.style.overflow = "hidden"; showAdminView(); }
  function closeAdmin() { overlay.hidden = true; document.body.style.overflow = ""; if (location.hash === "#admin") history.replaceState(null, "", location.pathname + location.search); }
  $("#open-admin").addEventListener("click", openAdmin);
  $("#admin-close").addEventListener("click", closeAdmin);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closeAdmin(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { if (!overlay.hidden) closeAdmin(); setMenu(false); } });
  window.addEventListener("hashchange", function () { if (location.hash === "#admin") openAdmin(); });
  if (location.hash === "#admin") openAdmin();

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = loginForm.elements.passcode.value;
    if (v === passcode) {
      signedIn = true; try { sessionStorage.setItem("portfolio.admin", "1"); } catch (x) { /* ignore */ }
      loginForm.reset(); setStatus($("#login-status"), ""); showAdminView();
    } else { setStatus($("#login-status"), "Incorrect passcode.", "bad"); }
  });
  $("#admin-signout").addEventListener("click", function () {
    signedIn = false; try { sessionStorage.removeItem("portfolio.admin"); } catch (x) { /* ignore */ }
    showAdminView();
  });

  var tabs = { projects: [$("#tab-projects"), $("#panel-projects")], messages: [$("#tab-messages"), $("#panel-messages")] };
  Object.keys(tabs).forEach(function (k) {
    tabs[k][0].addEventListener("click", function () {
      Object.keys(tabs).forEach(function (o) {
        tabs[o][0].classList.toggle("active", o === k); tabs[o][0].setAttribute("aria-selected", String(o === k)); tabs[o][1].hidden = o !== k;
      });
    });
  });

  function download(name, data) {
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    var a = el("a", { href: URL.createObjectURL(blob), download: name });
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  function mini(label, cls, fn) { var b = el("button", { type: "button", class: "mini " + (cls || ""), text: label }); b.addEventListener("click", fn); return b; }

  /* projects admin */
  var pForm = $("#project-form"), pStatus = $("#project-status");
  function resetPForm() { pForm.reset(); pForm.elements.id.value = ""; pForm.elements.order.value = "10"; $("#form-title").textContent = "New project"; setStatus(pStatus, ""); }
  function editProject(p) {
    pForm.elements.id.value = p.id;
    ["title", "summary", "description", "github", "demo", "order"].forEach(function (k) { pForm.elements[k].value = p[k] || ""; });
    pForm.elements.tech.value = (p.tech || []).join(", ");
    pForm.elements.featured.checked = !!p.featured;
    $("#form-title").textContent = "Edit project"; setStatus(pStatus, "");
    pForm.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function cleanProject(f) {
    function t(v, n) { return String(v || "").replace(/\s+/g, " ").trim().slice(0, n); }
    function url(v) { v = t(v, 300); if (v && !/^https?:\/\//i.test(v)) throw new Error("Links must start with http:// or https://"); return v; }
    var title = t(f.title, 90); if (!title) throw new Error("Title is required.");
    var tech = String(f.tech || "").split(",").map(function (x) { return t(x, 24); }).filter(Boolean).slice(0, 10);
    var slug = (title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "project").slice(0, 60);
    return { title: title, slug: slug, summary: t(f.summary, 140), description: t(f.description, 500), tech: tech,
             github: url(f.github), demo: url(f.demo), featured: !!f.featured, order: parseInt(f.order, 10) || 99 };
  }
  function renderProjectList() {
    var list = clear($("#project-list")), items = getProjects();
    if (!items.length) list.appendChild(el("li", { class: "item-meta", text: "No projects yet. Add your first one." }));
    items.forEach(function (p) {
      list.appendChild(el("li", { class: "admin-item" }, [
        el("div", { class: "item-top" }, [el("h3", { text: p.title + (p.featured ? " (featured)" : "") }), el("span", { class: "item-meta", text: "Order " + p.order })]),
        el("p", { class: "item-meta", text: (p.tech || []).join(" / ") }),
        el("div", { class: "item-actions" }, [
          mini("Edit", "", function () { editProject(p); }),
          mini("Delete", "danger", function () {
            if (!confirm('Delete "' + p.title + '"?')) return;
            save(K_PROJ, getProjects().filter(function (x) { return x.id !== p.id; }));
            if (pForm.elements.id.value === p.id) resetPForm();
            renderProjects(); renderProjectList();
          })
        ])
      ]));
    });
  }
  pForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = pForm.elements;
    try {
      var data = cleanProject({ title: f.title.value, summary: f.summary.value, description: f.description.value, tech: f.tech.value,
                                github: f.github.value, demo: f.demo.value, order: f.order.value, featured: f.featured.checked });
      var all = getProjects(), id = f.id.value;
      if (id) { all = all.map(function (p) { return p.id === id ? Object.assign({ id: id }, data) : p; }); }
      else { all.push(Object.assign({ id: uid() }, data)); }
      save(K_PROJ, all);
      renderProjects(); renderProjectList(); resetPForm(); setStatus(pStatus, "Project saved. It is now live on the page.", "ok");
    } catch (err) { setStatus(pStatus, err.message, "bad"); }
  });
  $("#new-project").addEventListener("click", resetPForm);
  $("#cancel-edit").addEventListener("click", resetPForm);
  $("#export-projects").addEventListener("click", function () { download("projects.json", getProjects()); });
  $("#import-btn").addEventListener("click", function () { $("#import-file").click(); });
  $("#import-file").addEventListener("change", function (e) {
    var file = e.target.files[0]; if (!file) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var arr = JSON.parse(r.result); if (!Array.isArray(arr)) throw new Error("File must contain a list of projects.");
        var clean = arr.map(function (p) { return Object.assign({ id: p.id || uid() }, cleanProject(p)); });
        save(K_PROJ, clean); renderProjects(); renderProjectList(); setStatus(pStatus, "Imported " + clean.length + " projects.", "ok");
      } catch (err) { setStatus(pStatus, "Import failed: " + err.message, "bad"); }
    };
    r.readAsText(file); e.target.value = "";
  });
  $("#reset-projects").addEventListener("click", function () {
    if (!confirm("Replace all projects with the defaults from js/config.js?")) return;
    save(K_PROJ, clone(S.projects)); resetPForm(); renderProjects(); renderProjectList();
  });

  /* messages admin */
  function renderMessageList() {
    var list = clear($("#message-list")), items = getMessages();
    var unread = items.filter(function (m) { return !m.read; }).length, badge = $("#unread");
    badge.textContent = unread; badge.hidden = unread === 0;
    if (!items.length) list.appendChild(el("li", { class: "item-meta", text: "No messages yet. Send one from the contact form to test it." }));
    items.forEach(function (m) {
      function update(fn) { save(K_MSG, getMessages().map(function (x) { return x.id === m.id ? fn(x) : x; }).filter(Boolean)); renderMessageList(); }
      var reply = el("a", { class: "mini", href: "mailto:" + m.email + "?subject=" + encodeURIComponent("Re: " + m.subject), text: "Reply by email" });
      list.appendChild(el("li", { class: "admin-item" + (m.read ? "" : " unread") }, [
        el("div", { class: "item-top" }, [el("h3", { text: m.subject }), el("span", { class: "item-meta", text: new Date(m.created_at).toLocaleString() })]),
        el("p", { class: "item-meta", text: m.name + " <" + m.email + ">" }),
        el("p", { class: "item-body", text: m.message }),
        el("div", { class: "item-actions" }, [
          mini(m.read ? "Mark unread" : "Mark read", "", function () { update(function (x) { x.read = !x.read; return x; }); }),
          reply,
          mini("Delete", "danger", function () { if (confirm("Delete this message?")) update(function () { return null; }); })
        ])
      ]));
    });
  }
  $("#export-messages").addEventListener("click", function () { download("messages.json", getMessages()); });
  function refreshAdmin() { renderProjectList(); renderMessageList(); }
  renderMessageList();
})();
