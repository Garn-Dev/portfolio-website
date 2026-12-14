function esc(str) {
  return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function coverHTML(p, cls) {
  if (p.cover) return '<img class="' + cls + '" src="' + esc(p.cover) + '" alt="' + esc(p.title) + '" loading="lazy">';
  return '<div class="' + cls + ' cover-gen">' + window.blockoutSVG(p.mapSeed || 1) + "</div>";
}

document.addEventListener("DOMContentLoaded", function () {
  var S = window.SITE;
  document.querySelectorAll("[data-site]").forEach(function (el) {
    el.textContent = S[el.dataset.site] || "";
  });
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Sections shared by the home, About and Contact pages. Each one only
  // fills in if that page has a spot for it.
  var title = document.title;
  if (title === "About" || title === "Contact") document.title = title + " - " + S.name;

  var steps = document.getElementById("steps");
  if (steps) {
    if (S.process && S.process.length) {
      steps.innerHTML = S.process.map(function (s) {
        return "<li><strong>" + esc(s.name) + ".</strong> " + esc(s.text) + "</li>";
      }).join("");
    } else {
      document.getElementById("process").remove();
    }
  }

  var about = document.getElementById("about-text");
  if (about) about.innerHTML = S.about.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");

  var skills = document.getElementById("skills");
  if (skills) {
    skills.innerHTML = Object.keys(S.skills).map(function (k) {
      return "<h3>" + esc(k) + "</h3><p>" + S.skills[k].map(esc).join(", ") + "</p>";
    }).join("");
  }

  var contact = document.getElementById("contact-list");
  if (contact) {
    var rows = ['<li><span>Email</span><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a></li>"];
    if (S.resume) rows.push('<li><span>Resume</span><a href="' + esc(S.resume) + '">Download (PDF)</a></li>');
    S.links.forEach(function (l) {
      if (l.url) rows.push("<li><span>" + esc(l.label) + '</span><a href="' + esc(l.url) + '">' + esc(l.url.replace(/^https?:\/\/(www\.)?/, "")) + "</a></li>");
    });
    if (S.location) rows.push("<li><span>Based in</span>" + esc(S.location) + "</li>");
    contact.innerHTML = rows.join("");
  }
});
