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
  if (p.gallery && p.gallery.length) {
    html += '<h2>Screenshots</h2><div class="gallery">' + p.gallery.map(function (g) {
      return '<figure><img src="' + esc(g.src) + '" alt="' + esc(g.caption || p.title) + '" loading="lazy">' +
        (g.caption ? "<figcaption>" + esc(g.caption) + "</figcaption>" : "") + "</figure>";
    }).join("") + "</div>";
  }
  if (p.learnings && p.learnings.length) html += "<h2>From playtesting</h2>" + list(p.learnings);
  html += "</div></div>";

  html += '<div class="wrap more"><a href="project.html?id=' + encodeURIComponent(prev.id) + '">Previous: ' + esc(prev.title) + "</a>" +
    '<a href="project.html?id=' + encodeURIComponent(next.id) + '">Next: ' + esc(next.title) + "</a></div>";

  root.innerHTML = html;
});
