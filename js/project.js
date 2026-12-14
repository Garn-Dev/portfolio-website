document.addEventListener("DOMContentLoaded", function () {
  var S = window.SITE;
  var P = window.PROJECTS;
  var root = document.getElementById("project");
  var id = new URLSearchParams(location.search).get("id");
  var idx = -1;
  P.forEach(function (p, i) { if (p.id === id) idx = i; });

  if (idx < 0) {
    root.innerHTML = '<div class="wrap p-head"><h1>Not found</h1><p><a href="./#work">Back to work</a></p></div>';
    return;
  }

  var p = P[idx];
  var prev = P[(idx - 1 + P.length) % P.length];
  var next = P[(idx + 1) % P.length];
  document.title = p.title + " - " + S.name;

  function list(items) {
    return "<ul>" + items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
  }

  var facts = [["Role", p.role], ["Engine", p.engine], ["Genre", p.genre], ["Team", p.team], ["Time", p.duration], ["Year", p.year]]
    .filter(function (f) { return f[1]; })
    .map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("");

  var html = "";
  html += '<div class="wrap p-head"><a class="back" href="./#work">Back to work</a>' +
    "<h1>" + esc(p.title) + '</h1><p class="sub">' + esc(p.subtitle) + "</p></div>";

  html += '<div class="wrap"><figure class="p-cover">' + coverHTML(p, "cover-img") +
    (p.cover ? "" : "<figcaption>Layout sketch</figcaption>") + "</figure>" +
    '<dl class="facts">' + facts + "</dl></div>";

  html += '<div class="wrap"><div class="p-body">';
  html += "<h2>Overview</h2><p class=\"summary\">" + esc(p.summary) + "</p>";
  var shots = (p.gallery || []).map(function (g) {
    return typeof g === "string" ? { src: g, caption: "" } : g;
  });
  if (shots.length) {
    html += '<h2>Screenshots</h2><div class="gallery">' + shots.map(function (g, i) {
      return '<figure><button class="shot" data-i="' + i + '" aria-label="Open image ' + (i + 1) + '">' +
        '<img src="' + esc(g.src) + '" alt="' + esc(g.caption || p.title + " screenshot " + (i + 1)) + '" loading="lazy"></button>' +
        (g.caption ? "<figcaption>" + esc(g.caption) + "</figcaption>" : "") + "</figure>";
    }).join("") + "</div>";
  }
  if (p.goals && p.goals.length) html += "<h2>Goals</h2>" + list(p.goals);
  if (p.video) {
    html += '<h2>Playthrough</h2><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(p.video) +
      '" title="' + esc(p.title) + ' playthrough" allowfullscreen loading="lazy"></iframe></div>';
  }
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

// Full-size image viewer for the gallery.
function setupViewer(shots) {
  var box = document.createElement("div");
  box.className = "viewer";
  box.hidden = true;
  box.innerHTML =
    '<div class="viewer-bar"><span class="viewer-count"></span><button class="viewer-close">Close</button></div>' +
    '<div class="viewer-stage"><button class="viewer-prev" aria-label="Previous image">Prev</button>' +
    '<img alt=""><button class="viewer-next" aria-label="Next image">Next</button></div>' +
    '<p class="viewer-cap"></p>';
  document.body.appendChild(box);

  var img = box.querySelector("img");
  var cap = box.querySelector(".viewer-cap");
  var count = box.querySelector(".viewer-count");
  var current = 0;
  var multi = shots.length > 1;
  box.querySelector(".viewer-prev").hidden = !multi;
  box.querySelector(".viewer-next").hidden = !multi;

  function show(i) {
    current = (i + shots.length) % shots.length;
    img.src = shots[current].src;
    img.alt = shots[current].caption || "";
    cap.textContent = shots[current].caption || "";
    count.textContent = multi ? (current + 1) + " of " + shots.length : "";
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
    var btn = document.querySelector('.shot[data-i="' + current + '"]');
    if (btn) btn.focus();
  }

  document.querySelector(".gallery").addEventListener("click", function (e) {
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
