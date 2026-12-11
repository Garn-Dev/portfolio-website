document.addEventListener("DOMContentLoaded", () => {
  const S = window.SITE;
  const P = window.PROJECTS;
  const root = document.getElementById("project");
  const id = new URLSearchParams(location.search).get("id");
  const idx = P.findIndex((p) => p.id === id);

  if (idx === -1) {
    root.innerHTML = `<section class="section"><h1>Level not found</h1><p><a class="btn" href="index.html#work">← Back to all levels</a></p></section>`;
    return;
  }

  const p = P[idx];
  const prev = P[(idx - 1 + P.length) % P.length];
  const next = P[(idx + 1) % P.length];
  document.title = `${p.title} | ${S.name}`;

  const meta = [
    ["Role", p.role], ["Engine", p.engine], ["Genre", p.genre],
    ["Team", p.team], ["Duration", p.duration], ["Year", p.year],
  ].filter(([, v]) => v);

  const list = (items) => `<ul class="bullets">${items.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>`;

  root.innerHTML = `
    <section class="project-hero">
      <a class="back mono" href="index.html#work">← All levels</a>
      <h1>${esc(p.title)}</h1>
      <p class="lede">${esc(p.subtitle)}</p>
    </section>

    <figure class="project-cover">
      ${coverHTML(p, "cover-img")}
      <figcaption class="mono">${p.cover ? "" : "Top-down blockout · ● start ▲ objective · dashed = critical path"}</figcaption>
    </figure>

    <section class="project-body">
      <aside class="meta">
        <dl>${meta.map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      </aside>

      <div class="content">
        <h2 class="mono kicker">Overview</h2>
        <p class="big">${esc(p.summary)}</p>

        ${p.goals && p.goals.length ? `<h2 class="mono kicker">Design goals</h2>${list(p.goals)}` : ""}

        ${p.video ? `
          <h2 class="mono kicker">Playthrough</h2>
          <div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(p.video)}" title="${esc(p.title)} playthrough" allowfullscreen loading="lazy"></iframe></div>` : ""}

        ${p.beats && p.beats.length ? `
          <h2 class="mono kicker">Level flow</h2>
          <ol class="beats">${p.beats.map((b, i) => `
            <li><span class="beat-num mono">${String(i + 1).padStart(2, "0")}</span>
              <div><h3>${esc(b.name)}</h3><p>${esc(b.note)}</p></div></li>`).join("")}
          </ol>` : ""}

        ${p.gallery && p.gallery.length ? `
          <h2 class="mono kicker">Gallery</h2>
          <div class="gallery">${p.gallery.map((g) => `
            <figure><img src="${esc(g.src)}" alt="${esc(g.caption || p.title)}" loading="lazy" />
            ${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`).join("")}
          </div>` : ""}

        ${p.learnings && p.learnings.length ? `<h2 class="mono kicker">Playtest learnings</h2>${list(p.learnings)}` : ""}
      </div>
    </section>

    <nav class="pager">
      <a href="project.html?id=${encodeURIComponent(prev.id)}"><span class="mono">← Previous</span><strong>${esc(prev.title)}</strong></a>
      <a href="project.html?id=${encodeURIComponent(next.id)}" class="next"><span class="mono">Next →</span><strong>${esc(next.title)}</strong></a>
    </nav>`;
});
