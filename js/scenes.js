/* =========================================================
   Background scenes (1600 × 900 SVG). Rotate every 5s.
   1. Outside the house in the snow (winter clothes)
   2. Dinner around the long table (casual, no hats)
   3. Couches in the living room (casual)
   ========================================================= */
(function () {
  const { character, mug, shade, K } = window.Peanuts;
  const W = 1600, H = 900;
  const byId = Object.fromEntries(window.PEOPLE.map(p => [p.id, p]));

  // Left-to-right orders per scene (ids from PEOPLE)
  const ORDER = {
    outside: ['joy', 'zubin', 'casey', 'sam', 'caroline', 'kiujoy', 'rebecca', 'sean', 'christiana', 'joyce', 'jaeyoung', 'gloria', 'sarah'],
    dining: ['sarah', 'sean', 'joyce', 'kiujoy', 'christiana', 'zubin', 'caroline', 'jaeyoung', 'gloria', 'sam', 'joy', 'rebecca', 'casey'],
    // living: 2 armchairs, 5 couch, 5 floor, 1 standing
    living: {
      armL: 'sarah', armR: 'rebecca',
      couch: ['joyce', 'caroline', 'gloria', 'jaeyoung', 'christiana'],
      floor: ['casey', 'zubin', 'joy', 'sam', 'sean'],
      stand: 'kiujoy',
    },
  };

  // deterministic randomness
  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  const svgOpen = (id, extraDefs = '') =>
    `<svg class="scene-svg" id="${id}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>` +
    `<pattern id="pnDots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.4" fill="#fff"/><circle cx="7" cy="7" r="1.4" fill="#fff"/></pattern>` +
    `<radialGradient id="glow-${id}"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>` +
    `<filter id="ink-${id}" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G"/></filter>` +
    extraDefs + `</defs><g filter="url(#ink-${id})">`;

  function place(person, x, y, opts, i, scale = 1) {
    return `<g transform="translate(${x} ${y}) scale(${scale})">${character(byId[person], opts)}</g>`;
  }

  /* ---------- props ---------- */
  function pine(x, b, h, o = {}) {
    const crown = o.crown ?? 0.6, wf = o.w ?? 0.34, col = o.color || '#2f5d45';
    const snow = o.snow ?? true;
    const top = b - h, ch = h * crown;
    let s = `<rect x="${x - 3.5}" y="${top + 10}" width="7" height="${h - 10}" fill="#6b4a33" stroke="${K}" stroke-width="1.5"/>`;
    const n = 4;
    for (let i = 0; i < n; i++) {
      const ty = top + i * (ch / n) * 0.85;
      const by = ty + (ch / n) * 1.45;
      const hw = wf * h * 0.5 * (0.35 + 0.65 * (i + 1) / n);
      s += `<path d="M ${x} ${ty} L ${x + hw} ${by} Q ${x} ${by + 8} ${x - hw} ${by} Z" fill="${col}" stroke="${o.stroke ?? K}" stroke-width="${o.sw ?? 2}" stroke-linejoin="round"/>`;
      if (snow) s += `<path d="M ${x - hw * 0.55} ${ty + (by - ty) * 0.55} Q ${x - hw * 0.2} ${ty + (by - ty) * 0.3} ${x} ${ty + 2} Q ${x + hw * 0.25} ${ty + (by - ty) * 0.32} ${x + hw * 0.6} ${ty + (by - ty) * 0.6}" stroke="#fff" stroke-width="${Math.max(3, h / 70)}" fill="none" stroke-linecap="round"/>`;
    }
    return s;
  }

  function star(cx, cy, r, fill = '#ffd54a') {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
      pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>`;
  }

  function xmasTree(x, b, h, seed = 7) {
    const r = rng(seed);
    const top = b - h;
    let s = `<rect x="${x - 9}" y="${b - h * 0.14}" width="18" height="${h * 0.14}" fill="#6b4a33" stroke="${K}" stroke-width="2"/>`;
    s += `<path d="M ${x - 34} ${b} L ${x + 34} ${b} L ${x + 26} ${b - 26} L ${x - 26} ${b - 26} Z" fill="#c0392b" stroke="${K}" stroke-width="2.2"/>`;
    const n = 4;
    const tiers = [];
    for (let i = 0; i < n; i++) {
      const ty = top + 16 + i * h * 0.17;
      const by = ty + h * 0.27;
      const hw = h * 0.38 * (0.35 + 0.65 * (i + 1) / n);
      tiers.push([ty, by, hw]);
      s += `<path d="M ${x} ${ty} L ${x + hw} ${by} Q ${x + hw * 0.5} ${by + 10} ${x} ${by + 4} Q ${x - hw * 0.5} ${by + 10} ${x - hw} ${by} Z" fill="#2e7d4f" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/>`;
    }
    // garland + ornaments + lights
    const cols = ['#d64541', '#f2c94c', '#4f7cc9', '#e88aa0', '#ffffff'];
    tiers.forEach(([ty, by, hw], i) => {
      const gy = by - (by - ty) * 0.25;
      s += `<path d="M ${x - hw * 0.72} ${gy - 6} Q ${x} ${gy + 10} ${x + hw * 0.72} ${gy - 12}" stroke="#f2c94c" stroke-width="2.6" fill="none" stroke-dasharray="2 5" stroke-linecap="round"/>`;
      for (let k = 0; k < 3 + i; k++) {
        const t = (k + 0.5) / (3 + i);
        const ox = x - hw * 0.8 + t * hw * 1.6, oy = by - 4 - r() * (by - ty) * 0.45;
        if (Math.abs(ox - x) > (oy - ty) / (by - ty) * hw * 0.95) continue;
        const c = cols[(k + i) % cols.length];
        s += `<circle class="twinkle" style="animation-delay:-${(r() * 3).toFixed(2)}s" cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="${(h / 55).toFixed(1)}" fill="${c}" stroke="${K}" stroke-width="1.4"/>`;
      }
    });
    s += `<circle cx="${x}" cy="${top + 10}" r="${h * 0.16}" fill="url(#treeGlow)" opacity=".9"/>`;
    s += star(x, top + 10, h * 0.075);
    return s;
  }

  function cross(x, b, h, o = {}) {
    const w = h * 0.1, bar = h * 0.62, by = b - h + h * 0.24;
    const wood = o.color || '#8a5a34';
    let s = '';
    if (o.glow) s += `<circle cx="${x}" cy="${by}" r="${h * 0.75}" fill="url(#${o.glow})" opacity=".55"/>`;
    s += `<rect x="${x - w / 2}" y="${b - h}" width="${w}" height="${h}" rx="2" fill="${wood}" stroke="${K}" stroke-width="2.6"/>`;
    s += `<rect x="${x - bar / 2}" y="${by - w / 2}" width="${bar}" height="${w}" rx="2" fill="${wood}" stroke="${K}" stroke-width="2.6"/>`;
    s += `<path d="M ${x - w * 0.15} ${b - h + 8} L ${x - w * 0.15} ${by - w} M ${x + w * 0.2} ${by + w} L ${x + w * 0.2} ${b - 10} M ${x - bar / 2 + 8} ${by - w * 0.1} L ${x - w} ${by - w * 0.1} M ${x + w} ${by + w * 0.15} L ${x + bar / 2 - 8} ${by + w * 0.15}" stroke="${shade(wood, -40)}" stroke-width="1.5" opacity=".7"/>`;
    if (o.snow) {
      s += `<path d="M ${x - w / 2 - 2} ${b - h + 1} Q ${x} ${b - h - 9} ${x + w / 2 + 2} ${b - h + 1} Z" fill="#fff" stroke="#b8c6d8" stroke-width="1.5"/>`;
      s += `<path d="M ${x - bar / 2 - 2} ${by - w / 2 + 1} Q ${x - bar / 4} ${by - w / 2 - 8} ${x - w / 2} ${by - w / 2} M ${x + w / 2} ${by - w / 2} Q ${x + bar / 4} ${by - w / 2 - 8} ${x + bar / 2 + 2} ${by - w / 2 + 1}" fill="#fff" stroke="#b8c6d8" stroke-width="1.5"/>`;
    }
    if (o.wreath) s += `<path d="M ${x - bar * 0.32} ${by + w / 2} Q ${x} ${by + w * 2.4} ${x + bar * 0.32} ${by + w / 2}" stroke="#2e7d4f" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${by + w * 1.5}" r="4" fill="#d64541" stroke="${K}" stroke-width="1.4"/>`;
    return s;
  }

  function gift(x, y, w, h, c, rib) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${K}" stroke-width="2.2"/>` +
      `<rect x="${x + w / 2 - 4}" y="${y}" width="8" height="${h}" fill="${rib}" stroke="${K}" stroke-width="1.4"/>` +
      `<path d="M ${x + w / 2} ${y} q -12 -14 -16 -4 q 2 6 16 4 q 12 -14 16 -4 q -2 6 -16 4" fill="${rib}" stroke="${K}" stroke-width="1.6"/>`;
  }

  function lights(x0, y0, x1, y1, n, sag = 8) {
    let s = `<path d="M ${x0} ${y0} Q ${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag} ${x1} ${y1}" stroke="${K}" stroke-width="1.4" fill="none"/>`;
    const cols = ['#d64541', '#2e9d5b', '#f2c94c', '#4f7cc9'];
    for (let i = 0; i <= n; i++) {
      const t = i / n, mt = 1 - t;
      const cx = mt * mt * x0 + 2 * mt * t * (x0 + x1) / 2 + t * t * x1;
      const cy = mt * mt * y0 + 2 * mt * t * ((y0 + y1) / 2 + sag) + t * t * y1;
      s += `<ellipse class="twinkle" style="animation-delay:-${((i * 0.43) % 2).toFixed(2)}s" cx="${cx.toFixed(1)}" cy="${(cy + 5).toFixed(1)}" rx="3.2" ry="4.6" fill="${cols[i % 4]}" stroke="${K}" stroke-width="1"/>`;
    }
    return s;
  }

  function outsideView(id, x, y, w, h) {
    const r = rng(42);
    let s = `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#dfe7f0"/>`;
    for (let i = 0; i < 9; i++) {
      const px = x + (i + 0.3 + r() * 0.4) * w / 9, ph = h * (0.4 + r() * 0.3);
      s += pine(px, y + h * 0.86, ph, { color: '#7f9e8e', stroke: '#6b8a7a', sw: 1.2, w: 0.3, crown: 0.7 });
    }
    s += `<path d="M ${x} ${y + h * 0.84} Q ${x + w / 2} ${y + h * 0.78} ${x + w} ${y + h * 0.83} L ${x + w} ${y + h} L ${x} ${y + h} Z" fill="#fbfcfe"/>`;
    s += `</g>`;
    return s;
  }

  function planks(y0, y1, color) {
    let s = `<rect x="0" y="${y0}" width="${W}" height="${y1 - y0}" fill="${color}"/>`;
    const r = rng(9);
    for (let y = y0 + 22; y < y1; y += 22 + (y - y0) * 0.12) {
      s += `<path d="M 0 ${y} L ${W} ${y}" stroke="${shade(color, -30)}" stroke-width="1.5"/>`;
      for (let k = 0; k < 6; k++) { const xx = r() * W; s += `<path d="M ${xx} ${y} l 0 -${Math.min(22, 18 + (y - y0) * 0.1)}" stroke="${shade(color, -30)}" stroke-width="1.2"/>`; }
    }
    s += `<path d="M 0 ${y0} L ${W} ${y0}" stroke="${K}" stroke-width="2.5"/>`;
    return s;
  }

  function hangingPlant(x, y0, y1) {
    return `<path d="M ${x} ${y0} L ${x} ${y1 - 18} M ${x} ${y1 - 40} L ${x - 14} ${y1} M ${x} ${y1 - 40} L ${x + 14} ${y1}" stroke="#3a2c22" stroke-width="2"/>` +
      `<path d="M ${x - 16} ${y1} L ${x + 16} ${y1} L ${x + 11} ${y1 + 20} L ${x - 11} ${y1 + 20} Z" fill="#f6f3ee" stroke="${K}" stroke-width="2"/>` +
      `<path d="M ${x - 20} ${y1 + 2} q -8 20 -4 44 M ${x + 18} ${y1 + 2} q 10 22 4 52 M ${x - 4} ${y1 + 4} q -4 16 2 30" stroke="#3f7a4a" stroke-width="2.4" fill="none"/>` +
      [[-22, 4], [-26, 18], [-24, 32], [-18, 44], [20, 6], [26, 22], [24, 38], [22, 52], [-2, 18], [0, 30], [-8, -4], [8, -6], [0, -10]].map(([dx, dy]) =>
        `<ellipse cx="${x + dx}" cy="${y1 + dy}" rx="6" ry="4" fill="#4e9a5c" stroke="${K}" stroke-width="1.2" transform="rotate(${dx * 2} ${x + dx} ${y1 + dy})"/>`).join('');
  }

  /* =========================================================
     Scene 1 — outside the house
     ========================================================= */
  function outside() {
    const r = rng(3);
    let s = svgOpen('scene-outside',
      `<linearGradient id="skyO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f83b8"/><stop offset=".45" stop-color="#a9b6db"/><stop offset=".7" stop-color="#e9d3d3"/><stop offset="1" stop-color="#f6e2cf"/></linearGradient>` +
      `<radialGradient id="treeGlow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>` +
      `<radialGradient id="crossGlow"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".5" stop-color="#fff3c4" stop-opacity=".35"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>` +
      `<pattern id="stone" width="44" height="30" patternUnits="userSpaceOnUse"><rect width="44" height="30" fill="#ddb07c"/><path d="M1 1 h18 l2 12 h-19 z M22 1 h20 v10 h-18 z M1 16 h12 l1 13 h-13 z M16 15 h14 v14 h-14 z M33 14 h10 v15 h-10 z" fill="#e7bf8f" stroke="#a8743f" stroke-width="1.3" stroke-linejoin="round"/></pattern>` +
      `<pattern id="siding" width="9" height="20" patternUnits="userSpaceOnUse"><rect width="9" height="20" fill="#2c3033"/><path d="M8 0 V20" stroke="#4a5054" stroke-width="1.2"/></pattern>`);
    s += `<rect width="${W}" height="${H}" fill="url(#skyO)"/>`;
    // faint stars
    for (let i = 0; i < 40; i++) s += `<circle class="twinkle" style="animation-delay:-${(r() * 4).toFixed(2)}s" cx="${(r() * W).toFixed(0)}" cy="${(r() * 300).toFixed(0)}" r="${(1 + r() * 1.6).toFixed(1)}" fill="#fff" opacity=".8"/>`;
    // star of Bethlehem over the cross
    s += `<circle cx="1440" cy="120" r="120" fill="url(#crossGlow)" opacity=".8"/>`;
    s += `<g class="bigstar"><path d="M 1440 72 L 1450 112 L 1490 120 L 1450 128 L 1440 190 L 1430 128 L 1390 120 L 1430 112 Z" fill="#fff6c8" stroke="${K}" stroke-width="2" stroke-linejoin="round"/></g>`;
    // far hills
    s += `<path d="M 0 560 Q 200 500 420 540 Q 650 480 900 530 Q 1150 470 1400 520 Q 1500 505 1600 520 L 1600 700 L 0 700 Z" fill="#e6ecf5" stroke="#9fb0c8" stroke-width="2.5"/>`;
    // tall pines behind house
    [[230, 380], [300, 430], [380, 400], [450, 450], [560, 470], [640, 440], [1040, 450], [1110, 420], [1190, 470], [1270, 400], [1350, 430], [700, 400], [980, 420]].forEach(([x, h]) => {
      s += pine(x, 590, h, { crown: 0.5, w: 0.26 });
    });
    // snowy hill
    s += `<path d="M 0 625 Q 380 545 760 562 Q 1150 585 1600 605 L 1600 900 L 0 900 Z" fill="#f7f9fc" stroke="#a9b8cc" stroke-width="3"/>`;

    // ---- the house ----
    s += `<g class="house" transform="translate(760 590) scale(1.4) translate(-760 -585)">`;
    // chimney / stone column with smoke
    s += `<g class="smoke"><circle cx="958" cy="380" r="12" fill="#eef1f6" opacity=".8"/><circle cx="970" cy="352" r="16" fill="#eef1f6" opacity=".6"/><circle cx="960" cy="318" r="20" fill="#eef1f6" opacity=".45"/></g>`;
    s += `<rect x="930" y="398" width="56" height="178" fill="url(#stone)" stroke="${K}" stroke-width="2.6"/>`;
    s += `<path d="M 926 400 Q 958 386 990 400 L 990 404 L 926 404 Z" fill="#fff" stroke="#b8c6d8" stroke-width="1.5"/>`;
    // upper block (black siding)
    s += `<rect x="700" y="440" width="232" height="136" fill="url(#siding)" stroke="${K}" stroke-width="2.6"/>`;
    // tan wood panel
    s += `<rect x="770" y="446" width="100" height="40" fill="#c98f55" stroke="${K}" stroke-width="2"/>`;
    for (let y = 454; y < 486; y += 8) s += `<path d="M 771 ${y} H 869" stroke="#a46f3c" stroke-width="1.2"/>`;
    // little upper window
    s += `<rect x="712" y="452" width="44" height="28" fill="#ffd98a" stroke="${K}" stroke-width="2.2"/><path d="M 734 452 V 480" stroke="${K}" stroke-width="1.6"/>`;
    // tall glowing windows
    s += `<rect x="878" y="452" width="50" height="124" fill="#ffd98a" stroke="${K}" stroke-width="2.4"/>`;
    s += `<path d="M 903 452 V 576 M 878 514 H 928" stroke="#7a5230" stroke-width="3"/>`;
    // garage door
    s += `<rect x="712" y="500" width="104" height="76" fill="#4b4f55" stroke="${K}" stroke-width="2.4"/>`;
    for (let y = 515; y < 576; y += 15) s += `<path d="M 713 ${y} H 815" stroke="#33363b" stroke-width="2"/>`;
    s += `<rect x="816" y="500" width="22" height="76" fill="url(#stone)" stroke="${K}" stroke-width="2"/>`;
    // left wing — stone
    s += `<rect x="520" y="498" width="182" height="78" fill="url(#stone)" stroke="${K}" stroke-width="2.6"/>`;
    s += `<rect x="540" y="514" width="50" height="24" fill="#ffd98a" stroke="${K}" stroke-width="2.2"/><rect x="616" y="514" width="50" height="24" fill="#ffd98a" stroke="${K}" stroke-width="2.2"/>`;
    s += `<path d="M 565 514 V 538 M 641 514 V 538" stroke="${K}" stroke-width="1.6"/>`;
    // left wing roof + snow
    s += `<path d="M 508 488 L 708 494 L 708 502 L 508 497 Z" fill="#222" stroke="${K}" stroke-width="2"/>`;
    s += `<path d="M 504 490 Q 520 476 610 480 Q 690 483 712 496 L 708 496 L 506 491 Z" fill="#fff" stroke="#b8c6d8" stroke-width="1.6"/>`;
    // main roof (shed, slopes down to the right) + snow + icicles
    s += `<path d="M 680 428 L 1008 446 L 1008 457 L 680 440 Z" fill="#222" stroke="${K}" stroke-width="2.2"/>`;
    s += `<path d="M 676 431 Q 690 414 760 416 L 990 432 Q 1012 434 1010 447 L 678 431 Z" fill="#fff" stroke="#b8c6d8" stroke-width="1.8"/>`;
    for (let i = 0; i < 16; i++) { const x = 690 + i * 20; const y = 441 + (x - 680) * 0.055; s += `<path d="M ${x} ${y} l 3 ${8 + (i % 3) * 4} l 3 -${8 + (i % 3) * 4}" fill="#e8f2fb" stroke="#9fb6cc" stroke-width="1"/>`; }
    s += lights(684, 442, 1004, 459, 18, 4);
    s += lights(510, 498, 706, 504, 9, 3);
    // wreath on the column
    s += `<circle cx="958" cy="520" r="17" fill="none" stroke="#2e7d4f" stroke-width="9"/><circle cx="958" cy="520" r="17" fill="none" stroke="${K}" stroke-width="1.2" stroke-dasharray="3 4"/>`;
    s += `<path d="M 958 534 l -9 10 M 958 534 l 9 10" stroke="#d64541" stroke-width="4" stroke-linecap="round"/><circle cx="958" cy="535" r="4" fill="#d64541" stroke="${K}" stroke-width="1.2"/>`;
    // snow drift at base
    s += `<path d="M 500 580 Q 560 566 640 574 Q 760 568 860 576 Q 950 566 1010 580 Q 760 592 500 580 Z" fill="#fff" stroke="#b8c6d8" stroke-width="1.6"/>`;
    s += `</g>`;

    // side pines
    s += pine(40, 680, 420, { crown: 0.85, w: 0.42 });
    s += pine(1570, 690, 380, { crown: 0.85, w: 0.42 });
    s += pine(1220, 600, 160, { crown: 0.85, w: 0.5 });
    // frozen pond
    s += `<ellipse cx="340" cy="690" rx="250" ry="42" fill="#c4dcef" stroke="#8aaecb" stroke-width="3"/>`;
    s += `<path d="M 200 682 q 40 -8 80 -2 M 330 700 q 50 -6 110 0 M 420 676 q 30 -4 60 0" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>`;
    // driveway
    s += `<path d="M 712 578 L 816 578 Q 1060 602 1260 702 Q 1420 782 1470 900 L 1250 900 Q 1200 792 1080 716 Q 900 612 712 578 Z" fill="#e4e8ef" stroke="#b6c2d3" stroke-width="2"/>`;
    s += `<path d="M 742 582 Q 960 620 1150 730 Q 1260 800 1290 900 M 790 582 Q 1010 615 1200 720 Q 1360 800 1410 900" stroke="#cfd6e0" stroke-width="3" fill="none" stroke-dasharray="10 7"/>`;
    // snowman
    s += `<g transform="translate(1130 640)"><circle cx="0" cy="-30" r="32" fill="#fff" stroke="${K}" stroke-width="2.4"/><circle cx="0" cy="-80" r="24" fill="#fff" stroke="${K}" stroke-width="2.4"/><circle cx="0" cy="-118" r="18" fill="#fff" stroke="${K}" stroke-width="2.4"/>` +
      `<circle cx="-6" cy="-122" r="2.4" fill="${K}"/><circle cx="6" cy="-122" r="2.4" fill="${K}"/><path d="M 0 -116 l 14 3 l -14 3 z" fill="#f08a24" stroke="${K}" stroke-width="1"/><path d="M -7 -109 q 7 5 14 0" stroke="${K}" stroke-width="1.8" fill="none"/>` +
      `<path d="M -20 -84 l -30 -18 M -42 -97 l -6 -10 M 20 -84 l 30 -14 M 42 -94 l 8 -8" stroke="#6b4a33" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M -18 -102 Q 0 -94 18 -102 L 18 -96 Q 0 -88 -18 -96 Z M 8 -97 l 4 20 l 7 -2 l -4 -19" fill="#d64541" stroke="${K}" stroke-width="1.6"/>` +
      `<rect x="-16" y="-138" width="32" height="5" fill="${K}"/><rect x="-11" y="-160" width="22" height="24" fill="${K}"/><rect x="-11" y="-143" width="22" height="5" fill="#d64541"/>` +
      `<circle cx="0" cy="-74" r="2.4" fill="${K}"/><circle cx="0" cy="-62" r="2.4" fill="${K}"/></g>`;
    // the cross on a little knoll, lit by the star
    s += `<ellipse cx="1440" cy="772" rx="110" ry="22" fill="#fff" stroke="#b8c6d8" stroke-width="2"/>`;
    s += cross(1440, 770, 250, { snow: true, glow: 'crossGlow', wreath: true });
    // Christmas tree in the yard
    s += xmasTree(120, 860, 300, 11);
    s += gift(60, 832, 40, 30, '#4f7cc9', '#f2c94c') + gift(160, 838, 34, 24, '#d64541', '#fff');
    // foreground snow
    s += `<path d="M 0 900 L 0 850 Q 200 830 420 846 Q 800 826 1200 846 Q 1420 836 1600 848 L 1600 900 Z" fill="#fff" stroke="#c8d3e2" stroke-width="2"/>`;

    // everyone, winter clothes
    const ord = ORDER.outside;
    const waves = { 1: 'right', 4: 'both', 5: 'left', 8: 'right', 11: 'left' };
    const kicks = new Set([2, 7, 10]);
    ord.forEach((id, i) => {
      const x = 800 + (i - 6) * 92;
      const y = 872 + (i % 2 ? 8 : 0);
      s += place(id, x, y, { pose: 'stand', outfit: 'winter', wave: waves[i], kick: kicks.has(i) }, i);
    });
    return s + `</g></svg>`;
  }

  /* =========================================================
     Scene 2 — dinner at the long table
     ========================================================= */
  function dining() {
    let s = svgOpen('scene-dining',
      `<radialGradient id="treeGlow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>` +
      `<radialGradient id="warm"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".75"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>`);
    s += `<rect width="${W}" height="${H}" fill="#efe4d0"/>`;
    s += `<rect width="${W}" height="42" fill="#f7f3ec"/><path d="M 0 42 H ${W}" stroke="${K}" stroke-width="2"/>`;

    // left: raised living area with railing
    s += `<rect x="0" y="42" width="420" height="290" fill="#e4d6c1"/>`;
    s += `<rect x="0" y="96" width="420" height="22" fill="#5e4330" stroke="${K}" stroke-width="2"/>`;
    s += hangingPlant(250, 118, 230) + hangingPlant(345, 118, 262);
    s += `<rect x="0" y="330" width="398" height="13" fill="#5e4330" stroke="${K}" stroke-width="2"/>`;
    for (let x = 12; x < 398; x += 19) s += `<rect x="${x}" y="343" width="5" height="70" fill="#2f2620"/>`;
    s += `<rect x="0" y="412" width="398" height="10" fill="#5e4330" stroke="${K}" stroke-width="2"/>`;
    s += `<rect x="0" y="422" width="398" height="280" fill="#ece2d2"/>`;
    // cross on the left wall
    s += cross(128, 548, 116, { color: '#7a5230' });
    // barn half-door + hooks
    s += `<rect x="236" y="476" width="78" height="170" fill="#fff" stroke="${K}" stroke-width="2"/><rect x="244" y="484" width="62" height="156" fill="#8a6a4a" stroke="${K}" stroke-width="2"/>`;
    s += `<path d="M 244 484 L 306 640 M 244 562 H 306" stroke="#5e4330" stroke-width="5"/>`;
    for (let x = 240; x <= 312; x += 14) s += `<path d="M ${x} 454 q 0 8 5 8" stroke="${K}" stroke-width="2.2" fill="none"/>`;
    s += `<path d="M 232 450 H 318" stroke="#5e4330" stroke-width="6"/>`;
    // sideboard + tiny nativity
    s += `<rect x="36" y="586" width="170" height="96" fill="#7d7a74" stroke="${K}" stroke-width="2.4"/><path d="M 121 586 V 682" stroke="${K}" stroke-width="2"/>`;
    for (let y = 598; y < 676; y += 14) for (let x = 126; x < 200; x += 16) s += `<path d="M ${x} ${y} l 8 -5 l 8 5 l -8 5 z" fill="none" stroke="#5f5c57" stroke-width="1.2"/>`;
    s += `<path d="M 54 682 l -6 22 M 190 682 l 6 22" stroke="${K}" stroke-width="3"/>`;
    s += `<g transform="translate(78 586)"><path d="M -30 0 V -30 L 0 -50 L 30 -30 V 0" fill="#c9a77d" stroke="${K}" stroke-width="2"/><path d="M -36 -28 L 0 -54 L 36 -28" stroke="#6b4a33" stroke-width="5" fill="none" stroke-linecap="round"/>` +
      `<path d="M -12 0 L -8 -12 L 8 -12 L 12 0 Z" fill="#8a6440" stroke="${K}" stroke-width="1.6"/><path d="M -9 -12 q 9 -4 18 0" stroke="#f2c94c" stroke-width="3"/><circle cx="0" cy="-16" r="4.5" fill="#f7d6b8" stroke="${K}" stroke-width="1.4"/>` +
      `<circle cx="-20" cy="-20" r="5" fill="#f7d6b8" stroke="${K}" stroke-width="1.4"/><path d="M -26 0 L -24 -15 L -16 -15 L -14 0 Z" fill="#4f7cc9" stroke="${K}" stroke-width="1.4"/>` +
      `<circle cx="20" cy="-21" r="5" fill="#e8c9a8" stroke="${K}" stroke-width="1.4"/><path d="M 14 0 L 16 -16 L 24 -16 L 26 0 Z" fill="#8a6440" stroke="${K}" stroke-width="1.4"/></g>`;
    s += star(78, 520, 9);
    // post
    s += `<rect x="398" y="42" width="24" height="662" fill="#5e4330" stroke="${K}" stroke-width="2.2"/>`;

    // big window wall
    s += outsideView('winD', 446, 52, 666, 648);
    const fc = '#5b3b22';
    s += `<rect x="446" y="52" width="666" height="648" fill="none" stroke="${fc}" stroke-width="12"/>`;
    s += `<path d="M 668 52 V 700 M 890 52 V 700 M 446 132 H 1112 M 446 420 H 1112" stroke="${fc}" stroke-width="10"/>`;
    s += `<rect x="446" y="46" width="666" height="660" fill="none" stroke="${K}" stroke-width="2"/>`;
    // door in the left pane
    s += `<rect x="512" y="440" width="96" height="260" fill="#2c2a2e" stroke="${K}" stroke-width="2.4"/>`;
    s += `<rect x="532" y="458" width="56" height="40" fill="#dfe7f0" stroke="${K}" stroke-width="2"/><path d="M 551 458 V 498 M 569 458 V 498 M 532 478 H 588" stroke="${K}" stroke-width="2"/><circle cx="596" cy="580" r="3.4" fill="#c9a77d"/>`;
    // garland over the window
    s += `<path d="M 446 140 Q 557 176 668 140 Q 779 176 890 140 Q 1001 176 1112 140" stroke="#2e7d4f" stroke-width="13" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M 446 140 Q 557 176 668 140 Q 779 176 890 140 Q 1001 176 1112 140" stroke="${K}" stroke-width="1.2" fill="none" stroke-dasharray="4 5"/>`;
    [446, 668, 890, 1112].forEach(x => s += `<path d="M ${x} 142 l -14 -10 l 0 20 z M ${x} 142 l 14 -10 l 0 20 z" fill="#d64541" stroke="${K}" stroke-width="1.5"/><path d="M ${x} 146 l -6 20 M ${x} 146 l 6 20" stroke="#d64541" stroke-width="4"/>`);
    s += lights(452, 150, 662, 150, 9, 30) + lights(674, 150, 884, 150, 9, 30) + lights(896, 150, 1106, 150, 9, 30);

    // right: loft + spiral stairs
    s += `<rect x="1122" y="42" width="478" height="252" fill="#efe4d0"/>`;
    for (let x = 1140; x < W; x += 20) s += `<rect x="${x}" y="200" width="5" height="88" fill="#2f2620"/>`;
    s += `<rect x="1122" y="194" width="478" height="12" fill="#5e4330" stroke="${K}" stroke-width="2"/>`;
    s += `<rect x="1122" y="288" width="478" height="34" fill="#5e4330" stroke="${K}" stroke-width="2.2"/>`;
    s += `<rect x="1122" y="322" width="478" height="380" fill="#ebdfcb"/>`;
    s += `<path d="M 1380 322 l -14 14 h 28 z" fill="#222"/><circle cx="1380" cy="340" r="7" fill="#ffe9a8" stroke="${K}" stroke-width="1.6"/>`;
    s += cross(1500, 520, 150, { color: '#7a5230' });
    // spiral staircase
    s += `<rect x="1294" y="322" width="10" height="380" fill="#2b2b2b"/>`;
    let rail = '';
    for (let i = 0; i < 12; i++) {
      const y = 690 - i * 31, off = 76 * Math.sin(i * 0.75);
      const x1 = 1299 + off;
      s += `<path d="M 1299 ${y} L ${x1.toFixed(1)} ${y - 6}" stroke="#2b2b2b" stroke-width="9" stroke-linecap="round"/>`;
      s += `<path d="M ${x1.toFixed(1)} ${y - 6} L ${x1.toFixed(1)} ${y - 50}" stroke="#2b2b2b" stroke-width="2.4"/>`;
      rail += `${i ? 'L' : 'M'} ${x1.toFixed(1)} ${y - 50} `;
    }
    s += `<path d="${rail}" stroke="#2b2b2b" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
    // tree between window and stairs
    s += xmasTree(1196, 712, 270, 5);
    s += gift(1130, 690, 34, 24, '#e88aa0', '#fff') + gift(1236, 686, 38, 28, '#2e7d4f', '#d64541');

    // floor
    s += planks(702, 900, '#a87a52');
    // chandelier
    s += `<circle cx="780" cy="140" r="130" fill="url(#warm)"/>`;
    s += `<path d="M 780 42 V 102" stroke="${K}" stroke-width="2.4"/>`;
    s += `<ellipse cx="780" cy="108" rx="42" ry="9" fill="none" stroke="${K}" stroke-width="3"/>`;
    for (let i = 0; i < 7; i++) { const x = 742 + i * 12.7; s += `<path d="M ${x} 110 Q ${x + (x - 780) * 0.15} 140 ${x} 168" stroke="${K}" stroke-width="2.4" fill="none"/>`; }
    for (let i = 0; i < 4; i++) s += `<circle cx="${756 + i * 16}" cy="138" r="5" fill="#ffe08a" stroke="#c99a2e" stroke-width="1"/>`;
    s += `<ellipse cx="780" cy="168" rx="42" ry="9" fill="none" stroke="${K}" stroke-width="3"/>`;

    // people behind the table
    const ord = ORDER.dining;
    const xs = ord.map((_, i) => 170 + i * 105);
    ord.forEach((id, i) => {
      s += place(id, xs[i], 632, { pose: 'upper', outfit: 'casual', fork: i % 3 === 1 }, i);
    });
    // table
    s += `<ellipse cx="800" cy="790" rx="720" ry="26" fill="#000" opacity=".12"/>`;
    [130, 790, 1450].forEach(x => s += `<rect x="${x}" y="660" width="20" height="124" fill="#8a6440" stroke="${K}" stroke-width="2"/>`);
    s += `<path d="M 128 612 L 1472 612 L 1494 648 L 106 648 Z" fill="#d8bd96" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/>`;
    s += `<path d="M 160 624 L 1440 624 L 1446 636 L 154 636 Z" fill="#7a746f" opacity=".75"/>`;
    s += `<rect x="106" y="648" width="1388" height="22" fill="#b48a5e" stroke="${K}" stroke-width="2.4"/>`;
    // plates, cups, food
    const foods = ['#c0392b', '#2e7d4f', '#f2c94c', '#8a5a34'];
    xs.forEach((x, i) => {
      s += `<ellipse cx="${x}" cy="632" rx="30" ry="8.5" fill="#fff" stroke="${K}" stroke-width="2"/><ellipse cx="${x}" cy="631" rx="19" ry="5" fill="none" stroke="#d6d6d6" stroke-width="1.4"/>`;
      s += `<ellipse cx="${x - 8}" cy="628" rx="9" ry="4.5" fill="${foods[i % 4]}" stroke="${K}" stroke-width="1.2"/><ellipse cx="${x + 7}" cy="628" rx="8" ry="4.5" fill="#f5efe1" stroke="${K}" stroke-width="1.2"/><circle cx="${x + 7}" cy="625" r="2" fill="#f2c94c"/>`;
    });
    xs.slice(0, -1).forEach((x, i) => {
      const gx = x + 52;
      if (i === 5) { // roast in the middle
        s += `<ellipse cx="${gx}" cy="628" rx="40" ry="10" fill="#fff" stroke="${K}" stroke-width="2"/><path d="M ${gx - 26} 627 Q ${gx - 28} 600 ${gx} 600 Q ${gx + 28} 600 ${gx + 26} 627 Z" fill="#b8692e" stroke="${K}" stroke-width="2.2"/><path d="M ${gx - 12} 608 q 12 -6 24 0" stroke="#e8a063" stroke-width="3" fill="none"/>`;
        s += `<path d="M ${gx - 22} 614 l -12 -10 M ${gx + 22} 614 l 12 -10" stroke="#b8692e" stroke-width="7" stroke-linecap="round"/><circle cx="${gx - 35}" cy="603" r="4" fill="#fff" stroke="${K}" stroke-width="1.2"/><circle cx="${gx + 35}" cy="603" r="4" fill="#fff" stroke="${K}" stroke-width="1.2"/>`;
      } else if (i % 3 === 0) { // candle
        s += `<rect x="${gx - 4}" y="596" width="8" height="30" fill="#f6f1e4" stroke="${K}" stroke-width="1.6"/><ellipse cx="${gx}" cy="627" rx="10" ry="3" fill="#c9a77d" stroke="${K}" stroke-width="1.4"/>`;
        s += `<path class="flame" d="M ${gx} 580 Q ${gx + 6} 590 ${gx} 596 Q ${gx - 6} 590 ${gx} 580 Z" fill="#ffb400" stroke="#e07b00" stroke-width="1"/><circle cx="${gx}" cy="590" r="14" fill="url(#warm)"/>`;
      } else if (i % 3 === 1) { // cup
        s += `<path d="M ${gx - 7} 604 L ${gx + 7} 604 L ${gx + 5} 626 L ${gx - 5} 626 Z" fill="#dceaf5" fill-opacity=".8" stroke="${K}" stroke-width="1.6"/><path d="M ${gx - 6} 612 L ${gx + 6} 612" stroke="#d64541" stroke-width="5" opacity=".6"/>`;
      } else { // bread / pie
        s += `<ellipse cx="${gx}" cy="627" rx="18" ry="6" fill="#c97c3a" stroke="${K}" stroke-width="1.8"/><path d="M ${gx - 16} 625 Q ${gx} 610 ${gx + 16} 625" fill="#e0a35a" stroke="${K}" stroke-width="1.8"/>`;
      }
    });
    return s + `</g></svg>`;
  }

  /* =========================================================
     Scene 3 — the living room couches
     ========================================================= */
  function couch(x0, x1, top, seat, front, color) {
    let s = `<path d="M ${x0 + 20} ${seat + 6} L ${x0 + 20} ${top + 20} Q ${x0 + 20} ${top} ${x0 + 46} ${top} L ${x1 - 46} ${top} Q ${x1 - 20} ${top} ${x1 - 20} ${top + 20} L ${x1 - 20} ${seat + 6} Z" fill="${color}" stroke="${K}" stroke-width="2.6"/>`;
    const n = 3, cw = (x1 - x0 - 40) / n;
    for (let i = 1; i < n; i++) s += `<path d="M ${x0 + 20 + cw * i} ${top + 8} V ${seat}" stroke="${shade(color, -25)}" stroke-width="2.5"/>`;
    for (let i = 0; i < n; i++) s += `<path d="M ${x0 + 36 + cw * i} ${top + 14} q ${cw / 2 - 16} -8 ${cw - 32} 0" stroke="${shade(color, 30)}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    s += `<rect x="${x0 + 10}" y="${seat - 4}" width="${x1 - x0 - 20}" height="18" rx="8" fill="${shade(color, 18)}" stroke="${K}" stroke-width="2.4"/>`;
    s += `<rect x="${x0 + 10}" y="${seat + 12}" width="${x1 - x0 - 20}" height="${front - seat - 12}" rx="6" fill="${shade(color, -12)}" stroke="${K}" stroke-width="2.4"/>`;
    s += `<path d="M ${x0 + 26} ${front} l -3 10 M ${x1 - 26} ${front} l 3 10" stroke="${K}" stroke-width="4"/>`;
    return s;
  }
  function couchArms(x0, x1, top, front, color) {
    const arm = (x, flip) => `<path d="M ${x} ${front} L ${x} ${top + 18} Q ${x} ${top} ${x + flip * 22} ${top} Q ${x + flip * 46} ${top} ${x + flip * 46} ${top + 18} L ${x + flip * 46} ${front} Z" fill="${shade(color, 8)}" stroke="${K}" stroke-width="2.6"/>` +
      `<path d="M ${x + flip * 10} ${top + 16} q ${flip * 12} -10 ${flip * 26} 0" stroke="${shade(color, 35)}" stroke-width="3" fill="none"/>`;
    return arm(x0 - 8, 1) + arm(x1 + 8, -1);
  }

  function living() {
    let s = svgOpen('scene-living',
      `<radialGradient id="treeGlow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>` +
      `<radialGradient id="lamp"><stop offset="0" stop-color="#fff1bf" stop-opacity=".85"/><stop offset="1" stop-color="#fff1bf" stop-opacity="0"/></radialGradient>` +
      `<pattern id="speck" width="16" height="12" patternUnits="userSpaceOnUse"><rect width="16" height="12" fill="#f3f1ec"/><circle cx="3" cy="3" r="1.3" fill="#333"/><circle cx="11" cy="7" r="1.1" fill="#555"/><circle cx="7" cy="10" r=".9" fill="#888"/><circle cx="14" cy="1" r=".9" fill="#444"/></pattern>`);
    s += `<rect width="${W}" height="${H}" fill="#eadfd3"/>`;
    s += `<rect width="${W}" height="42" fill="#f7f3ec"/><path d="M 0 42 H ${W}" stroke="${K}" stroke-width="2"/>`;
    // windows on the right with railing
    s += `<rect x="1150" y="42" width="26" height="730" fill="#5e4330" stroke="${K}" stroke-width="2"/>`;
    s += outsideView('winL', 1176, 60, 424, 712);
    s += `<path d="M 1176 60 H 1600 M 1316 60 V 772 M 1456 60 V 772 M 1176 330 H 1600" stroke="#5b3b22" stroke-width="10"/>`;
    s += hangingPlant(1250, 42, 220) + hangingPlant(1400, 42, 250);
    s += `<rect x="1176" y="560" width="424" height="13" fill="#5e4330" stroke="${K}" stroke-width="2"/>`;
    for (let x = 1190; x < W; x += 20) s += `<rect x="${x}" y="573" width="5" height="200" fill="#2f2620"/>`;
    // cross on the wall
    s += cross(380, 380, 170, { color: '#7a5230' });
    // TV with a cozy fire on screen
    s += `<rect x="604" y="196" width="392" height="226" rx="6" fill="#151515" stroke="${K}" stroke-width="2.4"/>`;
    s += `<rect x="616" y="208" width="368" height="202" fill="#2a1d18"/>`;
    s += `<path d="M 616 410 V 300 Q 800 230 984 300 V 410 Z" fill="#3b2a22"/>`;
    s += `<g class="flame" style="transform-origin:800px 395px"><path d="M 720 395 Q 700 330 750 300 Q 745 340 775 330 Q 760 280 805 250 Q 800 300 835 300 Q 830 270 860 290 Q 900 330 880 395 Z" fill="#ff8a2a" stroke="#b5411a" stroke-width="2"/>` +
      `<path d="M 750 395 Q 742 350 775 335 Q 780 360 800 350 Q 800 320 825 305 Q 860 345 850 395 Z" fill="#ffd34a"/></g>`;
    s += `<path d="M 700 398 L 900 386 M 708 386 L 894 400" stroke="#6b4a33" stroke-width="12" stroke-linecap="round"/>`;
    s += `<text x="800" y="236" text-anchor="middle" font-family="Gaegu, 'Patrick Hand', cursive" font-size="22" fill="#ffd98a">Merry Christmas!</text>`;
    // floor lamps
    [530, 1070].forEach(x => {
      s += `<circle cx="${x}" cy="222" r="90" fill="url(#lamp)"/>`;
      s += `<path d="M ${x} 236 V 600 M ${x} 560 l -24 40 M ${x} 560 l 24 40" stroke="${K}" stroke-width="3"/>`;
      s += `<path d="M ${x - 22} 236 L ${x + 22} 236 L ${x + 34} 206 L ${x - 34} 206 Z" fill="#fbf6ea" stroke="${K}" stroke-width="2.2"/>`;
    });
    // floor + rug
    s += planks(770, 900, '#6d4c35');
    s += `<path d="M 250 800 L 1350 800 L 1440 900 L 160 900 Z" fill="url(#speck)" stroke="#b8b2a6" stroke-width="2"/>`;
    // tree + gifts (left corner)
    s += xmasTree(130, 790, 360, 21);
    s += gift(38, 758, 46, 34, '#d64541', '#f2c94c') + gift(96, 764, 40, 28, '#4f7cc9', '#fff') + gift(176, 752, 52, 40, '#2e7d4f', '#d64541');

    // seating
    const L = ORDER.living;
    const leather = '#3b2923', cognac = '#8f5530';
    s += couch(480, 1120, 560, 694, 762, leather);
    s += couch(250, 410, 598, 698, 770, cognac);
    s += couch(1190, 1350, 598, 698, 770, cognac);
    let idx = 0;
    // people on the couch / armchairs
    s += place(L.armL, 330, 700, { pose: 'sit', drop: 46, mug: true, mugColor: '#2e7d4f' }, idx++);
    s += place(L.armR, 1270, 700, { pose: 'sit', drop: 46, wave: 'left' }, idx++);
    [590, 695, 800, 905, 1010].forEach((x, i) => {
      s += place(L.couch[i], x, 696, { pose: 'sit', drop: 46, mug: i === 1 || i === 4, mugColor: i === 1 ? '#f2c94c' : '#d64541', wave: i === 2 ? 'right' : undefined }, idx++);
    });
    s += couchArms(480, 1120, 610, 762, leather);
    s += couchArms(250, 410, 640, 770, cognac);
    s += couchArms(1190, 1350, 640, 770, cognac);
    // on the rug
    [560, 680, 800, 920, 1040].forEach((x, i) => {
      s += place(L.floor[i], x, 878, { pose: 'cross', mug: i === 0 || i === 3, mugColor: '#4f7cc9' }, idx++);
    });
    // standing by the window
    s += place(L.stand, 1480, 856, { pose: 'stand', mug: true, mugColor: '#d64541' }, idx++);
    return s + `</g></svg>`;
  }

  window.SceneBits = { pine, xmasTree, star, gift, lights, cross };
  window.Scenes = {
    list: [
      { id: 'outside', bg: '#6f83b8', floor: '#ffffff', build: outside },
      { id: 'dining', bg: '#efe4d0', floor: '#a87a52', build: dining },
      { id: 'living', bg: '#eadfd3', floor: '#6d4c35', build: living },
    ],
  };
})();
