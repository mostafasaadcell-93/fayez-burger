/* ============================================================
   FAYEZ BURGER — menu + ordering (concept demo)
   No build step. Menu + prices live in menu-data.js.
   The hero runs real 2D physics (Matter.js, vendored) so their food
   free-falls onto the checkered tray paper, piles up, and can be thrown.
   ============================================================ */
const F = window.FAYEZ;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LBP = n => 'LBP ' + Math.round(n).toLocaleString('en-US');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(pointer: fine)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ITEM = Object.fromEntries(F.items.map(i => [i.id, i]));
const CAT = Object.fromEntries(F.cats.map(c => [c.id, c]));
const FOOD = n => `assets/food/${n}.webp`;
const MENUIMG = n => `assets/menu/${n}.webp`;

/* =========================================================
   ART: drawn sauce cups, bottles and little menu icons
   ========================================================= */
const ART = {
  cup(c, w = 110) {
    return `<svg viewBox="0 0 120 96" width="${w}" aria-hidden="true">
      <ellipse cx="60" cy="86" rx="44" ry="8" fill="rgba(0,0,0,.45)"/>
      <path d="M14 34 L24 80 Q60 92 96 80 L106 34 Z" fill="#F4EFE6"/>
      <path d="M14 34 L24 80 Q60 92 96 80 L106 34 Z" fill="url(#cupShade)" opacity=".55"/>
      <ellipse cx="60" cy="34" rx="46" ry="15" fill="#FFFDF8"/>
      <ellipse cx="60" cy="35" rx="40" ry="11.5" fill="${c}"/>
      <path d="M36 34c8-7 22-8 30-2s-3 9-12 7 4-10 14-6" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="3" stroke-linecap="round"/>
      <defs><linearGradient id="cupShade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>
    </svg>`;
  },
  bottle(c, w = 60) {
    return `<svg viewBox="0 0 60 150" width="${w}" aria-hidden="true">
      <ellipse cx="30" cy="145" rx="22" ry="4" fill="rgba(0,0,0,.45)"/>
      <rect x="22" y="2" width="16" height="12" rx="3" fill="${c === '#9FD3F2' ? '#2F6FD6' : '#E9E2D6'}"/>
      <path d="M23 14h14v10c0 8 13 14 13 30v80a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8V54c0-16 13-22 13-30Z" fill="${c}" opacity="${c === '#9FD3F2' ? .55 : 1}"/>
      <rect x="10" y="74" width="40" height="30" fill="rgba(255,255,255,.88)"/>
      <rect x="14" y="84" width="32" height="4" rx="2" fill="${c}" opacity=".8"/><rect x="18" y="92" width="24" height="3" rx="1.5" fill="${c}" opacity=".5"/>
      <path d="M16 56c0-10 6-15 9-20v96c-5 0-9-3-9-8Z" fill="#fff" opacity=".22"/>
    </svg>`;
  },
  icon(cat) {
    const bg = `<rect width="100" height="100" rx="18" fill="#24211E"/><path d="M0 70h100v12a18 18 0 0 1-18 18H18A18 18 0 0 1 0 82Z" fill="url(#chk)" opacity=".35"/>
      <defs><pattern id="chk" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#EDE7DC"/><rect width="6" height="6" fill="#121110"/><rect x="6" y="6" width="6" height="6" fill="#121110"/></pattern></defs>`;
    const art = {
      burgers: `<path d="M22 52c0-17 12-26 28-26s28 9 28 26Z" fill="#D98A3D"/><g fill="#F7E3B5"><ellipse cx="38" cy="36" rx="2" ry="1.2"/><ellipse cx="52" cy="32" rx="2" ry="1.2"/><ellipse cx="62" cy="40" rx="2" ry="1.2"/><ellipse cx="45" cy="43" rx="2" ry="1.2"/></g>
        <path d="M20 54h60l-6 6-6-4-6 5-6-5-6 5-6-5-6 5-6-4-6 4Z" fill="#5DAA3C"/><path d="M22 58h56l-8 10-6-6-8 6Z" fill="#F2B53B"/><rect x="21" y="60" width="58" height="9" rx="4.5" fill="#5A2E1A"/><path d="M22 70h56v4a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6Z" fill="#C97B36"/>`,
      sandwiches: `<path d="M12 60c0-10 8-16 18-16h40c10 0 18 6 18 16Z" fill="#D98A3D"/><g fill="#F7E3B5"><ellipse cx="30" cy="51" rx="1.8" ry="1"/><ellipse cx="44" cy="48" rx="1.8" ry="1"/><ellipse cx="58" cy="49" rx="1.8" ry="1"/><ellipse cx="72" cy="52" rx="1.8" ry="1"/></g>
        <path d="M12 61h76l-5 5-6-3-6 4-6-4-6 4-6-4-6 4-6-4-6 4-6-4-6 3Z" fill="#5DAA3C"/><rect x="13" y="64" width="74" height="7" rx="3.5" fill="#F2B53B"/><path d="M13 71h74v3a6 6 0 0 1-6 6H19a6 6 0 0 1-6-6Z" fill="#C97B36"/>`,
      starters: `<g fill="#F2C14E" stroke="#C9892F" stroke-width="1"><rect x="34" y="22" width="7" height="34" rx="2" transform="rotate(-10 37 39)"/><rect x="44" y="18" width="7" height="38" rx="2"/><rect x="54" y="20" width="7" height="36" rx="2" transform="rotate(8 57 38)"/><rect x="62" y="26" width="7" height="30" rx="2" transform="rotate(16 65 41)"/><rect x="40" y="26" width="7" height="30" rx="2" transform="rotate(4 43 41)"/></g>
        <path d="M28 44h44l-6 36H34Z" fill="#C8231F"/><path d="M28 44h44l-1 6H29Z" fill="#8B1A1A"/><circle cx="50" cy="62" r="7" fill="#F1E6D2"/>`,
      pasta: `<path d="M16 50h68c0 18-15 30-34 30S16 68 16 50Z" fill="#B5643C"/><ellipse cx="50" cy="50" rx="34" ry="10" fill="#C57549"/><ellipse cx="50" cy="49" rx="29" ry="7.5" fill="#F3DDA6"/>
        <g fill="#C9892F" opacity=".7"><circle cx="40" cy="48" r="2"/><circle cx="55" cy="51" r="2.4"/><circle cx="62" cy="47" r="1.6"/><circle cx="47" cy="45" r="1.4"/></g><path d="M50 46l6-14M53 40l5-3M51 43l-5-3" stroke="#4E7D36" stroke-width="2" stroke-linecap="round"/>`,
      platters: `<ellipse cx="50" cy="58" rx="38" ry="20" fill="#F4EFE6"/><ellipse cx="50" cy="57" rx="31" ry="15" fill="#E7DFD1"/>
        <g fill="#F2C14E"><rect x="28" y="46" width="5" height="18" rx="1.5" transform="rotate(-30 30 55)"/><rect x="34" y="44" width="5" height="18" rx="1.5" transform="rotate(-20 36 53)"/><rect x="38" y="47" width="5" height="16" rx="1.5" transform="rotate(-38 40 55)"/></g>
        <path d="M50 48c8-4 18-2 20 6s-6 12-14 11-12-12-6-17Z" fill="#C98439"/><circle cx="66" cy="62" r="6" fill="#9BCB6B"/><circle cx="61" cy="65" r="4" fill="#F7F1E2"/>`,
    }[cat] || '';
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${bg}${art}</svg>`;
  },
};
const thumbArt = it => it.img ? `<img src="${MENUIMG(it.img)}" alt="" loading="lazy" decoding="async">` : it.dip ? `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="18" fill="#24211E"/><g transform="translate(8 14) scale(.7)">${ART.cup(it.dip).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg>`
  : it.drink ? `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="18" fill="#24211E"/>${it.drink.map((c, k, a) => `<g transform="translate(${50 - a.length * 13 + k * 26} 14) scale(.48)">${ART.bottle(c).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`).join('')}</svg>` : ART.icon(it.cat);

/* =========================================================
   FX: puffs + flying crumbs
   ========================================================= */
function burst(host, x, y, { puffs = 6, bits = 14, colors = ['#F2B53B', '#C8231F', '#E0892E', '#F1E6D2'], spread = 1, shape = 'dot' } = {}) {
  if (REDUCED) return;
  for (let k = 0; k < puffs; k++) {
    const p = document.createElement('i'); p.className = 'puff';
    const s = 18 + Math.random() * 30; p.style.cssText = `width:${s}px;height:${s}px;left:${x - s / 2}px;top:${y - s / 2}px`;
    host.appendChild(p);
    const dx = (k / Math.max(1, puffs - 1) - .5) * 240 * spread, dy = -10 - Math.random() * 34;
    p.animate([{ transform: 'scale(.3)', opacity: .9 }, { transform: `translate(${dx}px,${dy}px) scale(1.7)`, opacity: 0 }], { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => p.remove();
  }
  for (let k = 0; k < bits; k++) {
    const d = document.createElement('i'); d.className = 'bit';
    const c = colors[k % colors.length];
    d.style.cssText = shape === 'fry' ? `width:5px;height:${14 + Math.random() * 10}px;background:${c}` : `width:${5 + Math.random() * 5}px;height:${3 + Math.random() * 4}px;background:${c}`;
    d.style.left = x + 'px'; d.style.top = y + 'px';
    host.appendChild(d);
    const a = Math.PI + Math.random() * Math.PI, v = (80 + Math.random() * 160) * spread;
    d.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v}px) rotate(${Math.random() * 400}deg)`, opacity: 1, offset: .45 },
      { transform: `translate(${Math.cos(a) * v * 1.5}px,${30 + Math.random() * 40}px) rotate(${Math.random() * 800}deg)`, opacity: 0 },
    ], { duration: 950 + Math.random() * 450, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => d.remove();
  }
}
const dropKeys = (h = 360, tilt = -8) => [
  { transform: `translateY(-${h}px) rotate(${tilt}deg) scale(.92,1.1)`, opacity: 1, easing: 'cubic-bezier(.55,0,1,.45)' },
  { transform: 'translateY(0) rotate(0) scale(1.12,.84)', opacity: 1, offset: .55, easing: 'cubic-bezier(.2,.9,.3,1)' },
  { transform: `translateY(-${Math.round(h * .08)}px) rotate(${-tilt / 4}deg) scale(.97,1.04)`, opacity: 1, offset: .76 },
  { transform: 'none', opacity: 1 },
];

/* =========================================================
   0. INTRO — logo stamp, the smashed burger slams on the tray paper,
      "THE SMASHED FAYEZ" lands like their post, then a checkered wipe.
      Once per visit, tap to skip. The hero drop waits for it.
   ========================================================= */
window.introDone = new Promise(resolve => {
  const el = $('#intro'), root = document.documentElement;
  if (!el || root.classList.contains('no-intro')) { el?.remove(); return resolve(); }
  try { sessionStorage.setItem('fz-intro', '1'); } catch { }
  // the dark screen is made of tiles so it can break away as a checkerboard
  const size = innerWidth < 640 ? 54 : 80, cols = Math.ceil(innerWidth / size), rows = Math.ceil(innerHeight / size);
  el.style.setProperty('--cols', cols);
  const cx = (cols - 1) / 2, cy = (rows - 1) / 2;
  $('#iTiles').innerHTML = Array.from({ length: cols * rows }, (_, k) => {
    const x = k % cols, y = Math.floor(k / cols), d = Math.round(Math.hypot(x - cx, (y - cy) * 1.2));
    return `<i class="${(x + y) % 2 ? 'lt' : ''}" style="--d:${d}"></i>`;
  }).join('');
  let done = false;
  const finish = () => {
    if (done) return; done = true;
    el.classList.add('out'); root.classList.remove('intro-on');
    const maxD = Math.round(Math.hypot(cx, cy * 1.2));
    setTimeout(resolve, 260);                       // the food starts falling while the tiles break away
    setTimeout(() => el.remove(), 560 + maxD * 28);
  };
  // the burger lands: crumbs + a little shake
  setTimeout(() => {
    if (done) return;
    const b = $('.burger', el).getBoundingClientRect();
    burst(el, b.left + b.width / 2, b.bottom - b.height * .08, { puffs: 6, bits: 18, spread: 1.2, colors: ['#F2B53B', '#C98439', '#5DAA3C', '#F1E6D2'] });
    el.querySelector('.stage').animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-4px,5px)' }, { transform: 'translate(3px,-2px)' }, { transform: 'none' }], { duration: 260 });
    if (navigator.vibrate) try { navigator.vibrate(18); } catch { }
  }, 1450);
  const go = () => { el.classList.add('go'); setTimeout(finish, 3300); };
  const pics = $$('img', el).map(i => i.decode().catch(() => { }));
  Promise.race([Promise.all(pics), new Promise(r => setTimeout(r, 1200))]).then(go);
  el.addEventListener('click', finish);
  addEventListener('keydown', finish, { once: true });
  setTimeout(finish, 7000);                         // safety net
});

/* =========================================================
   1. HERO — the food free-falls onto the tray (Matter.js)
   ========================================================= */
(function hero() {
  const host = $('#hero'), cv = $('#phys'), ctx = cv.getContext('2d'), tray = $('#tray');
  const words = $$('.h-ar span');
  const finish = () => { $('#hEn').classList.add('in'); $('#hCta').classList.add('in'); $('#hHint')?.classList.add('in'); };
  if (!window.Matter) { words.forEach(w => w.classList.add('in')); finish(); return; }
  const { Engine, Bodies, Body, Composite, Events, Query, Mouse, MouseConstraint, Sleeping } = Matter;

  const IMGS = {};
  const load = n => IMGS[n] || (IMGS[n] = new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = FOOD(n); }));
  // big pieces: their real food. w = share of the hero width, x = where it falls
  const LINEUP_WIDE = [
    { n: 'smash', w: .25, x: .5, label: 'Smashed. Stacked.' },
    { n: 'chicken', w: .21, x: .27 },
    { n: 'sandwich', w: .25, x: .74 },
    { n: 'cheese-fries', w: .19, x: .1 },
    { n: 'crispy-plate', w: .2, x: .9 },
    { n: 'pasta', w: .16, x: .62 },
  ];
  const LINEUP_NARROW = [
    { n: 'smash', w: .5, x: .62 },
    { n: 'chicken', w: .4, x: .2 },
    { n: 'sandwich', w: .5, x: .5 },
    { n: 'cheese-fries', w: .36, x: .84 },
  ];

  const SHADOW = document.createElement('canvas'); SHADOW.width = 128; SHADOW.height = 32;
  { const g = SHADOW.getContext('2d'), gr = g.createRadialGradient(64, 16, 0, 64, 16, 64); gr.addColorStop(0, 'rgba(0,0,0,.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.setTransform(1, 0, 0, .25, 0, 12); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
  let W = 0, H = 0, floorY = 0, engine, sprites = [], running = false, built = false, raf = 0, mc = null;
  const DPR = Math.min(innerWidth < 640 ? 1.5 : 2, devicePixelRatio || 1);

  function size() {
    const r = host.getBoundingClientRect(); W = r.width; H = r.height;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const trayH = W < 640 ? .2 : .22; host.style.setProperty('--trayH', trayH * 100 + '%');
    floorY = H - H * trayH * .55;
  }

  function world() {
    engine = Engine.create({ gravity: { y: 1.15 }, enableSleeping: true });
    engine.timing.timeScale = 1;
    const t = 200, opts = { isStatic: true, friction: .9, restitution: .1 };
    Composite.add(engine.world, [
      Bodies.rectangle(W / 2, floorY + t / 2, W * 3, t, { ...opts, label: 'floor' }),
      Bodies.rectangle(-t / 2, H / 2 - H, t, H * 4, opts),
      Bodies.rectangle(W + t / 2, H / 2 - H, t, H * 4, opts),
    ]);
    Events.on(engine, 'collisionStart', onHit);
    // food likes to stay the right way up: a soft spring pulls each piece back toward upright
    Events.on(engine, 'beforeUpdate', () => sprites.forEach(s => {
      if (!s.big || (mc && mc.body === s.b) || s.b.isSleeping || s.b.speed < .6) return;   // only while flying, so resting food can fall asleep
      let ang = s.b.angle % (Math.PI * 2); if (ang > Math.PI) ang -= Math.PI * 2; if (ang < -Math.PI) ang += Math.PI * 2;
      Body.setAngularVelocity(s.b, s.b.angularVelocity * .96 - ang * .012);
    }));
  }

  function foodBody(spec, img, x, y) {
    const w = Math.min(spec.w * W, W < 640 ? 260 : 400), ih = w * img.height / img.width, bh = ih * .84;
    const b = Bodies.rectangle(x, y, w * .92, bh, { chamfer: { radius: Math.min(w, bh) * .28 }, restitution: .28, friction: .7, frictionAir: .012, density: .0016, label: 'food' });
    const pre = document.createElement('canvas'); pre.width = Math.round(w * DPR); pre.height = Math.round(ih * DPR);
    pre.getContext('2d').drawImage(img, 0, 0, pre.width, pre.height);
    sprites.push({ b, img: pre, w, ih, bh, sq: 0, big: true, name: spec.n });
    Composite.add(engine.world, b);
    return b;
  }
  const BITS = [
    { k: 'fry', make: (x, y) => Bodies.rectangle(x, y, 7, 30 + Math.random() * 16, { restitution: .3, friction: .5, density: .002, angle: Math.random() * 3 }) },
    { k: 'jal', make: (x, y) => Bodies.circle(x, y, 9 + Math.random() * 3, { restitution: .45, friction: .4 }) },
    { k: 'seed', make: (x, y) => Bodies.circle(x, y, 3.2, { restitution: .5, friction: .2 }) },
    { k: 'leaf', make: (x, y) => Bodies.circle(x, y, 11 + Math.random() * 4, { restitution: .2, friction: .9, frictionAir: .05 }) },
    { k: 'cheese', make: (x, y) => Bodies.rectangle(x, y, 13, 13, { chamfer: { radius: 3 }, restitution: .35, angle: Math.random() * 3 }) },
  ];
  function bit(kind, x, y) {
    const spec = BITS.find(b => b.k === kind) || BITS[0];
    const b = spec.make(x, y); Body.setAngularVelocity(b, (Math.random() - .5) * .3);
    sprites.push({ b, kind, hue: Math.random() });
    Composite.add(engine.world, b);
    return b;
  }

  // landings: squash the food, kick up crumbs, thump the tray
  let lastFx = 0;
  function onHit(ev) {
    ev.pairs.forEach(p => {
      const s = sprites.find(o => o.big && (o.b === p.bodyA || o.b === p.bodyB)); if (!s) return;
      const v = Math.abs(s.b.velocity.y) + Math.abs(s.b.velocity.x) * .5;
      if (v < 2.2) return;
      s.sq = Math.min(1, v / 14);
      const now = performance.now();
      if (v > 6 && now - lastFx > 140) {
        lastFx = now;
        const pt = p.collision.supports?.[0] || s.b.position;
        burst(host, pt.x, Math.min(pt.y, floorY), { puffs: v > 10 ? 6 : 3, bits: v > 10 ? 14 : 6, spread: v > 10 ? 1.1 : .6, colors: s.name === 'cheese-fries' ? ['#F2B53B', '#4E7D36', '#E0892E'] : ['#F2B53B', '#C98439', '#5DAA3C', '#F1E6D2'] });
        if (p.bodyA.label === 'floor' || p.bodyB.label === 'floor') { tray.classList.remove('thud'); void tray.offsetWidth; tray.classList.add('thud'); }
        if (navigator.vibrate && v > 11 && s === sprites.find(o => o.big)) try { navigator.vibrate(14); } catch { }
      }
    });
  }

  function drawBit(s) {
    const { b } = s, p = b.position;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(b.angle);
    if (s.kind === 'fry') {
      const len = Math.max(30, Math.hypot(b.vertices[0].x - b.vertices[3].x, b.vertices[0].y - b.vertices[3].y));
      ctx.fillStyle = '#F2C14E'; ctx.fillRect(-3.5, -len / 2, 7, len); ctx.fillStyle = 'rgba(201,137,47,.65)'; ctx.fillRect(1.5, -len / 2, 2, len);
    } else if (s.kind === 'jal') {
      const r = b.circleRadius; ctx.fillStyle = '#3E7A2E'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
      ctx.fillStyle = '#9BCB6B'; ctx.beginPath(); ctx.arc(0, 0, r * .72, 0, 7); ctx.fill(); ctx.fillStyle = '#F4EEC9';
      for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(Math.cos(k * 1.6) * r * .35, Math.sin(k * 1.6) * r * .35, 1.6, 1.1, k, 0, 7); ctx.fill(); }
    } else if (s.kind === 'seed') {
      ctx.fillStyle = '#F7E3B5'; ctx.beginPath(); ctx.ellipse(0, 0, 4.2, 2.4, 0, 0, 7); ctx.fill();
    } else if (s.kind === 'leaf') {
      const r = b.circleRadius; ctx.fillStyle = s.hue > .5 ? '#5DAA3C' : '#7CC24E';
      ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, rr = r * (k % 2 ? .78 : 1.05); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-r * .6, 0); ctx.lineTo(r * .6, 0); ctx.stroke();
    } else if (s.kind === 'cheese') {
      ctx.fillStyle = '#F2B53B'; ctx.beginPath(); ctx.roundRect(-6.5, -6.5, 13, 13, 3); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-4, -4, 4, 3);
    }
    ctx.restore();
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    // contact shadows on the tray
    sprites.forEach(s => {
      if (!s.big) return;
      const p = s.b.position, d = Math.max(0, floorY - (p.y + s.bh / 2)), a = Math.max(0, .5 - d / 600);
      if (a <= 0) return;
      const sw = s.w * .9 * (1 - d / 1200);
      ctx.globalAlpha = a * 2; ctx.drawImage(SHADOW, p.x - sw / 2, floorY - 10, sw, 30); ctx.globalAlpha = 1;
    });
    sprites.forEach(s => {
      if (!s.big) return drawBit(s);
      const { b, img, w, ih, bh } = s; s.sq *= .86;
      const sx = 1 + .16 * s.sq, sy = 1 - .16 * s.sq;
      ctx.save(); ctx.translate(b.position.x, b.position.y); ctx.rotate(b.angle);
      ctx.translate(0, bh / 2); ctx.scale(sx, sy); ctx.translate(0, -bh / 2);
      ctx.drawImage(img, -w / 2, bh / 2 - ih, w, ih);
      ctx.restore();
    });
  }

  let last = 0, quiet = false;
  function loop(t) {
    if (!running) return;
    const dt = Math.min(32, t - (last || t)); last = t;
    Engine.update(engine, dt || 16.7);
    const moving = sprites.some(s => !s.b.isSleeping || (s.sq > .01)) || (mc && mc.body);
    if (moving || !quiet) draw();
    quiet = !moving;
    raf = quiet && !(mc && mc.mouse.button === 0) ? setTimeout(() => requestAnimationFrame(loop), 120) : requestAnimationFrame(loop);
  }
  const wake = () => { if (running && quiet) { quiet = false; } };
  cv.addEventListener('pointerdown', wake); cv.addEventListener('pointermove', wake, { passive: true });
  function start() { if (running) return; running = true; last = 0; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); clearTimeout(raf); }

  async function build(animate) {
    stop(); sprites = []; if (engine) { Composite.clear(engine.world, false); Engine.clear(engine); }
    size(); world();
    const lineup = W < 640 ? LINEUP_NARROW : LINEUP_WIDE;
    const imgs = await Promise.all(lineup.map(s => load(s.n)));
    if (!animate) {
      // settle everything instantly (reduced motion, or after a resize)
      lineup.forEach((s, i) => imgs[i] && foodBody(s, imgs[i], s.x * W, floorY - 200 - i * 160));
      for (let k = 0; k < 50; k++) ['fry', 'seed', 'jal', 'leaf', 'cheese'].forEach((kd, j) => (k + j) % 4 === 0 && bit(kd, Math.random() * W, floorY - 300 - k * 12));
      for (let k = 0; k < 500; k++) Engine.update(engine, 16.7);
      draw(); words.forEach(w => w.classList.add('in')); finish();
      if (!REDUCED) start();
      return;
    }
    start();
    lineup.forEach((s, i) => setTimeout(() => {
      if (!imgs[i]) return;
      const b = foodBody(s, imgs[i], s.x * W + (Math.random() - .5) * 20, -H * .35);
      Body.setVelocity(b, { x: (Math.random() - .5) * 2, y: 6 });
      Body.setAngle(b, (Math.random() - .5) * .35); Body.setAngularVelocity(b, (Math.random() - .5) * .04);
      if (i === 0) setTimeout(() => words[0].classList.add('in'), 650);
      if (i === 1) setTimeout(() => words[1].classList.add('in'), 650);
    }, 60 + i * 480));
    // then the toppings rain down
    const n = W < 640 ? 22 : 40, t0 = 60 + lineup.length * 480;
    for (let k = 0; k < n; k++) setTimeout(() => {
      const kind = ['fry', 'fry', 'seed', 'seed', 'jal', 'leaf', 'cheese'][k % 7];
      bit(kind, W * (.05 + Math.random() * .9), -40 - Math.random() * 80);
    }, t0 + k * (W < 640 ? 55 : 40));
    setTimeout(finish, t0 + 500);
    built = true;
  }

  // ---- interaction ----
  function hop(b) {
    Sleeping.set(b, false);
    Body.setVelocity(b, { x: (Math.random() - .5) * 6, y: -12 - Math.random() * 5 });
    Body.setAngularVelocity(b, (Math.random() - .5) * .3);
  }
  function sprinkle(x, y) {
    for (let k = 0; k < 7; k++) bit(['fry', 'seed', 'jal', 'cheese', 'leaf'][k % 5], x + (Math.random() - .5) * 40, y - 10 - k * 6);
    // keep the pile from growing forever
    const smalls = sprites.filter(s => !s.big);
    if (smalls.length > (W < 640 ? 45 : 80)) smalls.slice(0, 7).forEach(s => { Composite.remove(engine.world, s.b); sprites.splice(sprites.indexOf(s), 1); });
  }
  if (FINE) {
    // desktop: grab and throw anything
    const attach = () => {
      if (mc) Composite.remove(engine.world, mc);
      const m = Mouse.create(cv); m.pixelRatio = 1;
      // Matter's wheel listeners would block page scrolling over the hero
      ['mousewheel', 'DOMMouseScroll', 'wheel'].forEach(ev => cv.removeEventListener(ev, m.mousewheel));
      mc = MouseConstraint.create(engine, { mouse: m, constraint: { stiffness: .18, damping: .1, render: { visible: false } } });
      Composite.add(engine.world, mc);
      Events.on(mc, 'startdrag', () => cv.style.cursor = 'grabbing');
      Events.on(mc, 'enddrag', () => cv.style.cursor = 'grab');
    };
    const prevBuild = build; build = async a => { await prevBuild(a); attach(); };
    cv.style.cursor = 'grab';
    cv.addEventListener('dblclick', e => { const r = cv.getBoundingClientRect(); sprinkle(e.clientX - r.left, e.clientY - r.top); });
  } else {
    // phones: tap food to make it hop, tap empty space for a handful of toppings. Scrolling stays free.
    let down = null;
    cv.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
    cv.addEventListener('pointerup', e => {
      if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 10 || performance.now() - down.t > 400) return (down = null);
      down = null;
      const r = cv.getBoundingClientRect(), pt = { x: e.clientX - r.left, y: e.clientY - r.top };
      const hit = Query.point(sprites.filter(s => s.big).map(s => s.b), pt)[0];
      hit ? hop(hit) : pt.y > H * .45 && sprinkle(pt.x, pt.y);
    });
  }

  // run only while the hero is on screen
  new IntersectionObserver(([e]) => { if (!built) return; e.isIntersecting && !REDUCED ? start() : stop(); }, { threshold: .02 }).observe(host);
  let rw = innerWidth, rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (Math.abs(innerWidth - rw) > 60) { rw = innerWidth; build(false); } }, 250); });

  // wait for the hero photos (max 1.6 s) so nothing falls half-loaded
  Promise.all([window.introDone, Promise.race([Promise.all(LINEUP_WIDE.map(s => load(s.n))), new Promise(r => setTimeout(r, 1600))])]).then(() => build(!REDUCED));
})();

/* =========================================================
   2. BAR, OPEN BADGE, HOURS, TICKER
   ========================================================= */
const bar = $('#bar');
addEventListener('scroll', () => bar.classList.toggle('solid', scrollY > 40), { passive: true });
function beirutNow() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Beirut', hour: 'numeric', hour12: false, weekday: 'short' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { h: +p.hour % 24, d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday) };
}
function isOpen() { const { h, d } = beirutNow(); return d !== F.hours.closedDay && h >= F.hours.open && h < F.hours.close; }
(function openBadge() {
  const b = $('#openBadge'), { d } = beirutNow(), open = isOpen();
  b.classList.toggle('closed', !open);
  b.lastElementChild.textContent = open ? 'Open now · till 12 AM' : d === F.hours.closedDay ? 'Closed today' : 'Opens 12 PM';
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], idx = [1, 2, 3, 4, 5, 6, 0];
  $('#hours').innerHTML = days.map((n, k) => `<li class="${idx[k] === d ? 'today' : ''}"><span>${n}</span>${idx[k] === F.hours.closedDay ? '<span class="x">Closed</span>' : '<span>12 PM – 12 AM</span>'}</li>`).join('');
})();
$('#mapsBtn').href = F.maps; $('#igLink').href = F.instagram; $('#ttLink').href = F.tiktok;
(function ticker() {
  const bits = ["It's not just a burger", '<span class="ar" lang="ar">جَوَّعْتَك... ما هيك؟</span>', "It's an experience", 'Order now · 70 868 605', '<span class="ar" lang="ar">قصتنا كبيرة</span>', 'Smashed. Stacked. Loaded.'];
  const row = bits.map(b => `<span>${b}</span>`).join('');
  $('#ticker').innerHTML = row + row + row + row;
})();

/* =========================================================
   3. THE MENU BOARD
   ========================================================= */
const PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
const priceTag = it => `<span class="price">${LBP(it.p)}${it.sizes ? '<small>from</small>' : it.unit ? `<small>/ ${esc(it.unit)}</small>` : ''}</span>`;
const badges = it => (it.sig ? '<span class="chip sig">House favorite</span>' : '') + (it.pop ? '<span class="chip">🔥 Popular</span>' : '') + (it.off ? '<span class="chip na">Not available</span>' : '');
function catArt(c) {
  if (c.art === 'dips') return `<div class="dips">${F.items.filter(i => i.cat === 'dips').map(i => `<span>${ART.cup(i.dip, 96)}</span>`).join('')}</div>`;
  if (c.art === 'drinks') return `<div class="drinks">${['#1B1F3B', '#F07A1A', '#2E8B3A', '#9FD3F2'].map((col, k) => `<span>${ART.bottle(col, k === 3 ? 44 : 54)}</span>`).join('')}</div>`;
  return `<img src="${FOOD(c.art)}" alt="" loading="lazy" decoding="async">`;
}
$('#cats').innerHTML = F.cats.map(c => `<a href="#${c.id}" data-cat="${c.id}">${c.name}</a>`).join('');
$('#board').innerHTML = F.cats.map(c => {
  const items = F.items.filter(i => i.cat === c.id), photos = items.filter(i => i.img);
  return `<section class="cat" id="${c.id}" aria-labelledby="h-${c.id}">
    <div class="cat-head">
      <div class="t"><span class="ar" lang="ar">${c.ar}</span><h2 id="h-${c.id}">${c.name}</h2><p>${esc(c.line)}</p><span class="label count">${items.length} on the menu</span></div>
      <div class="art" aria-hidden="true">${catArt(c)}</div>
    </div>
    ${photos.length ? `<div class="feat">${photos.map(it => `
      <button class="fcard" data-open="${it.id}" aria-label="${esc(it.n)}, ${LBP(it.p)}">
        <img src="${MENUIMG(it.img)}" alt="" loading="lazy" decoding="async">
        <span class="badges">${badges(it)}</span>
        <span class="tx"><h3>${esc(it.n)}</h3><span class="pr">${priceTag(it)}<span class="add" data-quick="${it.id}" aria-hidden="true">${PLUS}</span></span></span>
      </button>`).join('')}</div>` : ''}
    <div class="rows">${items.map(it => `
      <button class="row ${it.off ? 'off' : ''}" id="row-${it.id}" data-open="${it.id}" ${it.off ? 'aria-disabled="true"' : ''}>
        <span class="tx"><h4>${esc(it.n)} ${badges(it)}</h4>${it.d ? `<p>${esc(it.d)}${it.more ? '…' : ''}</p>` : ''}${priceTag(it)}</span>
        <span class="th">${thumbArt(it)}</span>
        <span class="add" data-quick="${it.id}" aria-hidden="true">${PLUS}</span>
      </button>`).join('')}</div>
  </section>`;
}).join('');

// category art free-falls in when the section shows up
const artIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; artIO.unobserve(e.target);
  const head = e.target.closest('.cat-head');
  const pieces = e.target.querySelector('img') ? [e.target.querySelector('img')] : [...e.target.querySelectorAll('.dips > *, .drinks > *')];
  pieces.forEach((p, k) => {
    p.classList.add('in');
    if (REDUCED) return;
    p.animate(dropKeys(pieces.length > 1 ? 260 : 420, k % 2 ? 9 : -9), { duration: 900, delay: k * 140, fill: 'backwards' });
    setTimeout(() => {
      const r = p.getBoundingClientRect(), hr = head.getBoundingClientRect();
      burst(head, r.left - hr.left + r.width / 2, r.bottom - hr.top - 10, { puffs: pieces.length > 1 ? 2 : 5, bits: pieces.length > 1 ? 4 : 12, spread: .8 });
    }, 500 + k * 140);
  });
}), { threshold: .35 });
$$('.cat-head .art').forEach(a => artIO.observe(a));
// rows rise in
const rowIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; rowIO.unobserve(e.target);
  if (REDUCED) return;
  const i = [...e.target.parentElement.children].indexOf(e.target) % 6;
  e.target.animate([{ opacity: 0, transform: 'translateY(40px) rotate(1.5deg)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: i * 70, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
}), { threshold: .1 });
$$('.row, .fcard').forEach(r => rowIO.observe(r));
// active category tab
const catLinks = $$('#cats a');
const catIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  catLinks.forEach(a => { const on = a.dataset.cat === e.target.id; a.classList.toggle('on', on); if (on && a.parentElement.scrollWidth > a.parentElement.clientWidth) a.parentElement.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' }); });
}), { rootMargin: '-35% 0px -60% 0px' });
F.cats.forEach(c => catIO.observe($('#' + c.id)));

$('#board').addEventListener('click', e => {
  const q = e.target.closest('[data-quick]');
  const o = e.target.closest('[data-open]'); if (!o) return;
  const it = ITEM[o.dataset.open]; if (it.off) return toast(`${it.n} isn't available right now`);
  if (q && !needsChoice(it)) return quickAdd(it, o.querySelector('img, svg'));
  openSheet(it.id);
});

/* =========================================================
   4. PRODUCT SHEET (Burgero style: remove what you don't want)
   ========================================================= */
const CUSTOM = ['sandwiches', 'burgers'];
const MAIN = /chicken|patty|tawouk|escalope|^crispy$|zinger|beef|pasta|fries$/i;
const DIPS = F.items.filter(i => i.cat === 'dips' && !i.off), DRINKS = F.items.filter(i => i.cat === 'drinks' && !i.off);
function ingredients(it) {
  if (!CUSTOM.includes(it.cat) || !it.d) return [];
  return it.d.replace(/^your choice of (beef or chicken|chicken or beef) patty,\s*/i, '')
    .split(/,\s*|\s+and\s+/).map(s => s.trim()).filter(Boolean)
    .map(s => ({ n: s, fixed: MAIN.test(s) }));
}
const hasChoice = it => /your choice of (beef or chicken|chicken or beef)/i.test(it.d || '');
const needsChoice = it => hasChoice(it) || !!it.sizes;
let S = null;
function openSheet(id) {
  const it = ITEM[id]; if (!it || it.off) return;
  S = { it, qty: 1, off: new Set(), size: it.sizes ? 0 : null, prot: hasChoice(it) ? 'Beef' : null, dips: new Set(), drinks: new Set() };
  const hero = it.img ? `<img class="photo" src="${MENUIMG(it.img)}" alt="${esc(it.n)}">`
    : it.dip ? ART.cup(it.dip, 200) : it.drink ? `<span style="display:flex;gap:8px;align-items:flex-end">${it.drink.map(c => ART.bottle(c, 70)).join('')}</span>`
    : `<img src="${FOOD(it.art || CAT[it.cat].art)}" alt="">`;
  const ings = ingredients(it);
  $('#sBody').innerHTML = `
    <div class="shero">${hero}</div>
    ${!it.img && !it.dip && !it.drink ? '<p class="more" style="margin:-4px 0 8px;text-align:center">Photo shows the category, not this exact item.</p>' : ''}
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">${badges(it)}</div>
    <h3 id="sTitle">${esc(it.n)}</h3>
    ${it.d ? `<p class="sd">${esc(it.d)}${it.more ? '…' : ''}</p>` : ''}
    ${it.sizes ? `<h5>Pieces</h5><div class="opts" data-grp="size">${it.sizes.map(([n, p], k) => `<button class="opt ${k === 0 ? 'on' : ''}" data-v="${k}"><i class="dot"></i><span>${esc(n)}</span><em>${LBP(p)}</em></button>`).join('')}</div>` : ''}
    ${S.prot ? `<h5>Your patty</h5><div class="opts" data-grp="prot">${['Beef', 'Chicken'].map(n => `<button class="opt ${n === S.prot ? 'on' : ''}" data-v="${n}"><i class="dot"></i><span>${n} patty</span></button>`).join('')}</div>` : ''}
    ${ings.length ? `<h5>What's inside · tap to remove</h5><div class="ings" id="ings">${ings.map(g => `<button class="ing ${g.fixed ? 'fixed' : ''}" data-ing="${esc(g.n)}" ${g.fixed ? 'tabindex="-1" aria-disabled="true"' : 'aria-pressed="true"'}>${esc(g.n)}</button>`).join('')}</div>${it.more ? '<p class="more">Their menu lists a few more toppings. Ask on WhatsApp if you need one held.</p>' : ''}` : ''}
    ${['dips', 'drinks'].includes(it.cat) ? '' : `
    <h5>Add a dip</h5><div class="opts" data-grp="dips">${DIPS.map(d => `<button class="opt multi" data-v="${d.id}"><i class="dot"></i><span class="sw" style="background:${d.dip}"></span><span>${esc(d.n)}</span><em>+${LBP(d.p)}</em></button>`).join('')}</div>
    <h5>Add a drink</h5><div class="opts" data-grp="drinks">${DRINKS.map(d => `<button class="opt multi" data-v="${d.id}"><i class="dot"></i><span>${esc(d.n)}${d.unit ? ` <small style="color:var(--mut)">(${esc(d.unit)})</small>` : ''}</span><em>+${LBP(d.p)}</em></button>`).join('')}</div>`}`;
  refreshSheet();
  $('#sheet').classList.add('on'); $('#sheet').setAttribute('aria-hidden', 'false'); $('#scrim').classList.add('on'); document.documentElement.classList.add('lock');
  $('#sBody').scrollTop = 0;
  if (!REDUCED) { const h = $('.shero > *'); h?.animate(dropKeys(260, -6), { duration: 850, delay: 150, fill: 'backwards' }); }
  setTimeout(() => $('#sAdd').focus({ preventScroll: true }), 350);
}
function unitPrice() {
  const it = S.it; let p = it.sizes ? it.sizes[S.size][1] : it.p;
  S.dips.forEach(id => p += ITEM[id].p); S.drinks.forEach(id => p += ITEM[id].p);
  return p;
}
function refreshSheet() { $('#sQty').textContent = S.qty; $('#sAdd').innerHTML = `Add · ${LBP(unitPrice() * S.qty)}`; }
function closeSheet() { $('#sheet').classList.remove('on'); $('#sheet').setAttribute('aria-hidden', 'true'); if (!$('#drawer').classList.contains('on')) { $('#scrim').classList.remove('on'); document.documentElement.classList.remove('lock'); } }
$('#sBody').addEventListener('click', e => {
  const ing = e.target.closest('.ing:not(.fixed)');
  if (ing) {
    const n = ing.dataset.ing; S.off.has(n) ? S.off.delete(n) : S.off.add(n);
    ing.classList.toggle('off', S.off.has(n)); ing.setAttribute('aria-pressed', !S.off.has(n));
    if (!REDUCED) ing.animate([{ transform: 'scale(1)' }, { transform: 'scale(.9) rotate(-3deg)' }, { transform: 'none' }], { duration: 300 });
    toast(S.off.has(n) ? `No ${n}` : `${n[0].toUpperCase() + n.slice(1)} is back`);
    return;
  }
  const o = e.target.closest('.opt'); if (!o) return;
  const grp = o.parentElement.dataset.grp, v = o.dataset.v;
  if (grp === 'size' || grp === 'prot') { $$('.opt', o.parentElement).forEach(x => x.classList.toggle('on', x === o)); grp === 'size' ? S.size = +v : S.prot = v; }
  else { const set = S[grp]; set.has(v) ? set.delete(v) : set.add(v); o.classList.toggle('on', set.has(v)); }
  refreshSheet();
});
$('#sMinus').onclick = () => { S.qty = Math.max(1, S.qty - 1); refreshSheet(); };
$('#sPlus').onclick = () => { S.qty = Math.min(30, S.qty + 1); refreshSheet(); };
$('#sClose').onclick = closeSheet;
$('#sAdd').onclick = () => {
  const it = S.it, notes = [];
  if (it.sizes) notes.push(it.sizes[S.size][0]);
  if (S.prot) notes.push(S.prot + ' patty');
  S.off.forEach(n => notes.push('No ' + n));
  S.dips.forEach(id => notes.push('+ ' + ITEM[id].n)); S.drinks.forEach(id => notes.push('+ ' + ITEM[id].n));
  addLine({ id: it.id, name: it.n, note: notes.join(' · '), unit: unitPrice(), qty: S.qty }, $('.shero > *'));
  closeSheet();
};
function quickAdd(it, from) { addLine({ id: it.id, name: it.n, note: it.unit ? it.unit : '', unit: it.p, qty: 1 }, from); }

/* =========================================================
   5. SEARCH
   ========================================================= */
const QUICK = [['🔥 Popular', i => i.pop], ['Chicken', i => /chicken|tawouk|escalope|crispy|zinger/i.test(i.d + i.n)], ['Beef', i => /beef/i.test(i.d)], ['Mushroom', i => /mushroom/i.test(i.d + i.n)], ['Spicy', i => /jalape|buffalo|doritos/i.test(i.d + i.n)], ['Cheddar', i => /chedda/i.test(i.d + i.n)], ['Under 550,000', i => i.p < 550000 && !['dips', 'drinks'].includes(i.cat)]];
$('#qchips').innerHTML = QUICK.map(([n], k) => `<button data-q="${k}">${n}</button>`).join('');
function results(list, label) {
  $('#sres').innerHTML = list.length ? list.map(it => `<button class="row ${it.off ? 'off' : ''}" data-open="${it.id}"><span class="tx"><h4>${esc(it.n)} ${badges(it)}</h4><p>${esc(CAT[it.cat].name)}${it.d ? ' · ' + esc(it.d) : ''}</p>${priceTag(it)}</span><span class="th">${thumbArt(it)}</span></button>`).join('')
    : `<p class="none">Nothing for “${esc(label)}”. Try “burger”, “mushroom” or “fries”.</p>`;
}
function runSearch(q) {
  const t = q.trim().toLowerCase(); if (!t) return results(F.items.filter(i => i.pop), '');
  const words = t.split(/\s+/);
  results(F.items.filter(i => words.every(w => (i.n + ' ' + (i.d || '') + ' ' + CAT[i.cat].name).toLowerCase().includes(w))), q);
}
function openSearch() { $('#searchOv').classList.add('on'); $('#searchOv').setAttribute('aria-hidden', 'false'); document.documentElement.classList.add('lock'); runSearch($('#sq').value); setTimeout(() => $('#sq').focus(), 80); }
function closeSearch() { $('#searchOv').classList.remove('on'); $('#searchOv').setAttribute('aria-hidden', 'true'); document.documentElement.classList.remove('lock'); }
$('#searchBtn').onclick = openSearch; $('#searchBtn2').onclick = openSearch; $('#sqClose').onclick = closeSearch;
$('#sq').addEventListener('input', e => runSearch(e.target.value));
$('#qchips').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; const [n, f] = QUICK[+b.dataset.q]; $('#sq').value = ''; results(F.items.filter(f), n); });
$('#sres').addEventListener('click', e => { const o = e.target.closest('[data-open]'); if (!o) return; closeSearch(); openSheet(o.dataset.open); });
addEventListener('keydown', e => { if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); } });

/* =========================================================
   6. CART + CHECKOUT (WhatsApp)
   ========================================================= */
let cart = [];
try { cart = JSON.parse(localStorage.getItem('fayez_cart_v1') || '[]').filter(l => ITEM[l.id]); } catch { cart = []; }
const save = () => { try { localStorage.setItem('fayez_cart_v1', JSON.stringify(cart)); } catch { } };
const iconFor = id => thumbArt(ITEM[id]);
function addLine(line, fromEl) {
  const same = cart.find(l => l.id === line.id && l.note === line.note && l.unit === line.unit);
  same ? same.qty += line.qty : cart.push({ ...line, key: Date.now() + Math.random() });
  save(); renderCart();
  if (fromEl) fly(fromEl, ITEM[line.id]);
  toast(`${line.qty > 1 ? line.qty + ' × ' : ''}${line.name} added`);
}
function fly(fromEl, it) {
  if (REDUCED) return bump();
  const pill = $('#pill'); pill.classList.add('show');
  const a = fromEl.getBoundingClientRect();
  const f = document.createElement('div'); f.className = 'flyer'; f.innerHTML = thumbArt(it); document.body.appendChild(f);
  requestAnimationFrame(() => {
    const b = pill.getBoundingClientRect();
    const x0 = a.left + a.width / 2 - 45, y0 = a.top + a.height / 2 - 45, x1 = b.left + 10, y1 = b.top + b.height / 2 - 45;
    f.animate([
      { transform: `translate(${x0}px,${y0}px) scale(${Math.min(2, a.width / 90)}) rotate(0)`, opacity: .95 },
      { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 180}px) scale(1) rotate(-25deg)`, opacity: 1, offset: .45 },
      { transform: `translate(${x1}px,${y1}px) scale(.25) rotate(25deg)`, opacity: .7 },
    ], { duration: 820, easing: 'cubic-bezier(.45,0,.3,1)' }).onfinish = () => { f.remove(); bump(); };
  });
}
function bump() { const p = $('#pill'); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
const total = () => cart.reduce((s, l) => s + l.unit * l.qty, 0);
const count = () => cart.reduce((s, l) => s + l.qty, 0);
let how = 'delivery', step = 'cart', geo = null;
const FIELDS = ['fName', 'fPhone', 'fAddr', 'fNote'];
const WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z"/></svg>';

function renderCart() {
  $('#pillN').textContent = count(); $('#pillT').textContent = LBP(total());
  $('#pill').classList.toggle('show', cart.length > 0 && !$('#drawer').classList.contains('on'));
  if (step === 'done') return;
  const body = $('#dbody'), foot = $('#dfoot');
  if (!cart.length) {
    body.innerHTML = `<div class="empty"><img src="${FOOD('smash')}" alt=""><b>Your tray is empty</b><span lang="ar" class="ar" style="display:block;font-weight:900;margin-top:4px">جَوَّعْتَك... ما هيك؟</span></div>`;
    foot.innerHTML = `<button class="cta" id="goMenu">See the menu</button>`;
    $('#goMenu').onclick = () => { closeCart(); $('#menu').scrollIntoView({ behavior: 'smooth' }); };
    return;
  }
  const keep = Object.fromEntries(FIELDS.map(id => [id, $('#' + id)?.value]));
  body.innerHTML = cart.map(l => `
    <div class="line" data-key="${l.key}">
      <div class="ico">${iconFor(l.id)}</div>
      <div><b>${esc(l.name)}</b>${l.note ? `<small>${esc(l.note)}</small>` : ''}<small>${LBP(l.unit)} each</small></div>
      <div class="r"><span class="price">${LBP(l.unit * l.qty)}</span>
        <div class="step"><button data-q="-1" aria-label="One less">−</button><span>${l.qty}</span><button data-q="1" aria-label="One more">+</button></div></div>
    </div>`).join('') + `
    <div class="form">
      <div class="seg" role="radiogroup" aria-label="How do you want it">
        <button data-how="delivery" class="${how === 'delivery' ? 'on' : ''}" role="radio" aria-checked="${how === 'delivery'}">🛵 Delivery</button>
        <button data-how="pickup" class="${how === 'pickup' ? 'on' : ''}" role="radio" aria-checked="${how === 'pickup'}">🏃 Pick up</button>
      </div>
      <div><label for="fName">Name</label><input id="fName" autocomplete="name" placeholder="Your name"></div>
      <div><label for="fPhone">Phone</label><input id="fPhone" type="tel" autocomplete="tel" placeholder="70 123 456"></div>
      ${how === 'delivery' ? `<div><label for="fAddr">Address</label><textarea id="fAddr" rows="3" placeholder="Area, street, building, floor, nearby landmark"></textarea></div>
      <button type="button" class="pin ${geo ? 'got' : ''}" id="pinBtn">${geo ? '📍 Location pinned ✓' : '📍 Pin my exact location'}</button>` : ''}
      <div><label for="fNote">Note <span style="text-transform:none;letter-spacing:0;font-weight:500;opacity:.7">(optional)</span></label><input id="fNote" maxlength="160" placeholder="Extra sauce, ring the bell…"></div>
      ${isOpen() ? '' : `<p class="closed-note">${beirutNow().d === F.hours.closedDay ? "We're closed on Wednesdays." : "We're closed right now (open 12 PM – 12 AM)."} You can still send it, they'll answer when they open.</p>`}
    </div>`;
  FIELDS.forEach(id => { if ($('#' + id) && keep[id] != null) $('#' + id).value = keep[id]; });
  foot.innerHTML = `<div class="tot"><span>Total</span><span class="price">${LBP(total())}</span></div>${how === 'delivery' ? '<p style="font-size:13px;color:var(--mut);margin-top:-6px">Delivery fee, if any, is confirmed on WhatsApp.</p>' : ''}<p class="err" id="fErr"></p>
    <button class="cta wa" id="sendBtn">${WA_SVG}Send order on WhatsApp</button>`;
}
function lbPhone(v) {
  let d = (v || '').replace(/\D/g, '');
  if (d.startsWith('00961')) d = d.slice(5); else if (d.startsWith('961')) d = d.slice(3);
  if (d.length === 8 && d.startsWith('0')) d = d.slice(1);
  return /^(3\d{6}|(70|71|76|78|79|81)\d{6}|[14-9]\d{6})$/.test(d) ? d : null;
}
$('#dbody').addEventListener('click', e => {
  const h = e.target.closest('[data-how]'); if (h) { how = h.dataset.how; renderCart(); return; }
  if (e.target.closest('#pinBtn')) return pinLocation();
  const q = e.target.closest('[data-q]'); if (!q) return;
  const key = +q.closest('.line').dataset.key, l = cart.find(x => x.key === key);
  l.qty += +q.dataset.q; if (l.qty < 1) cart = cart.filter(x => x !== l);
  save(); renderCart();
});
$('#dbody').addEventListener('input', e => { if (e.target.classList.contains('bad')) { e.target.classList.remove('bad'); $('#fErr').textContent = ''; } });
function pinLocation() {
  const b = $('#pinBtn');
  if (!navigator.geolocation) return toast('Location not available, type it instead');
  b.textContent = '📍 Finding you…'; b.disabled = true;
  navigator.geolocation.getCurrentPosition(p => {
    geo = { lat: +p.coords.latitude.toFixed(6), lng: +p.coords.longitude.toFixed(6) };
    b.disabled = false; b.classList.add('got'); b.textContent = '📍 Location pinned ✓'; toast('Pinned. The driver will see it');
  }, () => { b.disabled = false; b.textContent = '📍 Pin my exact location'; toast("Couldn't get your location, type it instead"); }, { enableHighAccuracy: true, timeout: 10000 });
}
$('#dfoot').addEventListener('click', e => { if (e.target.closest('#sendBtn')) send(); });
function send() {
  const v = id => ($('#' + id)?.value || '').trim();
  const name = v('fName'), phone = lbPhone(v('fPhone')), addr = v('fAddr'), note = v('fNote');
  $$('.form input, .form textarea').forEach(i => i.classList.remove('bad'));
  let err = '', bad = null;
  if (!name) { err = 'We need a name.'; bad = 'fName'; }
  else if (!phone) { err = "That doesn't look like a Lebanese number."; bad = 'fPhone'; }
  else if (how === 'delivery' && addr.length < 6 && !geo) { err = 'Tell us where to bring it (or pin your location).'; bad = 'fAddr'; }
  $('#fErr').textContent = err;
  if (err) { $('#' + bad).classList.add('bad'); $('#' + bad).focus(); return; }

  const lines = cart.map(l => `• ${l.qty} × ${l.name}${l.note ? ' (' + l.note + ')' : ''} — ${LBP(l.unit * l.qty)}`).join('\n');
  const where = how === 'delivery' ? `🛵 Delivery\n📍 ${addr || '(see pin)'}${geo ? `\n🗺️ https://maps.google.com/?q=${geo.lat},${geo.lng}` : ''}` : '🏃 Pick up';
  const msg = `🍔 New order — Fayez Burger\n\n${where}\n👤 ${name} · ${phone.replace(/^(\d{2})(\d{3})(\d{3})$/, '$1 $2 $3')}\n\n${lines}\n\n💵 Total: ${LBP(total())}${note ? `\n📝 ${note}` : ''}`;
  const waUrl = F.whatsapp ? `https://wa.me/${F.whatsapp}?text=${encodeURIComponent(msg)}` : '';

  step = 'done';
  $('#dbody').innerHTML = `<div class="done"><img src="${FOOD('smash')}" alt=""><p class="big" lang="ar">يلّا، عالطريق!</p>
    <p style="margin-top:8px">${waUrl ? 'Opening WhatsApp with your order typed out. Just hit send.' : ''}</p>
    ${waUrl ? '' : '<div class="demo">Demo mode: nothing was sent. This is the message the restaurant would get.</div>'}
    <pre class="wamsg">${esc(msg)}</pre></div>`;
  $('#dfoot').innerHTML = (waUrl ? `<a class="cta wa" href="${waUrl}" target="_blank" rel="noopener">${WA_SVG}Open WhatsApp</a>` : '') + `<button class="cta ghost" id="againBtn">Start a new order</button>`;
  $('#againBtn').onclick = () => { cart = []; geo = null; save(); step = 'cart'; renderCart(); closeCart(); };
  if (waUrl) { const w = window.open(waUrl, '_blank'); if (w) w.opener = null; else location.href = waUrl; }
}
function openCart() { closeSheet(); renderCart(); $('#drawer').classList.add('on'); $('#drawer').setAttribute('aria-hidden', 'false'); $('#scrim').classList.add('on'); document.documentElement.classList.add('lock'); $('#pill').classList.remove('show'); setTimeout(() => $('#closeCart').focus(), 300); }
function closeCart() { $('#drawer').classList.remove('on'); $('#drawer').setAttribute('aria-hidden', 'true'); if (!$('#sheet').classList.contains('on')) { $('#scrim').classList.remove('on'); document.documentElement.classList.remove('lock'); } renderCart(); }
$('#pill').onclick = openCart; $('#closeCart').onclick = closeCart;
$('#scrim').onclick = () => { closeSheet(); closeCart(); };
addEventListener('keydown', e => { if (e.key === 'Escape') { closeSheet(); closeCart(); closeSearch(); } });
let tt; function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 1700); }
renderCart();
