(function () {
  const D = window.SITE_DATA || {};
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  const postCard = (p, base) => `
    <a class="post-card reveal" href="${base}post.html?p=${encodeURIComponent(p.slug)}">
      <div class="post-meta"><time datetime="${esc(p.date)}">${esc(fmtDate(p.date))}</time>${p.readingTime ? `<span>· ${esc(p.readingTime)}</span>` : ""}</div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <div class="tl-tags">${(p.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
    </a>`;
  const isPlaceholder = (s) => /^\s*\[.*\]\s*$/.test(String(s ?? ""));

  // ---- Theme ----
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  } catch (_) {}
  $("#theme-toggle")?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (_) {}
  });

  // ---- Mobile nav ----
  const toggle = $(".nav-toggle"), menu = $("#nav-menu");
  toggle?.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    menu.classList.remove("open"); toggle?.setAttribute("aria-expanded", "false");
  }));

  // ---- Simple bindings ----
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    const val = key === "brand" ? D.initials : D[key];
    if (val !== undefined && val !== "") el.textContent = val;
  });
  if (D.name) {
    document.title = `${D.name} · Portfolio`;
    const av = $("#avatar"); if (av) { av.alt = `Portrait of ${D.name}`; if (D.avatar) av.src = D.avatar; }
  }
  if (D.location && !isPlaceholder(D.location)) {
    $("#hero-location").innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>${esc(D.location)}`;
  }

  // ---- Social icons ----
  const icons = {
    linkedin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    github: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>',
    email: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    website: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    scholar: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3zm-6.5 9.9v4.2L12 21l6.5-3.9v-4.2L12 16.5l-6.5-3.6z"/></svg>',
    twitter: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.5 8.6L23 22h-6.8l-5.3-7-6.1 7H1.7l8-9.2L1 2h7l4.8 6.4L18.9 2zm-1.2 18h1.9L7.4 3.9H5.4L17.7 20z"/></svg>'
  };
  const hrefFor = (k, v) => (k === "email" ? `mailto:${v}` : v);
  const links = D.links || {};
  $("#hero-socials").innerHTML = Object.entries(links)
    .filter(([, v]) => v)
    .map(([k, v]) => `<a href="${esc(hrefFor(k, v))}" target="_blank" rel="noopener" aria-label="${esc(k)}" title="${esc(k)}">${icons[k] || icons.website}</a>`)
    .join("");

  // ---- About ----
  $("#about-text").innerHTML = (D.about || []).map((p) => `<p>${esc(p)}</p>`).join("");
  $("#about-stats").innerHTML = (D.stats || []).map((s) =>
    `<div class="stat"><div class="stat-value">${esc(s.value)}</div><div class="stat-label">${esc(s.label)}</div></div>`).join("");

  // ---- Experience ----
  $("#experience-list").innerHTML = (D.experience || []).map((e) => `
    <li class="tl-item reveal">
      <article class="tl-card">
        <div class="tl-head">
          <h3 class="tl-role">${esc(e.role)}</h3>
          <span class="tl-period">${esc(e.period)}</span>
        </div>
        <div class="tl-company">
          <strong>${esc(e.company)}</strong>
          ${e.type ? `<span class="dot">${esc(e.type)}</span>` : ""}
          ${e.location ? `<span class="dot">${esc(e.location)}</span>` : ""}
        </div>
        ${e.description ? `<p class="tl-desc">${esc(e.description)}</p>` : ""}
        ${(e.bullets || []).length ? `<ul class="tl-bullets">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
        ${(e.tags || []).length ? `<div class="tl-tags">${e.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>` : ""}
      </article>
    </li>`).join("");

  // ---- Latest learning posts ----
  const latest = $("#latest-posts");
  if (latest) {
    const posts = (window.POSTS || []).slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
    if (posts.length) latest.innerHTML = posts.map((p) => postCard(p, "learning/")).join("");
    else { $("#learning")?.remove(); }
  }

  // ---- Projects ----
  $("#projects-grid").innerHTML = (D.projects || []).map((p) => `
    <article class="project-card reveal">
      <div class="tl-tags">${(p.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.description)}</p>
      <div class="project-links">
        ${p.links?.live ? `<a href="${esc(p.links.live)}" target="_blank" rel="noopener">Live ↗</a>` : ""}
        ${p.links?.code ? `<a href="${esc(p.links.code)}" target="_blank" rel="noopener">Code ↗</a>` : ""}
      </div>
    </article>`).join("");

  // ---- Education & certs ----
  const capIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>';
  const badgeIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/></svg>';
  $("#education-list").innerHTML = (D.education || []).map((e) => `
    <li><span class="edu-icon">${capIcon}</span>
      <div class="edu-body"><strong>${esc(e.school)}</strong><span>${esc(e.degree)}</span>
      ${e.note ? `<span>${esc(e.note)}</span>` : ""}<span class="period">${esc(e.period)}</span></div></li>`).join("");
  $("#cert-list").innerHTML = (D.certifications || []).map((c) => `
    <li><span class="edu-icon">${badgeIcon}</span>
      <div class="edu-body"><strong>${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.name)}</a>` : esc(c.name)}</strong>
      <span>${esc(c.issuer)}</span><span class="period">${esc(c.year)}</span></div></li>`).join("");

  // ---- Publications & books ----
  const bookIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';
  const pubList = $("#pub-list");
  if (pubList) pubList.innerHTML = (D.publications || []).map((p) => `
    <li>
      <span class="pub-title">${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</span>
      <span class="pub-venue">${esc(p.venue)}</span>
      <span class="pub-year">${esc(p.year)}</span>
    </li>`).join("");
  const bookList = $("#book-list");
  if (bookList) bookList.innerHTML = (D.books || []).map((b) => `
    <li><span class="edu-icon">${bookIcon}</span>
      <div class="edu-body"><strong>${esc(b.title)}</strong><span>${esc(b.authors)}</span><span>${esc(b.publisher)}</span><span class="period">${esc(b.year)}</span></div></li>`).join("");
  if (!(D.publications || []).length && !(D.books || []).length) {
    $("#publications")?.remove(); document.querySelector('.nav-menu a[href="#publications"]')?.parentElement.remove();
  }
  if (!(D.certifications || []).length) $("#cert-col")?.remove();

  // ---- Contact actions ----
  const ca = [];
  if (links.email) ca.push(`<a class="btn btn-light" href="mailto:${esc(links.email)}">${icons.email} Email me</a>`);
  if (links.linkedin) ca.push(`<a class="btn ${links.email ? "btn-outline-light" : "btn-light"}" href="${esc(links.linkedin)}" target="_blank" rel="noopener">${icons.linkedin} Connect on LinkedIn</a>`);
  if (links.github) ca.push(`<a class="btn btn-outline-light" href="${esc(links.github)}" target="_blank" rel="noopener">${icons.github} GitHub</a>`);
  if (links.scholar) ca.push(`<a class="btn btn-outline-light" href="${esc(links.scholar)}" target="_blank" rel="noopener">${icons.scholar} Google Scholar</a>`);
  $("#contact-actions").innerHTML = ca.join("");

  // ---- Footer year ----
  $("#year").textContent = new Date().getFullYear();

  // ---- Scroll reveal ----
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // ---- Active nav link ----
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll('.nav-menu a[href^="#"]')];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach((s) => spy.observe(s));

  // ---- Placeholder hint ----
  if (isPlaceholder(D.headline)) {
    const note = document.createElement("div");
    note.className = "placeholder-note";
    note.textContent = "Template content detected — edit js/data.js to replace the [bracketed] placeholders with your LinkedIn details.";
    document.querySelector(".hero .container")?.prepend(note);
  }
})();
