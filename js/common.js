// Shared helpers used by both pages.
function esc(str) {
  return String(str == null ? "" : str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function coverHTML(p, cls) {
  if (p.cover) {
    return `<img class="${cls || ""}" src="${esc(p.cover)}" alt="${esc(p.title)} screenshot" loading="lazy" />`;
  }
  return `<div class="${cls || ""} cover-gen">${window.blockoutSVG(p.mapSeed || 1)}</div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const S = window.SITE;
  document.querySelectorAll("[data-site]").forEach((el) => {
    el.textContent = S[el.dataset.site] || "";
  });
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
