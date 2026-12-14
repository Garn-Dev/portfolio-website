document.addEventListener("DOMContentLoaded", function () {
  var S = window.SITE;
  var P = window.PROJECTS;
  var root = document.getElementById("project");
  var id = new URLSearchParams(location.search).get("id");
  var idx = -1;
  P.forEach(function (p, i) { if (p.id === id) idx = i; });

  if (idx < 0) {
    root.innerHTML = '<div class="wrap p-head"><h1>Not found</h1><p><a href="index.html#work">Back to work</a></p></div>';
    return;
  }

  var p = P[idx];
  var prev = P[(idx - 1 + P.length) % P.length];
  var next = P[(idx + 1) % P.length];
  document.title = p.title + " - " + S.name;

  function list(items) {
    return "<ul>" + items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
  }

  var facts = [["Role", p.role], ["Engine", p.engine], ["Genre", p.genre], ["Team", p.team]]
    .filter(function (f) { return f[1]; })
    .map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("");

  var html = "";
  var cats = (p.categories && p.categories.length ? p.categories : [p.genre, p.engine])
    .filter(Boolean)
    .map(function (c) { return "<span>" + esc(c) + "</span>"; })
    .join('<span class="sep" aria-hidden="true">|</span>');
  html += '<div class="wrap p-head">' +
    "<h1>" + esc(p.title) + "</h1>" +
    (cats ? '<p class="cats">' + cats + "</p>" : "") +
    '<p class="sub">' + esc(p.subtitle) + "</p></div>";

  // Media: one big item at the top (video first, else cover image),
  // the rest as a 2-column grid under the overview.
  var items = mediaItems(p);
  var heroIdx = -1;
  items.forEach(function (it, i) { if (heroIdx < 0 && it.type !== "image") heroIdx = i; });
  if (heroIdx < 0 && p.cover) heroIdx = 0;
  var hero = heroIdx > -1 ? items[heroIdx] : { type: "video-placeholder" };
  var rest = items.filter(function (_, i) { return i !== heroIdx; });

  html += '<div class="wrap">';
  if (hero) html += '<div class="hero-media">' + mediaHTML(hero, p, -1) + "</div>";
  html += '<dl class="facts">' + facts + "</dl></div>";

  html += '<div class="wrap"><div class="p-body">';
  html += '<h2>Overview</h2><p class="summary">' + esc(p.summary) + "</p>";
  html += "</div></div>";

  var shots = rest.filter(function (it) { return it.type === "image"; });
  if (rest.length) {
    html += '<div class="wrap"><div class="shots">' + rest.map(function (it) {
      return mediaHTML(it, p, it.type === "image" ? shots.indexOf(it) : -1);
    }).join("") + "</div></div>";
  }

  html += '<div class="wrap"><div class="p-body">';
  if (p.goals && p.goals.length) html += "<h2>Goals</h2>" + list(p.goals);
  if (p.beats && p.beats.length) {
    html += '<h2>Flow</h2><ol class="beats">' + p.beats.map(function (b) {
      return "<li><strong>" + esc(b.name) + ".</strong> " + esc(b.note) + "</li>";
    }).join("") + "</ol>";
  }
  if (p.learnings && p.learnings.length) html += "<h2>From playtesting</h2>" + list(p.learnings);
  html += "</div></div>";

  html += '<div class="wrap more"><a href="project.html?id=' + encodeURIComponent(prev.id) + '">Previous: ' + esc(prev.title) + "</a>" +
    '<a href="project.html?id=' + encodeURIComponent(next.id) + '">Next: ' + esc(next.title) + "</a></div>";

  root.innerHTML = html;
  if (shots.length) setupViewer(shots);
});

// Everything listed for a level, in order: main video, cover image, gallery.
function mediaItems(p) {
  var items = [];
  if (p.video) items.push({ type: "youtube", id: p.video, caption: "" });
  if (p.cover) items.push({ type: "image", src: p.cover, caption: "" });
  (p.gallery || []).forEach(function (g) {
    if (typeof g === "string") g = { src: g };
    if (g.youtube) items.push({ type: "youtube", id: g.youtube, caption: g.caption || "" });
    else if (/\.(mp4|webm|mov)$/i.test(g.src || "")) items.push({ type: "file", src: g.src, caption: g.caption || "" });
    else if (g.src) items.push({ type: "image", src: g.src, caption: g.caption || "" });
  });
  return items;
}

function mediaHTML(it, p, shotIndex) {
  var cap = it.caption ? "<figcaption>" + esc(it.caption) + "</figcaption>" : "";
  if (it.type === "youtube") {
    return '<figure class="m-video"><div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(it.id) +
      '?rel=0" title="' + esc(it.caption || p.title + " video") + '" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>' + cap + "</figure>";
  }
  if (it.type === "file") {
    return '<figure class="m-video"><div class="frame"><video src="' + esc(it.src) + '" controls playsinline preload="metadata"></video></div>' + cap + "</figure>";
  }
  if (it.type === "video-placeholder") {
    return '<figure class="m-video"><div class="frame video-ph"><span class="ph-play" aria-hidden="true"></span>' +
      "<span>Video coming soon</span></div></figure>";
  }
  if (it.type === "map") {
    return '<figure class="m-map"><div class="frame cover-gen">' + window.blockoutSVG(p.mapSeed || 1) + "</div><figcaption>Layout sketch</figcaption></figure>";
  }
  var img = '<img src="' + esc(it.src) + '" alt="' + esc(it.caption || p.title) + '" loading="lazy">';
  if (shotIndex < 0) return '<figure class="m-image">' + img + cap + "</figure>";
  return '<figure class="m-image"><button class="shot" data-i="' + shotIndex + '" aria-label="View full size' +
    (it.caption ? ": " + esc(it.caption) : "") + '">' + img + "</button>" + cap + "</figure>";
}

// Full-size viewer for the screenshot grid.
function setupViewer(shots) {
  var box = document.createElement("div");
  box.className = "viewer";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.innerHTML =
    '<div class="viewer-bar"><span class="viewer-count"></span><button class="viewer-close">Close</button></div>' +
    '<div class="viewer-stage"><button class="viewer-prev" aria-label="Previous image">&lsaquo;</button>' +
    '<img alt=""><button class="viewer-next" aria-label="Next image">&rsaquo;</button></div>' +
    '<p class="viewer-cap"></p>';
  document.body.appendChild(box);

  var img = box.querySelector("img");
  var cap = box.querySelector(".viewer-cap");
  var count = box.querySelector(".viewer-count");
  var multi = shots.length > 1;
  var current = 0;
  box.querySelector(".viewer-prev").hidden = !multi;
  box.querySelector(".viewer-next").hidden = !multi;

  function show(i) {
    current = (i + shots.length) % shots.length;
    img.src = shots[current].src;
    img.alt = shots[current].caption || "";
    cap.textContent = shots[current].caption || "";
    count.textContent = multi ? (current + 1) + " / " + shots.length : "";
  }
  function open(i) {
    show(i);
    box.hidden = false;
    document.body.style.overflow = "hidden";
    box.querySelector(".viewer-close").focus();
  }
  function close() {
    box.hidden = true;
    document.body.style.overflow = "";
    var b = document.querySelector('.shot[data-i="' + current + '"]');
    if (b) b.focus();
  }

  document.querySelector(".shots").addEventListener("click", function (e) {
    var b = e.target.closest(".shot");
    if (b) open(+b.dataset.i);
  });
  box.querySelector(".viewer-close").addEventListener("click", close);
  box.querySelector(".viewer-prev").addEventListener("click", function () { show(current - 1); });
  box.querySelector(".viewer-next").addEventListener("click", function () { show(current + 1); });
  box.addEventListener("click", function (e) {
    if (e.target === box || e.target.classList.contains("viewer-stage")) close();
  });
  document.addEventListener("keydown", function (e) {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft" && multi) show(current - 1);
    else if (e.key === "ArrowRight" && multi) show(current + 1);
  });
}
