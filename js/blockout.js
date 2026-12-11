/*
 * Generates a top-down "blockout" map as an SVG string from a seed.
 * Used as artwork for projects that don't have a cover image yet.
 */
(function () {
  function rng(seed) {
    let s = (seed >>> 0) || 1;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >>> 17;
      s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  }

  function overlaps(a, b, pad) {
    return !(a.x + a.w + pad <= b.x || b.x + b.w + pad <= a.x ||
             a.y + a.h + pad <= b.y || b.y + b.h + pad <= a.y);
  }

  function center(r) { return { x: r.x + r.w / 2, y: r.y + r.h / 2 }; }

  window.blockoutSVG = function (seed, opts) {
    opts = opts || {};
    const W = 800, H = 500, G = 20;
    const r = rng(seed * 2654435761);
    const rooms = [];
    let tries = 0;
    const target = opts.rooms || 7 + Math.floor(r() * 4);

    // Place rooms left-to-right-ish so the critical path reads clearly.
    while (rooms.length < target && tries < 600) {
      tries++;
      const w = (3 + Math.floor(r() * 6)) * G;
      const h = (3 + Math.floor(r() * 5)) * G;
      const band = rooms.length / target;
      const x = Math.round((40 + band * (W - 80 - w) + (r() - 0.5) * 120) / G) * G;
      const y = Math.round((40 + r() * (H - 80 - h)) / G) * G;
      const room = { x: Math.max(G * 2, Math.min(x, W - w - G * 2)), y, w, h };
      if (!rooms.some((o) => overlaps(o, room, G * 2))) rooms.push(room);
    }
    rooms.sort((a, b) => a.x - b.x);

    let corridors = "";
    let path = "";
    for (let i = 0; i < rooms.length - 1; i++) {
      const a = center(rooms[i]), b = center(rooms[i + 1]);
      const midX = Math.round(((a.x + b.x) / 2) / G) * G;
      const d = `M${a.x},${a.y} H${midX} V${b.y} H${b.x}`;
      corridors += `<path d="${d}" class="bo-corr"/>`;
      path += (i === 0 ? `M${a.x},${a.y}` : "") + ` H${midX} V${b.y} H${b.x}`;
    }
    // A couple of optional side loops
    for (let i = 0; i < rooms.length - 2; i += 3) {
      const a = center(rooms[i]), b = center(rooms[i + 2]);
      corridors += `<path d="M${a.x},${a.y} V${b.y < a.y ? a.y - 60 : a.y + 60} H${b.x} V${b.y}" class="bo-side"/>`;
    }

    const roomEls = rooms.map((rm, i) => {
      const cover = [];
      const n = Math.floor(r() * 3);
      for (let k = 0; k < n; k++) {
        const cw = G * (1 + Math.floor(r() * 2)), ch = G;
        const cx = rm.x + G + Math.floor(r() * Math.max(1, (rm.w - 2 * G - cw) / G)) * G;
        const cy = rm.y + G + Math.floor(r() * Math.max(1, (rm.h - 2 * G - ch) / G)) * G;
        cover.push(`<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" class="bo-cover"/>`);
      }
      return `<g><rect x="${rm.x}" y="${rm.y}" width="${rm.w}" height="${rm.h}" class="bo-room"/>${cover.join("")}` +
        `<text x="${rm.x + 6}" y="${rm.y + 14}" class="bo-label">${String(i + 1).padStart(2, "0")}</text></g>`;
    }).join("");

    const s = center(rooms[0]), e = center(rooms[rooms.length - 1]);
    const id = "g" + seed;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="blockout" role="img" aria-label="Generated top-down level blockout">
      <defs>
        <pattern id="${id}s" width="${G}" height="${G}" patternUnits="userSpaceOnUse"><path d="M${G} 0H0V${G}" class="bo-grid"/></pattern>
        <pattern id="${id}l" width="${G * 5}" height="${G * 5}" patternUnits="userSpaceOnUse"><rect width="${G * 5}" height="${G * 5}" fill="url(#${id}s)"/><path d="M${G * 5} 0H0V${G * 5}" class="bo-grid-major"/></pattern>
      </defs>
      <rect width="${W}" height="${H}" class="bo-bg"/>
      <rect width="${W}" height="${H}" fill="url(#${id}l)"/>
      ${corridors}${roomEls}
      <path d="${path}" class="bo-path"/>
      <circle cx="${s.x}" cy="${s.y}" r="9" class="bo-start"/>
      <path d="M${e.x},${e.y - 12} L${e.x + 11},${e.y + 8} L${e.x - 11},${e.y + 8}Z" class="bo-goal"/>
    </svg>`;
  };
})();
