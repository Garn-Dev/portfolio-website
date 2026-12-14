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

  // how I work
  var steps = document.getElementById("steps");
  if (S.process && S.process.length) {
    steps.innerHTML = S.process.map(function (s) {
      return "<li><strong>" + esc(s.name) + ".</strong> " + esc(s.text) + "</li>";
    }).join("");
  } else {
    document.getElementById("process").remove();
  }

  // about
  document.getElementById("about-text").innerHTML = S.about.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
  document.getElementById("skills").innerHTML = Object.keys(S.skills).map(function (k) {
    return "<h3>" + esc(k) + "</h3><p>" + S.skills[k].map(esc).join(", ") + "</p>";
  }).join("");

  // contact
  var rows = ['<li><span>Email</span><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a></li>"];
  S.links.forEach(function (l) {
    if (l.url) rows.push("<li><span>" + esc(l.label) + '</span><a href="' + esc(l.url) + '">' + esc(l.url.replace(/^https?:\/\/(www\.)?/, "")) + "</a></li>");
  });
  if (S.location) rows.push("<li><span>Based in</span>" + esc(S.location) + "</li>");
  document.getElementById("contact-list").innerHTML = rows.join("");
});
