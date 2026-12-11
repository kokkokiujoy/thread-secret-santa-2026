/* Gentle falling snow on a canvas */
(function () {
  const c = document.getElementById('snow');
  const ctx = c.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, dpr, flakes = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(160, (w * h) / (reduce ? 30000 : 9000)));
    flakes = Array.from({ length: n }, () => make(true));
  }
  function make(anywhere) {
    const r = 1.2 + Math.random() * 3.2;
    return {
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -10,
      r, vy: 0.35 + r * 0.22 + Math.random() * 0.3,
      sway: Math.random() * Math.PI * 2, sw: 0.4 + Math.random() * 0.8,
      o: 0.55 + Math.random() * 0.45,
    };
  }
  let last = performance.now();
  function tick(now) {
    const dt = Math.min(3, (now - last) / 16.7); last = now;
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.vy * dt * (reduce ? 0.4 : 1);
      f.sway += 0.015 * dt;
      f.x += Math.sin(f.sway) * f.sw * 0.5 * dt;
      if (f.y > h + 10) Object.assign(f, make(false));
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${f.o})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  addEventListener('resize', resize);
  resize();
  requestAnimationFrame(tick);
})();
