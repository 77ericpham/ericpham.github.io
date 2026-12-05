(function () {
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  const posts = (window.POSTS || []).slice().sort((a, b) => b.date.localeCompare(a.date));
  const tagsHtml = (tags) => (tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("");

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

  $("#year").textContent = new Date().getFullYear();

  const card = (p) => `
    <a class="post-card" href="post.html?p=${encodeURIComponent(p.slug)}">
      <div class="post-meta"><time datetime="${esc(p.date)}">${esc(fmtDate(p.date))}</time>${p.readingTime ? `<span>· ${esc(p.readingTime)}</span>` : ""}</div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <div class="tl-tags">${tagsHtml(p.tags)}</div>
    </a>`;

  // ---- List page ----
  const list = $("#post-list");
  if (list) {
    const filter = $("#tag-filter");
    const allTags = [...new Set(posts.flatMap((p) => p.tags || []))].sort();
    let active = new URLSearchParams(location.search).get("tag") || "";

    const render = () => {
      const shown = active ? posts.filter((p) => (p.tags || []).includes(active)) : posts;
      list.innerHTML = shown.map(card).join("");
      $("#empty-note").hidden = shown.length > 0;
      filter.innerHTML = ["", ...allTags].map((t) =>
        `<button type="button" class="tag-btn${t === active ? " active" : ""}" data-tag="${esc(t)}" aria-pressed="${t === active}">${t ? esc(t) : "All"}</button>`).join("");
    };
    filter.addEventListener("click", (e) => {
      const btn = e.target.closest(".tag-btn");
      if (!btn) return;
      active = btn.dataset.tag;
      const url = new URL(location.href);
      active ? url.searchParams.set("tag", active) : url.searchParams.delete("tag");
      history.replaceState(null, "", url);
      render();
    });
    if (allTags.length < 2) filter.remove();
    render();
  }

  // ---- Post page ----
  const body = $("#article-body");
  if (body) {
    const slug = new URLSearchParams(location.search).get("p");
    const idx = posts.findIndex((p) => p.slug === slug);
    const post = posts[idx];
    if (!post) {
      body.innerHTML = `<p>Post not found. <a href="./">See all posts</a>.</p>`;
      return;
    }
    document.title = `${post.title} · Pham Xuan Tri`;
    $('meta[name="description"]')?.setAttribute("content", post.summary || "");
    $("#article-head").innerHTML = `
      <div class="post-meta"><time datetime="${esc(post.date)}">${esc(fmtDate(post.date))}</time>${post.readingTime ? `<span>· ${esc(post.readingTime)}</span>` : ""}</div>
      <h1 class="page-title">${esc(post.title)}</h1>
      <div class="tl-tags">${(post.tags || []).map((t) => `<a class="chip" href="./?tag=${encodeURIComponent(t)}">${esc(t)}</a>`).join("")}</div>`;

    fetch(`posts/${encodeURIComponent(post.slug)}.md`)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then((md) => { body.innerHTML = window.marked ? marked.parse(md) : `<pre>${esc(md)}</pre>`; })
      .catch(() => { body.innerHTML = `<p>Couldn't load this post. <a href="./">Back to all posts</a>.</p>`; });

    const newer = posts[idx - 1], older = posts[idx + 1];
    $("#article-nav").innerHTML = `
      ${older ? `<a class="nav-older" href="post.html?p=${encodeURIComponent(older.slug)}"><span>← Older</span>${esc(older.title)}</a>` : "<span></span>"}
      ${newer ? `<a class="nav-newer" href="post.html?p=${encodeURIComponent(newer.slug)}"><span>Newer →</span>${esc(newer.title)}</a>` : ""}`;
  }
})();
