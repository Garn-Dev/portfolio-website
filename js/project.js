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

  var facts = [["Role", p.role], ["Engine", p.engine], ["Genre", p.genre], ["Team", p.team], ["Time", p.duration], ["Year", p.year]]
    .filter(function (f) { return f[1]; })
    .map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("");

  var html = "";
  var cats = (p.categories && p.categories.length ? p.categories : [p.genre, p.engine, p.year])
    .filter(Boolean)
    .map(function (c) { return "<span>" + esc(c) + "</span>"; })
    .join('<span class="sep" aria-hidden="true">|</span>');
  html += '<div class="wrap p-head"><a class="back" href="index.html#work">Back to work</a>' +
    "<h1>" + esc(p.title) + "</h1>" +
    (cats ? '<p class="cats">' + cats + "</p>" : "") +
    '<p class="sub">' + esc(p.subtitle) + "</p></div>";

  html += '<div class="wrap"><div class="media" id="media"></div><dl class="facts">' + facts + "</dl></div>";

  html += '<div class="wrap"><div class="p-body">';
  html += '<h2>Overview</h2><p class="summary">' + esc(p.summary) + "</p>";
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
  buildMedia(document.getElementById("media"), mediaItems(p), p);
});

// Collect everything shown in the media player, in order:
// the project's main video, its cover image, then each gallery entry.
function mediaItems(p) {
  var items = [];
  if (p.video) items.push({ type: "youtube", id: p.video, caption: "Playthrough" });
  if (p.cover) items.push({ type: "image", src: p.cover, caption: "" });
  (p.gallery || []).forEach(function (g) {
    if (typeof g === "string") g = { src: g };
    if (g.youtube) items.push({ type: "youtube", id: g.youtube, caption: g.caption || "" });
    else if (/\.(mp4|webm|mov)$/i.test(g.src || "")) items.push({ type: "file", src: g.src, caption: g.caption || "" });
    else if (g.src) items.push({ type: "image", src: g.src, caption: g.caption || "" });
  });
  if (!items.length) items.push({ type: "map", caption: "Layout sketch" });
  return items;
}

function buildMedia(el, items, p) {
  var multi = items.length > 1;
  var current = -1;

  el.innerHTML =
    '<div class="stage" tabindex="0" aria-label="Media viewer">' +
      '<div class="stage-inner"></div>' +
      (multi ? '<button class="stage-prev" aria-label="Previous">&lsaquo;</button><button class="stage-next" aria-label="Next">&rsaquo;</button>' : "") +
      '<button class="stage-full" aria-label="Full screen">Full screen</button>' +
    "</div>" +
    '<div class="media-info"><span class="media-cap"></span><span class="media-count"></span></div>' +
    (multi
      ? '<div class="strip-wrap"><button class="strip-left" aria-label="Scroll thumbnails left">&lsaquo;</button>' +
        '<div class="strip">' + items.map(thumbHTML).join("") + "</div>" +
        '<button class="strip-right" aria-label="Scroll thumbnails right">&rsaquo;</button></div>'
      : "");

  var stage = el.querySelector(".stage");
  var inner = el.querySelector(".stage-inner");
  var cap = el.querySelector(".media-cap");
  var count = el.querySelector(".media-count");
  var strip = el.querySelector(".strip");

  function thumbHTML(it, i) {
    var pic;
    if (it.type === "image") pic = '<img src="' + esc(it.src) + '" alt="" loading="lazy">';
    else if (it.type === "youtube") pic = '<img src="https://i.ytimg.com/vi/' + esc(it.id) + '/mqdefault.jpg" alt="" loading="lazy">';
    else if (it.type === "file") pic = '<video src="' + esc(it.src) + '#t=0.5" preload="metadata" muted playsinline></video>';
    else pic = '<div class="cover-gen">' + window.blockoutSVG(p.mapSeed || 1) + "</div>";
    var play = it.type === "youtube" || it.type === "file" ? '<span class="play" aria-hidden="true"></span>' : "";
    return '<button class="thumb-btn" data-i="' + i + '" aria-label="Show item ' + (i + 1) + (it.caption ? ": " + esc(it.caption) : "") + '">' + pic + play + "</button>";
  }

  function show(i) {
    i = (i + items.length) % items.length;
    if (i === current) return;
    current = i;
    var it = items[i];
    if (it.type === "image") inner.innerHTML = '<img src="' + esc(it.src) + '" alt="' + esc(it.caption || p.title) + '">';
    else if (it.type === "youtube") inner.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(it.id) + '?rel=0" title="' + esc(it.caption || p.title) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    else if (it.type === "file") inner.innerHTML = '<video src="' + esc(it.src) + '" controls playsinline preload="metadata"></video>';
    else inner.innerHTML = '<div class="cover-gen">' + window.blockoutSVG(p.mapSeed || 1) + "</div>";
    stage.classList.toggle("is-video", it.type === "youtube" || it.type === "file");
    cap.textContent = it.caption || "";
    count.textContent = multi ? (i + 1) + " / " + items.length : "";
    if (strip) {
      strip.querySelectorAll(".thumb-btn").forEach(function (b) {
        var on = +b.dataset.i === i;
        b.classList.toggle("active", on);
        b.setAttribute("aria-current", on ? "true" : "false");
        if (on) {
          var left = b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2;
          strip.scrollTo({ left: left, behavior: "smooth" });
        }
      });
    }
  }

  if (multi) {
    el.querySelector(".stage-prev").addEventListener("click", function () { show(current - 1); });
    el.querySelector(".stage-next").addEventListener("click", function () { show(current + 1); });
    strip.addEventListener("click", function (e) {
      var b = e.target.closest(".thumb-btn");
      if (b) show(+b.dataset.i);
    });
    var step = function () { return Math.max(200, strip.clientWidth * 0.8); };
    el.querySelector(".strip-left").addEventListener("click", function () { strip.scrollBy({ left: -step(), behavior: "smooth" }); });
    el.querySelector(".strip-right").addEventListener("click", function () { strip.scrollBy({ left: step(), behavior: "smooth" }); });
    var updateArrows = function () {
      var over = strip.scrollWidth > strip.clientWidth + 2;
      el.querySelector(".strip-wrap").classList.toggle("overflow", over);
      el.querySelector(".strip-left").disabled = strip.scrollLeft <= 2;
      el.querySelector(".strip-right").disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2;
    };
    strip.addEventListener("scroll", updateArrows);
    window.addEventListener("resize", updateArrows);
    setTimeout(updateArrows, 50);
    el.addEventListener("keydown", function (e) {
      if (e.target.tagName === "IFRAME" || e.target.tagName === "VIDEO") return;
      if (e.key === "ArrowLeft") { show(current - 1); e.preventDefault(); }
      else if (e.key === "ArrowRight") { show(current + 1); e.preventDefault(); }
    });
  }

  var fullBtn = el.querySelector(".stage-full");
  fullBtn.addEventListener("click", function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (stage.requestFullscreen) stage.requestFullscreen();
  });
  document.addEventListener("fullscreenchange", function () {
    fullBtn.textContent = document.fullscreenElement === stage ? "Exit full screen" : "Full screen";
  });

  show(0);
}
