// Draws the garden pictures and the misted glass. script.js starts it.
// Scenes: home, sea, plant, trip (set by data-scene on <body>).
const garden = {
start() {
const root = document.body;
const TAU = Math.PI * 2;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const leaf = (c, x, y, len, wid, ang, a, b) => {
c.save(); c.translate(x, y); c.rotate(ang);
const g = c.createLinearGradient(0, -wid, len, wid); g.addColorStop(0, a); g.addColorStop(1, b);
c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(len * .25, -wid, len * .7, -wid * .9, len, 0); c.bezierCurveTo(len * .7, wid * .9, len * .25, wid, 0, 0); c.fillStyle = g; c.fill();
c.strokeStyle = 'rgba(240,240,210,.35)'; c.lineWidth = Math.max(1, wid * .035); c.beginPath(); c.moveTo(0, 0); c.lineTo(len * .96, 0);
for (let i = 1; i < 8; i++) { const t = i / 8.5, s = Math.sin(Math.PI * t) * wid * .62; c.moveTo(len * t, 0); c.lineTo(len * (t + .1), -s); c.moveTo(len * t, 0); c.lineTo(len * (t + .1), s); }
c.stroke(); c.restore();
};
const frond = (c, x, y, len, ang, col, col2) => {
for (let i = 2; i < 17; i++) { const t = i / 17, bend = ang + t * .5, px = x + Math.cos(ang + t * .25) * len * t, py = y + Math.sin(ang + t * .25) * len * t, l = len * .42 * Math.sin(Math.PI * (t * .82 + .12)); leaf(c, px, py, l, l * .1, bend - 1, col, col2); leaf(c, px, py, l, l * .1, bend + 1, col, col2); }
};
const flower = (c, x, y, r, a, b, rot) => {
for (let i = 0; i < 5; i++) { c.save(); c.translate(x, y); c.rotate(rot + i * TAU / 5); const g = c.createRadialGradient(0, 0, r * .08, 0, 0, r * 1.05); g.addColorStop(0, '#5a1420'); g.addColorStop(.35, a); g.addColorStop(1, b); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(r * .2, -r * .75, r * .95, -r * .7, r, -r * .1); c.bezierCurveTo(r * 1.02, r * .35, r * .5, r * .5, 0, 0); c.fill(); c.strokeStyle = 'rgba(90,20,32,.25)'; c.lineWidth = 1; for (let k = -2; k < 2; k++) { c.beginPath(); c.moveTo(r * .15, 0); c.lineTo(r * .85, k * r * .18); c.stroke(); } c.restore(); }
c.save(); c.translate(x, y); c.rotate(rot - .5); c.strokeStyle = '#f3d9a0'; c.lineWidth = r * .07; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(r * .4, -r * .15, r * .8, -r * .05); c.stroke(); c.fillStyle = '#f2c14e'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(r * (.45 + i * .045), -r * .1 + (i % 2 ? r * .08 : -r * .08), r * .035, 0, TAU); c.fill(); } c.restore();
};
const shroom = (c, x, y, s, a, b, spots) => {
let g = c.createLinearGradient(x - s * .2, 0, x + s * .2, 0); g.addColorStop(0, '#f1e4c8'); g.addColorStop(1, '#a98f6c');
c.fillStyle = g; c.beginPath(); c.moveTo(x - s * .13, y - s * .9); c.bezierCurveTo(x - s * .1, y - s * .4, x - s * .24, y - s * .1, x - s * .2, y); c.lineTo(x + s * .2, y); c.bezierCurveTo(x + s * .24, y - s * .1, x + s * .1, y - s * .4, x + s * .13, y - s * .9); c.fill();
c.fillStyle = '#d9c19a'; c.beginPath(); c.ellipse(x, y - s * .86, s * .6, s * .13, 0, 0, TAU); c.fill();
g = c.createRadialGradient(x - s * .2, y - s * 1.35, s * .05, x, y - s, s * .8); g.addColorStop(0, a); g.addColorStop(1, b);
c.fillStyle = g; c.beginPath(); c.moveTo(x - s * .64, y - s * .86); c.bezierCurveTo(x - s * .58, y - s * 1.62, x + s * .58, y - s * 1.62, x + s * .64, y - s * .86); c.quadraticCurveTo(x, y - s * .7, x - s * .64, y - s * .86); c.fill();
if (spots) { c.fillStyle = 'rgba(255,246,226,.85)'; [[-.3, 1.08, .07], [0, 1.28, .09], [.3, 1.1, .06], [-.08, 1, .05], [.14, .95, .04]].forEach((p) => { c.beginPath(); c.ellipse(x + s * p[0], y - s * p[1], s * p[2], s * p[2] * .8, 0, 0, TAU); c.fill(); }); }
};
const kelp = (c, x, y, h, w, a, b, ph) => {
const g = c.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.beginPath();
const X = (t, s) => x + Math.sin(t * 7 + ph) * w * 1.1 * t + s * w * Math.sin(Math.PI * Math.min(1, t * .9 + .1)) * (.8 + .2 * Math.sin(t * 40));
for (let i = 0; i <= 60; i++) c.lineTo(X(i / 60, -1), y - h * i / 60); for (let i = 60; i >= 0; i--) c.lineTo(X(i / 60, 1), y - h * i / 60); c.fill();
c.strokeStyle = 'rgba(240,240,210,.25)'; c.lineWidth = 1.5; c.beginPath(); for (let i = 0; i <= 56; i++) c.lineTo(X(i / 60, 0), y - h * i / 60); c.stroke();
};
const house = (c, x, y, w, h, wall, roof) => {
c.fillStyle = wall; c.fillRect(x, y - h, w, h); c.fillStyle = roof; c.beginPath(); c.moveTo(x - w * .1, y - h); c.lineTo(x + w * .5, y - h * 1.5); c.lineTo(x + w * 1.1, y - h); c.fill();
c.fillStyle = '#f2c56b'; [[.14, .78], [.6, .78]].forEach((p) => c.fillRect(x + w * p[0], y - h * p[1], w * .26, h * .26)); c.fillStyle = '#2a1a14'; c.fillRect(x + w * .4, y - h * .4, w * .2, h * .4);
c.strokeStyle = wall; c.lineWidth = 2; [[.14, .78], [.6, .78]].forEach((p) => { c.beginPath(); c.moveTo(x + w * (p[0] + .13), y - h * p[1]); c.lineTo(x + w * (p[0] + .13), y - h * (p[1] - .26)); c.stroke(); });
};
const G = [['#8fae5a', '#33502a'], ['#5f8a4b', '#1f3a26'], ['#b3c46a', '#4d6a2c'], ['#4c7f63', '#17352d']], F = [['#d8512f', '#f08a5c'], ['#e88c7a', '#f8cdb8'], ['#c23a4b', '#ec7f86'], ['#e9a13b', '#f7d58a']];
const paint = (c, W, H, kind) => {
seed = 11 + kind.length * 31; const u = H / 100, n = Math.max(1, W / H);
const bg = c.createLinearGradient(0, 0, 0, H); (kind === 'sea' ? ['#123c40', '#0a1d22'] : kind === 'trip' ? ['#39304a', '#1b2a22'] : ['#24382b', '#0d1812']).forEach((k, i) => bg.addColorStop(i, k)); c.fillStyle = bg; c.fillRect(0, 0, W, H);
for (let i = 0; i < 14 * n; i++) { const x = rnd() * W, y = rnd() * H * .8, r = (3 + rnd() * 9) * u, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rnd() > .5 ? 'rgba(240,215,140,.3)' : 'rgba(170,205,150,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
const across = (k, fn) => { for (let i = 0; i < k; i++) fn((i + .2 + rnd() * .6) / k * W, i); };
if (kind === 'trip') across(Math.ceil(1.7 * n), (x, i) => house(c, x - 20 * u, 88 * u, 40 * u, (34 + rnd() * 10) * u, ['#a8654a', '#c9b48c', '#6f7f6c'][i % 3], ['#5a2c22', '#3b3a44'][i % 2]));
if (kind === 'sea') across(Math.ceil(5 * n), (x, i) => kelp(c, x, 104 * u, (55 + rnd() * 45) * u, (3 + rnd() * 3) * u, ['#7d9a3c', '#a8663a', '#3f8a72', '#8b3f52'][i % 4], ['#33501f', '#4b2418', '#15403c', '#3d1626'][i % 4], rnd() * 6));
else { across(Math.ceil(2 * n), (x, i) => frond(c, x, (kind === 'trip' ? 100 : 80) * u, (kind === 'trip' ? 40 : 75) * u, -1.9 + rnd() * .8, G[i % 4][0], G[i % 4][1])); across(Math.ceil((kind === 'trip' ? 3 : 5) * n), (x, i) => leaf(c, x, 104 * u, (38 + rnd() * 32) * u, (9 + rnd() * 8) * u, -2.2 + rnd() * 1.3, G[(i + 1) % 4][0], G[(i + 1) % 4][1])); across(Math.ceil((kind === 'plant' ? 3.4 : 2.6) * n), (x, i) => { const y = (kind === 'trip' ? 78 + rnd() * 14 : 34 + rnd() * 50) * u, r = (kind === 'trip' ? 7 : 11 + rnd() * 6) * u; c.strokeStyle = '#46663a'; c.lineWidth = u; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 6 * u, y + 20 * u, x - 2 * u, H); c.stroke(); flower(c, x, y, r, F[i % 4][0], F[i % 4][1], rnd() * 6); }); }
if (kind === 'home' || kind === 'sea') across(Math.ceil((kind === 'sea' ? 3 : 2.2) * n), (x, i) => shroom(c, x, 100 * u, (13 + rnd() * 13) * u, ['#e0653f', '#e8d2a6', '#c98a4e'][i % 3], ['#8d2a1e', '#a07a4c', '#6b3a1e'][i % 3], i % 3 === 0));
if (kind === 'home') [.03, .09, .91, .97].forEach((p, i) => kelp(c, p * W, 104 * u, (60 + i * 8) * u, 3.4 * u, ['#a8663a', '#3f8a72'][i % 2], ['#4b2418', '#15403c'][i % 2], i));
};
const setup = () => {
root.querySelectorAll('canvas[data-pane]').forEach((c) => { const w = c.clientWidth, h = c.clientHeight; if (!w) return; const q = Number(c.dataset.scale) || 1.5; c.width = w * q; c.height = h * q; paint(c.getContext('2d'), c.width, c.height, c.dataset.pane); });
const box = root.querySelector('.glass'); if (!box) return; const W = box.clientWidth, H = box.clientHeight; if (!W) return;
const [sharp, mist, moss] = ['sharp', 'mist', 'moss'].map((k) => box.querySelector('[data-layer=' + k + ']')); [sharp, mist, moss].forEach((c) => { c.width = W; c.height = H; });
paint(sharp.getContext('2d'), W, H, document.body.dataset.scene);
let small = mk(W / 6, H / 6); small.getContext('2d').drawImage(sharp, 0, 0, small.width, small.height); [14, 26, 40, 26, 12].forEach((d) => { const q = mk(W / d, H / d), k = q.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(small, 0, 0, q.width, q.height); small = q; });
const fog = mk(W, H), f = fog.getContext('2d'); f.imageSmoothingQuality = 'high'; f.drawImage(small, 0, 0, W, H);
const v = f.createLinearGradient(0, 0, 0, H); v.addColorStop(0, 'rgba(190,200,184,.34)'); v.addColorStop(.5, 'rgba(120,132,118,.24)'); v.addColorStop(1, 'rgba(170,182,164,.3)'); f.fillStyle = v; f.fillRect(0, 0, W, H);
for (let i = 0; i < W * H / 420; i++) { const x = rnd() * W, y = rnd() * H, r = rnd() * rnd() * 2.6 + .3; f.fillStyle = 'rgba(8,14,10,.35)'; f.beginPath(); f.arc(x, y + r * .5, r, 0, TAU); f.fill(); f.fillStyle = 'rgba(245,248,235,.45)'; f.beginPath(); f.arc(x - r * .3, y - r * .3, r * .45, 0, TAU); f.fill(); }
const rub = (c, x, y, r, a) => { const g = c.createRadialGradient(x, y, r * .3, x, y, r); g.addColorStop(0, 'rgba(0,0,0,' + a + ')'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.globalCompositeOperation = 'destination-out'; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalCompositeOperation = 'source-over'; };
for (let t = 0; t <= 1; t += .02) { rub(f, W * (.66 + .27 * t), H * (.86 - .2 * Math.sin(t * 3)), H * .12, .5); rub(f, W * (.07 + .2 * t), H * (.8 - .1 * Math.sin(t * 3)), H * .1, .45); }
const m = mist.getContext('2d'); m.drawImage(fog, 0, 0);
const o = moss.getContext('2d'); for (let i = 0; i < W * 5; i++) { const x = rnd() * W, e = Math.pow(Math.abs(x / W * 2 - 1), 3), d = H * (.025 + e * .2 + .02 * Math.sin(x / 47) + .015 * Math.sin(x / 19)), y = H - rnd() * rnd() * d * 1.5, r = 1 + rnd() * 3; o.fillStyle = ['#2c4522', '#48692f', '#6d8c40', '#93ab58', '#1d3019'][Math.floor(rnd() * 5)]; o.beginPath(); o.arc(x, y, r, 0, TAU); o.fill(); }
this.glass = { W, H, fog, m, rub, drops: Array.from({ length: Math.round(W / 130) }, () => ({ x: rnd() * W, y: rnd() * H * .6, s: .4 + rnd() * 1.1, r: 1.6 + rnd() * 1.8 })), tick: 0, dirty: 0 };
};
setup();
let last = null; const box = root.querySelector('.glass');
this.wipe = (e) => { const g = this.glass; if (!g) return; const b = box.getBoundingClientRect(), k = g.W / b.width, x = (e.clientX - b.left) * k, y = (e.clientY - b.top) * k; const p = last && Date.now() - last.t < 400 ? last : { x, y }, n = Math.ceil(Math.hypot(x - p.x, y - p.y) / 12) + 1; for (let i = 1; i <= n; i++) g.rub(g.m, p.x + (x - p.x) * i / n, p.y + (y - p.y) * i / n, 62, .9); last = { x, y, t: Date.now() }; g.dirty = 1; };
const rm = matchMedia('(prefers-reduced-motion: reduce)'); let seen = true;
const loop = () => { this.raf = 0; const g = this.glass; if (rm.matches || !seen || !g) return; const m = g.m; if (++g.tick % 14 === 0) { m.globalAlpha = .035; m.drawImage(g.fog, 0, 0); m.globalAlpha = 1; }
g.drops.forEach((d) => { if (Math.sin(g.tick / 40 + d.x) > -.2) { d.y += d.s; d.x += Math.sin(d.y / 23) * .25; g.rub(m, d.x, d.y, d.r * 2, .8); m.fillStyle = 'rgba(245,250,235,.5)'; m.fillRect(d.x + d.r * .6, d.y - 1, .8, 1.6); } if (d.y > g.H) { d.y = -5; d.x = Math.random() * g.W; } }); this.raf = requestAnimationFrame(loop); };
const go = () => { if (!this.raf) this.raf = requestAnimationFrame(loop); }; go(); rm.addEventListener('change', go);
const io = box && new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; go(); }); if (io) io.observe(box);
let w0 = root.clientWidth; const ro = new ResizeObserver(() => { if (Math.abs(root.clientWidth - w0) > 4) { w0 = root.clientWidth; setup(); } }); ro.observe(root);
}
};
