document.addEventListener("DOMContentLoaded", () => {
  const S = window.SITE;
  const P = window.PROJECTS;

  document.title = `${S.name} | ${S.role}`;

  // Hero background map
  const heroMap = document.getElementById("hero-map");
  heroMap.innerHTML = window.blockoutSVG(9001, { rooms: 11 });
  heroMap.querySelector("svg").setAttribute("preserveAspectRatio", "xMidYMid slice");

  // Résumé button
  const resume = document.getElementById("resume-btn");
  if (S.resume) resume.href = S.resume; else resume.remove();

  // Stats
  document.getElementById("stats").innerHTML = S.stats
    .map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`)
    .join("");

  // Filters
  const tags = ["All", ...new Set(P.flatMap((p) => p.tags || []))];
  const filters = document.getElementById("filters");
  filters.innerHTML = tags
    .map((t, i) => `<button class="chip${i === 0 ? " active" : ""}" data-tag="${esc(t)}" aria-pressed="${i === 0}">${esc(t)}</button>`)
    .join("");

  // Project grid
  const grid = document.getElementById("grid");
  grid.innerHTML = P.map((p, i) => `
    <a class="card${p.featured ? " featured" : ""}" href="project.html?id=${encodeURIComponent(p.id)}" data-tags="${esc((p.tags || []).join("|"))}">
      <div class="card-media">${coverHTML(p, "card-img")}<span class="card-index mono">${String(i + 1).padStart(2, "0")}</span></div>
      <div class="card-body">
        <div class="card-meta mono"><span>${esc(p.engine)}</span><span>${esc(p.year)}</span></div>
        <h3>${esc(p.title)}</h3>
        <p class="card-sub">${esc(p.subtitle)}</p>
        ${p.featured ? `<p class="card-summary">${esc(p.summary)}</p>` : ""}
        <span class="card-link mono">View breakdown →</span>
      </div>
    </a>`).join("");

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    filters.querySelectorAll(".chip").forEach((c) => {
      c.classList.toggle("active", c === btn);
      c.setAttribute("aria-pressed", c === btn);
    });
    const tag = btn.dataset.tag;
    grid.querySelectorAll(".card").forEach((card) => {
      const show = tag === "All" || card.dataset.tags.split("|").includes(tag);
      card.hidden = !show;
    });
  });

  // About + skills
  document.getElementById("about-text").innerHTML = S.about.map((t) => `<p>${esc(t)}</p>`).join("");
  document.getElementById("skills").innerHTML = Object.entries(S.skills)
    .map(([group, items]) => `
      <div class="skill-group">
        <h3 class="mono">${esc(group)}</h3>
        <ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </div>`).join("");

  // Contact
  const mail = document.getElementById("contact-email");
  mail.textContent = S.email;
  mail.href = `mailto:${S.email}`;
  document.getElementById("links").innerHTML = S.links
    .filter((l) => l.url)
    .map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a></li>`)
    .join("");
});
