document.addEventListener("DOMContentLoaded", function () {
  var S = window.SITE;
  var P = window.PROJECTS;

  document.title = S.name + " - " + S.role;

  var intro = ['<a href="mailto:' + esc(S.email) + '">Email</a>'];
  if (S.resume) intro.push('<a href="' + esc(S.resume) + '">Resume (PDF)</a>');
  S.links.forEach(function (l) {
    if (l.url) intro.push('<a href="' + esc(l.url) + '">' + esc(l.label) + "</a>");
  });
  document.getElementById("intro-links").innerHTML = intro.join("");

  // work
  var tags = ["All"];
  P.forEach(function (p) {
    (p.tags || []).forEach(function (t) { if (tags.indexOf(t) < 0) tags.push(t); });
  });
  var filters = document.getElementById("filters");
  filters.innerHTML = tags.map(function (t, i) {
    return '<button class="' + (i === 0 ? "active" : "") + '" data-tag="' + esc(t) + '">' + esc(t) + "</button>";
  }).join("");

  var grid = document.getElementById("grid");
  grid.innerHTML = P.map(function (p) {
    return '<a class="item" href="project.html?id=' + encodeURIComponent(p.id) + '" data-tags="' + esc((p.tags || []).join("|")) + '">' +
      '<div class="thumb">' + coverHTML(p, "") + "</div>" +
      "<h3>" + esc(p.title) + "</h3>" +
      '<div class="line">' + esc(p.engine) + ", " + esc(p.year) + "</div>" +
      "<p>" + esc(p.subtitle) + "</p></a>";
  }).join("");

  filters.addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    filters.querySelectorAll("button").forEach(function (b) { b.classList.toggle("active", b === btn); });
    var tag = btn.dataset.tag;
    grid.querySelectorAll(".item").forEach(function (el) {
      el.hidden = !(tag === "All" || el.dataset.tags.split("|").indexOf(tag) > -1);
    });
  });
});
