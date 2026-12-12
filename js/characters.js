/* =========================================================
   Schulz-style character drawing (pure SVG strings)
   - huge round heads (~half the body), tiny dot eyes close
     together, a "c" nose, one wide smile line
   - solid black hair with white shine marks
   - stubby arms, mitten hands, big oval shoes
   - flat colour printed slightly off the ink line
   Origin (0,0) = between the feet (stand), the seat
   (sit / upper) or the floor (cross-legged).
   ========================================================= */
(function () {
  const K = '#1b1b1b';
  const SW = 2.3;
  const PX_PER_IN = 150 / 64;
  const OFF = 'translate(1.8 1.3)'; // off-register colour

  const shade = (hex, amt) => {
    const n = parseInt(hex.slice(1), 16);
    const c = (v) => Math.max(0, Math.min(255, v));
    return '#' + ((c((n >> 16) + amt) << 16) | (c(((n >> 8) & 255) + amt) << 8) | c((n & 255) + amt)).toString(16).padStart(6, '0');
  };
  // colour fill (offset) + ink outline
  const ink = (d, fill, sw = SW, extra = '') =>
    (fill ? `<path d="${d}" fill="${fill}" transform="${OFF}"/>` : '') +
    `<path d="${d}" fill="none" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const line = (d, sw = SW, col = K, extra = '') =>
    `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const oval = (rx, ry) => `M ${-rx} 0 C ${-rx} ${-ry * 1.1} ${rx} ${-ry * 1.1} ${rx} 0 C ${rx} ${ry * 1.1} ${-rx} ${ry * 1.1} ${-rx} 0 Z`;

  /* ---------- head ---------- */
  const HEAD = 'M -40 0 C -40 -23 -22 -36 0 -36 C 22 -36 40 -23 40 0 C 40 24 23 37 0 37 C -23 37 -40 24 -40 0 Z';
  const CAP = 'M -43 8 C -46 -56 46 -56 43 8';

  const FRONT = {
    center: `${CAP} L 36 14 C 35 -8 22 -24 3 -25 L 0 -21 L -3 -25 C -22 -24 -35 -8 -36 14 Z`,
    side: `${CAP} L 36 16 C 34 -4 18 -14 -8 -18 C -12 -20 -14 -24 -14 -26 C -26 -23 -36 -10 -36 12 Z`,
    neat: 'M -41 2 C -44 -56 44 -56 41 2 L 37 -2 C 35 -18 22 -25 -6 -23 C -20 -22 -32 -16 -37 -2 Z',
    mop: 'M -44 6 C -48 -58 48 -58 44 6 Q 39 3 38 -8 Q 33 -5 30 -13 Q 23 -7 18 -14 Q 10 -7 5 -14 Q -2 -7 -7 -14 Q -14 -7 -20 -14 Q -27 -7 -31 -13 Q -36 -5 -39 -8 Q -40 3 -44 6 Z',
    wavy: 'M -45 4 C -49 -60 49 -60 45 4 Q 40 0 40 -10 Q 34 -4 30 -14 Q 26 -4 18 -12 Q 12 -2 4 -12 Q -2 -4 -10 -14 Q -16 -6 -24 -14 Q -28 -4 -34 -12 Q -38 -2 -45 4 Z',
    crop: 'M -42 -2 C -45 -56 45 -56 42 -2 L 38 -8 L 37 -17 L 23 -16 L 10 -18 L -5 -16 L -20 -18 L -37 -17 L -38 -8 Z',
    buzz: 'M -40 -6 C -42 -50 42 -50 40 -6 C 36 -18 24 -25 0 -25 C -24 -25 -36 -18 -40 -6 Z',
  };
  const BACK = {
    long: 'M -44 0 C -48 -56 48 -56 44 0 L 48 66 Q 44 74 36 70 Q 30 76 22 72 L -22 72 Q -30 76 -36 70 Q -44 74 -48 66 Z',
    medium: 'M -44 0 C -48 -56 48 -56 44 0 L 46 38 Q 56 42 53 50 Q 44 53 38 46 L -38 46 Q -44 53 -53 50 Q -56 42 -46 38 Z',
    bob: 'M -46 0 C -50 -58 50 -58 46 0 L 47 24 Q 56 28 52 36 Q 43 38 38 31 L -38 31 Q -43 38 -52 36 Q -56 28 -47 24 Z',
  };
  const SHORT = new Set(['neat', 'mop', 'wavy', 'crop', 'buzz']);
  const isDark = (c) => parseInt(c.slice(1, 3), 16) < 0x50;

  function hairFront(front, color, flip) {
    let s = `<g${flip ? ' transform="scale(-1 1)"' : ''}>`;
    s += ink(FRONT[front], color);
    if (front === 'crop') s += line('M 0 -40 q 4 -10 12 -12 M -10 -39 q -3 -9 -11 -10 M 14 -38 q 8 -6 13 -5', 1.5);
    if (front === 'buzz') {
      for (let i = 0; i < 14; i++) { const x = -30 + i * 4.6, y = -38 + Math.abs(x) * 0.28 + (i % 2) * 4; s += line(`M ${x} ${y} l 1 -2.5`, 1.3, '#cfc3b8'); }
    }
    if (front === 'neat') s += line('M -12 -33 q 14 2 30 14', 1.8, '#fff', ' opacity=".7"');
    else if (isDark(color) && front !== 'buzz') s += line('M -26 -32 q 9 -7 20 -7 M 12 -40 q 10 1 17 9', 2.2, '#fff', ' opacity=".75"');
    return s + '</g>';
  }
  function hairBack(back, color) {
    if (!back) return '';
    let s = ink(BACK[back], color);
    if (isDark(color)) s += line(back === 'long' ? 'M -42 18 q -3 22 0 42 M 42 18 q 3 22 0 42' : 'M -42 12 q -2 10 0 18 M 42 12 q 2 10 0 18', 1.8, '#fff', ' opacity=".55"');
    return s;
  }

  function face(look) {
    let s = '';
    if (look.eyes === 'happy') s += line('M -13 -1 q 4 -5.5 8 0 M 5 -1 q 4 -5.5 8 0', 2.4);
    else s += `<ellipse cx="-9" cy="-3" rx="2.3" ry="3.4" fill="${K}"/><ellipse cx="9" cy="-3" rx="2.3" ry="3.4" fill="${K}"/>`;
    s += line('M 2 4 q -6 3 0 7', 2);                       // the little "c" nose
    if (look.mouth === 'open') {
      s += `<path d="M -21 13 Q 0 36 21 13 Q 0 19 -21 13 Z" fill="#5e1a1a" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>`;
      s += `<path d="M -7 26 Q 0 21 7 26 Q 0 30 -7 26 Z" fill="#d36b6b"/>`;
    } else {
      const deep = look.mouth === 'grin' ? 30 : 26;
      s += line(`M -22 12 Q 0 ${deep} 22 12`, 2.4) + line('M -24 9 l 3.5 5 M 24 9 l -3.5 5', 1.8);
    }
    const g = look.glasses;
    if (g === 'silver' || g === 'thin') {
      const c = g === 'silver' ? '#8e98a3' : '#4a4d52';
      const hex = (cx) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${(cx + 10.5 * Math.cos(a)).toFixed(1)},${(-3 + 10.5 * Math.sin(a)).toFixed(1)}`; }).join(' ');
      s += g === 'silver'
        ? `<polygon points="${hex(-11)}" fill="none" stroke="${c}" stroke-width="2"/><polygon points="${hex(11)}" fill="none" stroke="${c}" stroke-width="2"/>`
        : `<circle cx="-11" cy="-3" r="10" fill="none" stroke="${c}" stroke-width="1.9"/><circle cx="11" cy="-3" r="10" fill="none" stroke="${c}" stroke-width="1.9"/>`;
      s += line('M -1.5 -5 q 1.5 -2 3 0 M -21 -6 L -38 -9 M 21 -6 L 38 -9', 1.9, c);
    } else if (g === 'square') {
      s += `<rect x="-23" y="-12" width="20" height="17" rx="5" fill="none" stroke="${K}" stroke-width="3.6"/><rect x="3" y="-12" width="20" height="17" rx="5" fill="none" stroke="${K}" stroke-width="3.6"/>`;
      s += line('M -3 -6 L 3 -6 M -23 -8 L -38 -10 M 23 -8 L 38 -10', 3.2);
    }
    return s;
  }

  function hat(w) {
    const c = w.hatColor;
    if (w.hat === 'earmuffs') {
      return line('M -40 -4 C -42 -62 42 -62 40 -4', 6) + line('M -40 -4 C -42 -62 42 -62 40 -4', 3, shade(c, -40)) +
        `<g transform="translate(-42 2)">${ink(oval(11, 12), c)}</g><g transform="translate(42 2)">${ink(oval(11, 12), c)}</g>`;
    }
    const band = shade(c, -35);
    return ink('M -45 -12 C -47 -70 47 -70 45 -12 Z', c) +
      line('M -24 -48 L -25 -18 M -8 -55 L -8 -18 M 8 -55 L 8 -18 M 24 -48 L 25 -18', 1.6, band) +
      ink('M -47 -22 Q 0 -31 47 -22 L 47 -8 Q 0 -16 -47 -8 Z', band) +
      `<g transform="translate(0 -60)">${ink(oval(10, 9.5), c === '#ffffff' ? '#d64541' : '#ffffff')}</g>`;
  }

  function head(look, person, outfit, opts = {}) {
    const front = look.front;
    const back = person.hair || look.back;
    let s = '';
    if (SHORT.has(front) && !back) {
      s += ink('M -37 -7 C -50 -9 -50 15 -36 12', look.skin) + line('M -41 -1 q -4 4 0 7', 1.6);
      s += ink('M 37 -7 C 50 -9 50 15 36 12', look.skin) + line('M 41 -1 q 4 4 0 7', 1.6);
    }
    s += ink(HEAD, look.skin);
    s += hairFront(person.hair === 'bob' && front === 'center' ? 'side' : front, look.hairColor, look.partFlip);
    s += face({ ...look, glasses: person.glasses ? (look.glasses || 'thin') : null });
    if (outfit === 'winter' && !opts.noHat) s += hat(look.winter);
    return s;
  }

  /* ---------- limbs & props ---------- */
  function hand(x, y, c, mitten) {
    return `<g transform="translate(${x} ${y})">${ink(oval(mitten ? 7 : 6, mitten ? 6.5 : 5.5), c, 2)}${mitten ? '' : line('M -2 -4 l 0 3 M 1.5 -4.5 l 0 3', 1.3)}</g>`;
  }
  function arm(x0, y0, x1, y1, color, h, bend) {
    const d = `M ${x0} ${y0} Q ${(x0 + x1) / 2 + bend} ${(y0 + y1) / 2} ${x1} ${y1}`;
    return line(d, 11.5) + line(d, 7, color) + hand(x1, y1, h.c, h.mitten);
  }
  function mug(x, y, c = '#d64541') {
    return `<g transform="translate(${x} ${y})">${line('M 7 -6 q 8 0 8 6 q 0 6 -8 6', 2.2)}${ink('M -8 -10 L 8 -10 L 7 7 L -7 7 Z', c, 2.2)}` +
      `${line('M -3 -14 q -3 -5 0 -9 q 3 -4 0 -8 M 3 -14 q -3 -5 0 -9', 1.6, '#fff', ' opacity=".9"')}</g>`;
  }
  function shoe(cx, cy, rot, c) {
    return `<g transform="translate(${cx} ${cy}) rotate(${rot})">${ink(oval(14, 7.5), c)}${line('M -11 3 Q 0 6.5 11 3', 1.4, '#fff', ' opacity=".5"')}</g>`;
  }
  const scribble = (w) => line(`M ${-w} 2 q 5 -3 10 0 t 10 0 t 10 0 t 10 0 t 10 0 t 10 0`, 1.3, K, ' opacity=".7"');

  /**
   * opts: { pose: 'stand'|'sit'|'upper'|'cross', outfit: 'winter'|'casual',
   *         wave: 'left'|'right'|'both', kick: true, mug: true, mugColor, drop, fork: true }
   */
  function character(person, opts = {}) {
    const look = window.LOOKS[person.look];
    const outfit = opts.outfit || 'casual';
    const pose = opts.pose || 'stand';
    const extra = person.h * PX_PER_IN - 150;
    let T = 48 + extra * 0.35, L = 38 + extra * 0.65;
    if (pose !== 'stand') T = 46 + extra * 0.3;

    const winter = outfit === 'winter';
    const w = look.winter, c = look.casual;
    const top = winter ? w.coat : c.top;
    const skirt = !winter && c.bottomType === 'skirt';
    const pants = winter ? w.pants : c.bottom;
    const hnd = winter ? { c: w.scarf, mitten: true } : { c: look.skin };
    const shoeC = winter ? '#7a4b2a' : (look.shoe || (skirt ? '#262626' : '#8a5a34'));

    const tb = pose === 'stand' ? -L : pose === 'cross' ? -10 : 0;
    const y0 = tb - T;
    const headY = y0 - 27;

    let s = '';
    // back hair sits behind everything
    const hb = person.hair || look.back;
    if (hb) s += `<g transform="translate(0 ${headY})">${hairBack(hb, look.hairColor)}</g>`;

    /* legs */
    const leg = (side, x0, y0_, y1) => skirt
      ? ink(`M ${side * 5} ${y0_} L ${side * 11} ${y0_} L ${side * 11} ${y1} L ${side * 5} ${y1} Z`, look.skin, 1.8) +
        ink(`M ${side * 4.5} ${y1 - 9} L ${side * 11.5} ${y1 - 9} L ${side * 11.5} ${y1} L ${side * 4.5} ${y1} Z`, '#ffffff', 1.6)
      : ink(`M ${side * 3} ${y0_} L ${side * 19} ${y0_} L ${side * 18} ${y1} L ${side * 4} ${y1} Z`, pants, 2);
    if (pose === 'stand') {
      s += scribble(34);
      s += leg(-1, 0, tb - 4, -5) + shoe(-14, -5, -6, shoeC);
      if (opts.kick) s += `<g transform="rotate(-32 10 ${tb})">${leg(1, 0, tb - 4, -5)}${shoe(14, -5, 6, shoeC)}</g>` + line(`M 44 ${tb + 2} q 8 6 6 16 M 50 ${tb - 6} q 10 8 8 20`, 1.5);
      else s += leg(1, 0, tb - 4, -5) + shoe(14, -5, 6, shoeC);
    } else if (pose === 'sit') {
      const drop = opts.drop || 44;
      s += ink('M -25 -6 L 25 -6 L 25 8 Q 0 12 -25 8 Z', skirt ? c.bottom : pants, 2);
      s += leg(-1, 0, 6, drop - 6) + leg(1, 0, 6, drop - 6);
      s += shoe(-13, drop - 4, -4, shoeC) + shoe(13, drop - 4, 4, shoeC);
    }

    /* torso */
    const shirt = `M -17 ${y0} C -25 ${y0} -27 ${y0 + 6} -26 ${y0 + 14} L -27 ${tb} Q 0 ${tb + 4} 27 ${tb} L 26 ${y0 + 14} C 27 ${y0 + 6} 25 ${y0} 17 ${y0} Z`;
    if (winter) {
      const cb = pose === 'stand' ? tb + 8 : tb;
      s += ink(`M -18 ${y0} C -27 ${y0} -29 ${y0 + 6} -28 ${y0 + 14} L -31 ${cb} Q 0 ${cb + 4} 31 ${cb} L 28 ${y0 + 14} C 29 ${y0 + 6} 27 ${y0} 18 ${y0} Z`, top);
      if (w.puffer) for (let i = 1; i < 4; i++) { const yy = y0 + (cb - y0) * i / 4; s += line(`M -28 ${yy} Q 0 ${yy + 5} 28 ${yy}`, 1.5); }
      s += line(`M 0 ${y0 + 8} L 0 ${cb}`, 1.6);
      if (!w.puffer) for (let i = 1; i <= 3; i++) s += `<circle cx="-5" cy="${y0 + (cb - y0) * i / 4}" r="2.3" fill="${K}"/>`;
      if (w.collar) s += ink(`M -18 ${y0} L -6 ${y0 + 13} L 0 ${y0 + 4} L 6 ${y0 + 13} L 18 ${y0} Z`, w.collar, 2);
    } else {
      s += ink(shirt, top);
      const t = c.type;
      if (t === 'dots') s += `<path d="${shirt}" fill="url(#pnDots)" transform="${OFF}"/>`;
      if (t === 'stripe') for (let i = 0; i < 3; i++) { const yy = y0 + 13 + i * (T - 18) / 3; s += line(`M -26.5 ${yy} L 26.5 ${yy}`, 4.5, c.accent); }
      if (t === 'cardigan') {
        s += ink(`M -7 ${y0} L 7 ${y0} L 6 ${tb} L -6 ${tb} Z`, c.inner, 1.8);
        for (let i = 1; i <= 3; i++) s += `<circle cx="-10" cy="${y0 + T * 0.8 * i / 4}" r="2" fill="${K}"/>`;
      }
      if (t === 'collar') s += ink(`M -16 ${y0 + 6} L -4 ${y0 + 19} L 0 ${y0 + 10} L 4 ${y0 + 19} L 16 ${y0 + 6} Z`, c.inner, 2);
      if (t === 'polo') {
        s += ink(`M -17 ${y0 + 8} L -5 ${y0 + 21} L 0 ${y0 + 12} L 5 ${y0 + 21} L 17 ${y0 + 8} Z`, top, 2);
        s += line(`M 0 ${y0 + 13} L 0 ${y0 + 28}`, 1.6);
        s += `<circle cx="-2.5" cy="${y0 + 20}" r="1.6" fill="${K}"/><circle cx="-2.5" cy="${y0 + 26}" r="1.6" fill="${K}"/>`;
        s += line(`M -27 ${y0 + 21} L -20 ${y0 + 21} M 27 ${y0 + 21} L 20 ${y0 + 21}`, 1.6);
      }
      if (t === 'bowtie') {
        for (let i = 1; i <= 3; i++) s += `<circle cx="0" cy="${y0 + 18 + (T - 22) * i / 4}" r="1.6" fill="#888"/>`;
        s += `<path d="M 0 ${y0 + 15} L -12 ${y0 + 9} L -12 ${y0 + 21} Z M 0 ${y0 + 15} L 12 ${y0 + 9} L 12 ${y0 + 21} Z" fill="${K}" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/>`;
      }
      if (t === 'hoodie') s += line(`M -16 ${y0 + 1} Q 0 ${y0 + 14} 16 ${y0 + 1}`, 2) + line(`M -5 ${y0 + 8} L -6 ${y0 + 24} M 5 ${y0 + 8} L 6 ${y0 + 24}`, 1.8, '#eee') + line(`M -14 ${tb - T * 0.35} L 14 ${tb - T * 0.35} L 16 ${tb - 4} L -16 ${tb - 4} Z`, 1.6, shade(c.top, -40));
      if (t === 'sweater') s += line(`M -15 ${y0 + 1} Q 0 ${y0 + 9} 15 ${y0 + 1}`, 3, shade(c.top, -45)) + line(`M -26 ${tb - 5} Q 0 ${tb - 1} 26 ${tb - 5}`, 3, shade(c.top, -45));
      if (t === 'tee') s += line(`M -12 ${y0} Q 0 ${y0 + 8} 12 ${y0}`, 1.8);
      if (skirt) s += ink(`M -25 ${tb - 12} L 25 ${tb - 12} L 33 ${tb + (pose === 'stand' ? 12 : 8)} Q 0 ${tb + (pose === 'stand' ? 17 : 13)} -33 ${tb + (pose === 'stand' ? 12 : 8)} Z`, c.bottom) +
        line(`M -12 ${tb - 4} L -15 ${tb + 10} M 0 ${tb - 4} L 0 ${tb + 12} M 12 ${tb - 4} L 15 ${tb + 10}`, 1.3);
    }
    if (winter) {
      s += ink(`M -23 ${y0 - 5} Q 0 ${y0 + 6} 23 ${y0 - 5} L 23 ${y0 + 6} Q 0 ${y0 + 15} -23 ${y0 + 6} Z`, w.scarf, 2);
      s += ink(`M 8 ${y0 + 8} L 19 ${y0 + 8} L 21 ${y0 + 33} L 10 ${y0 + 34} Z`, w.scarf, 2);
      s += line(`M 12 ${y0 + 34} l -1 5 M 16 ${y0 + 34} l 0 5 M 20 ${y0 + 33} l 1 5`, 1.5);
    }

    /* arms */
    const sl = y0 + 7;
    const hy = pose === 'upper' ? y0 + T * 0.62 : y0 + T * 0.8;
    const wave = opts.wave;
    if (pose === 'cross') {
      s += arm(-22, sl, -15, tb - 6, top, hnd, -9);
      s += opts.mug ? arm(22, sl, 10, y0 + T * 0.52, top, hnd, 12) + mug(8, y0 + T * 0.45, opts.mugColor) : arm(22, sl, 15, tb - 6, top, hnd, 9);
    } else if (opts.mug) {
      s += arm(-22, sl, -32, hy, top, hnd, -6) + arm(22, sl, 10, y0 + T * 0.52, top, hnd, 12) + mug(8, y0 + T * 0.45, opts.mugColor);
    } else {
      const up = (side) => arm(side * 22, sl, side * 42, y0 - 20, top, hnd, side * 10) + line(`M ${side * 52} ${y0 - 34} q ${side * 6} 6 ${side * 4} 14 M ${side * 56} ${y0 - 20} q ${side * 5} 4 ${side * 3} 10`, 1.5);
      s += wave === 'left' || wave === 'both' ? up(-1) : arm(-22, sl, pose === 'upper' ? -27 : -33, hy, top, hnd, -6);
      s += wave === 'right' || wave === 'both' ? up(1) : arm(22, sl, pose === 'upper' ? 27 : 33, hy, top, hnd, 6);
      if (opts.fork) s += line(`M 27 ${hy - 4} L 29 ${hy - 22} M 26 ${hy - 22} l 0 -6 M 29 ${hy - 22} l 0 -7 M 32 ${hy - 22} l 0 -6 M 26 ${hy - 22} L 32 ${hy - 22}`, 2, '#8d939b');
    }
    if (pose === 'cross') {
      s += ink('M -40 -6 Q -40 -20 -20 -18 L 20 -18 Q 40 -20 40 -6 Q 40 4 20 2 L -20 2 Q -40 4 -40 -6 Z', skirt ? c.bottom : pants);
      s += line('M -4 -16 Q 0 -6 4 -16', 1.6) + shoe(-40, -4, -70, shoeC) + shoe(40, -4, 70, shoeC);
    }

    s += `<g transform="translate(0 ${headY})">${head(look, person, outfit, opts)}</g>`;
    return `<g class="pn-char">${s}</g>`;
  }

  const DEFS = `<defs><pattern id="pnDots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.5" fill="#fff"/><circle cx="7" cy="7" r="1.5" fill="#fff"/></pattern>` +
    `<filter id="inkP" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`;

  /* Portrait for the reveal card */
  function portrait(person) {
    return `<svg viewBox="-66 -128 132 136" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${DEFS}<g filter="url(#inkP)">${character(person, { pose: 'upper', outfit: 'casual', wave: 'both' })}</g></svg>`;
  }

  window.Peanuts = { character, portrait, mug, shade, K, PX_PER_IN };
})();
