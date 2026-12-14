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
  document.querySelectorAll("[data-site]").forEach(function (el) {
    el.textContent = window.SITE[el.dataset.site] || "";
  });
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
