(function () {
  const $ = (id) => document.getElementById(id);
  const byId = Object.fromEntries(window.PEOPLE.map(p => [p.id, p]));

  /* ---------- rotating scenes ---------- */
  const host = $('scenes');
  const PORTRAIT_VB = { outside: '190 0 1220 900', dining: '110 0 1380 900', living: '20 0 1560 900' };
  const scenes = window.Scenes.list.map((sc, i) => {
    const div = document.createElement('div');
    div.className = 'scene' + (i === 0 ? ' active' : '');
    div.style.background = sc.id === 'outside' ? sc.bg : '#f7f3ec';
    div.innerHTML = sc.build();
    host.appendChild(div);
    return { el: div, svg: div.querySelector('svg'), id: sc.id, bg: sc.bg };
  });
  function fit() {
    const portrait = innerWidth / innerHeight < 1.25;
    scenes.forEach(s => {
      s.svg.setAttribute('preserveAspectRatio', portrait ? 'xMidYMax meet' : 'xMidYMax slice');
      s.svg.setAttribute('viewBox', portrait ? PORTRAIT_VB[s.id] : '0 0 1600 900');
    });
  }
  addEventListener('resize', fit); fit();
  let cur = 0;
  setInterval(() => {
    if (document.hidden) return;
    scenes[cur].el.classList.remove('active');
    cur = (cur + 1) % scenes.length;
    scenes[cur].el.classList.add('active');
    document.querySelector('meta[name=theme-color]').content = cur === 0 ? '#6f83b8' : '#f7f3ec';
  }, 5000);

  /* ---------- countdown ---------- */
  (function () {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const day = new Date(2026, 11, 18);
    const d = Math.round((day - today) / 864e5);
    $('countdown').textContent = d > 1 ? `${d} days to go!` : d === 1 ? 'tomorrow!' : d === 0 ? "it's today!" : '';
  })();

  /* ---------- crypto (PBKDF2 → HMAC-SHA256 stream + tag) ---------- */
  const norm = (s) => (s || '').normalize('NFC').trim().toLowerCase().replace(/\s+/g, '');
  const unb64 = (s) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const enc = new TextEncoder();

  async function hmac(keyBytes, data) {
    const k = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    return new Uint8Array(await crypto.subtle.sign('HMAC', k, data));
  }
  function cat(a, b) { const o = new Uint8Array(a.length + b.length); o.set(a); o.set(b, a.length); return o; }

  async function unlock(id, password) {
    const e = window.SANTA_DATA && window.SANTA_DATA.people[id];
    if (!e) return null;
    const base = await crypto.subtle.importKey('raw', enc.encode(id + ':' + norm(password)), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits(
      { name: 'PBKDF2', hash: 'SHA-256', salt: unb64(e.s), iterations: window.SANTA_DATA.iter }, base, 512));
    const ek = bits.slice(0, 32), mk = bits.slice(32);
    const iv = unb64(e.iv), ct = unb64(e.c);
    const tag = await hmac(mk, cat(iv, ct));
    const want = unb64(e.t);
    let diff = tag.length ^ want.length;
    for (let i = 0; i < tag.length; i++) diff |= tag[i] ^ want[i];
    if (diff) return null;
    const out = new Uint8Array(ct.length);
    for (let blk = 0; blk * 32 < ct.length; blk++) {
      const ctr = new Uint8Array(4); new DataView(ctr.buffer).setUint32(0, blk);
      const ks = await hmac(ek, cat(iv, ctr));
      for (let j = 0; j < 32 && blk * 32 + j < ct.length; j++) out[blk * 32 + j] = ct[blk * 32 + j] ^ ks[j];
    }
    return JSON.parse(new TextDecoder().decode(out));
  }

  /* ---------- login ---------- */
  const form = $('loginForm');
  const STORE = 'ss-thread-2026';
  let me = null;

  $('peek').addEventListener('click', () => {
    const pw = $('pw');
    pw.type = pw.type === 'password' ? 'text' : 'password';
    $('peek').textContent = pw.type === 'password' ? '👀' : '🙈';
  });

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const err = $('error');
    err.textContent = '';
    let id = norm($('name').value);
    id = (window.ALIASES || {})[id] || id;
    const pw = $('pw').value;
    if (!id || !pw) { err.textContent = 'Fill in both boxes, please!'; return; }
    if (!window.crypto || !crypto.subtle) { err.textContent = 'This browser is too old. Try another one?'; return; }
    $('loginBtn').disabled = true;
    $('loginBtn').textContent = 'Checking…';
    let res = null;
    try { res = await unlock(id, pw); } catch (e) { res = null; }
    $('loginBtn').disabled = false;
    $('loginBtn').textContent = 'Open the hat 🎩';
    if (!res) {
      err.textContent = (byId[id] ? 'Good grief! That password doesn\'t match.' : 'Hmm, I don\'t know that name. Try your first name.').replace(/ (\S+)$/, '\u00A0$1');
      $('login').classList.remove('shake'); void $('login').offsetWidth; $('login').classList.add('shake');
      return;
    }
    me = { id, target: res.to };
    try { localStorage.setItem(STORE, JSON.stringify(me)); } catch (e) {}
    showDraw();
  });

  function showDraw(scroll = true) {
    $('login').hidden = true;
    $('draw').hidden = false;
    $('instructions').hidden = false;
    $('hello').textContent = byId[me.id].name;
    $('reveal').hidden = true;
    $('hatStage').hidden = false;
    $('drawBtn').hidden = false;
    $('drawSub').hidden = false;
    if (scroll) $('draw').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  $('logout').addEventListener('click', () => {
    try { localStorage.removeItem(STORE); } catch (e) {}
    me = null;
    $('draw').hidden = true; $('instructions').hidden = true; $('login').hidden = false;
    form.reset(); $('error').textContent = '';
    scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- the hat ---------- */
  $('drawBtn').addEventListener('click', () => {
    const stage = $('hatStage');
    $('drawBtn').disabled = true;
    stage.classList.add('shaking');
    const decoys = $('decoys');
    decoys.innerHTML = '';
    setTimeout(() => {
      for (let i = 0; i < 7; i++) {
        const d = document.createElement('div');
        d.className = 'decoy';
        d.style.setProperty('--dx', `${(i - 3) * 38 + (Math.random() * 20 - 10)}px`);
        d.style.setProperty('--rot', `${(Math.random() * 540 - 270).toFixed(0)}deg`);
        d.style.animationDelay = `${i * 0.09}s`;
        decoys.appendChild(d);
      }
    }, 500);
    setTimeout(() => {
      stage.classList.remove('shaking');
      $('chosenSlip').className = 'chosen-slip rise';
    }, 1500);
    setTimeout(() => {
      $('chosenSlip').className = 'chosen-slip pop';
      reveal();
    }, 2700);
  });

  function reveal() {
    const t = byId[me.target];
    $('target').textContent = t ? t.name : me.target;
    $('portrait').innerHTML = t ? window.Peanuts.portrait(t) : '';
    setTimeout(() => {
      $('hatStage').hidden = true;
      $('drawBtn').hidden = true;
      $('drawBtn').disabled = false;
      $('drawSub').hidden = true;
      $('chosenSlip').className = 'chosen-slip';
      $('decoys').innerHTML = '';
      $('reveal').hidden = false;
      confetti();
    }, 300);
  }

  function confetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = $('confetti');
    const cols = ['#d64541', '#2e7d4f', '#f2c94c', '#4f7cc9', '#e88aa0', '#fff'];
    for (let i = 0; i < 90; i++) {
      const b = document.createElement('div');
      b.className = 'bit';
      b.style.left = Math.random() * 100 + 'vw';
      b.style.background = cols[i % cols.length];
      b.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
      b.style.setProperty('--r', (Math.random() * 900 - 450) + 'deg');
      b.style.animationDuration = (2.2 + Math.random() * 2) + 's';
      b.style.animationDelay = (Math.random() * 0.6) + 's';
      box.appendChild(b);
    }
    setTimeout(() => (box.innerHTML = ''), 5200);
  }

  /* ---------- no hanging last words ---------- */
  // Glue the last two words of each text block together with a non-breaking space.
  function noOrphans(el) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    for (let i = nodes.length - 1; i >= 0; i--) {
      const t = nodes[i].nodeValue.replace(/\s+$/, '');
      if (!t) continue;
      const k = t.lastIndexOf(' ');
      if (k > 0) { nodes[i].nodeValue = t.slice(0, k) + '\u00A0' + t.slice(k + 1); return; }
      if (i > 0 && /\s$/.test(nodes[i - 1].nodeValue)) { // e.g. "say <em>you</em>"
        nodes[i - 1].nodeValue = nodes[i - 1].nodeValue.replace(/\s+$/, '\u00A0'); return;
      }
      if (t.includes(' ')) return;
    }
  }
  window.noOrphans = noOrphans;
  document.querySelectorAll('main p, main h1, main h2, main h3, main label, main li h3, .btn').forEach(noOrphans);

  /* ---------- returning visitor ---------- */
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || 'null');
    if (saved && byId[saved.id] && byId[saved.target]) { me = saved; showDraw(false); }
  } catch (e) {}
})();
