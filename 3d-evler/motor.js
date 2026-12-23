// Ev kurma yardımcıları (three.js r128). Birim: metre. +z = ön cephe, +y = yukarı.
const M = {};
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(4711);
function tex(px, metre, paint) {
  const c = document.createElement('canvas'); c.width = c.height = px;
  paint(c.getContext('2d'), px);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / metre, 1 / metre);
  t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
}
const shade = (hex, k) => { const c = new THREE.Color(hex); return `rgb(${[c.r, c.g, c.b].map(v => Math.min(255, Math.round(v * k * 255)))})`; };
const lin = (c) => new THREE.Color(c).convertSRGBToLinear();
const mat = (o) => new THREE.MeshStandardMaterial({ roughness: .92, metalness: 0, side: THREE.DoubleSide, ...o });
const memo = {}, once = (k, f) => memo[k] || (memo[k] = f());
const flat = (c) => once('f' + c, () => mat({ color: lin(c) }));
const plaster = (c, dirt = .5) => once('p' + c + dirt, () => mat({ map: tex(512, 4, (g, n) => {
  g.fillStyle = c; g.fillRect(0, 0, n, n);
  for (let i = 0; i < 5000; i++) { g.fillStyle = shade(c, .88 + rnd() * .2); g.globalAlpha = .35; g.fillRect(rnd() * n, rnd() * n, 3, 3); }
  for (let i = 0; i < 26 * dirt; i++) { const x = rnd() * n, y = rnd() * n, r = 30 + rnd() * 70, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(58,52,38,.09)'); q.addColorStop(1, 'rgba(58,52,38,0)'); g.globalAlpha = 1; g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
}) }));
const tiles = (c, moss = 0) => once('t' + c + moss, () => mat({ map: tex(512, 2.4, (g, n) => {
  const r = 8, k = n / r; g.fillStyle = shade(c, .5); g.fillRect(0, 0, n, n);
  for (let y = 0; y < r; y++) for (let x = 0; x < r; x++) {
    g.fillStyle = shade(c, .86 + rnd() * .24); g.fillRect(x * k + 1, y * k, k - 3, k - 7);
    g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x * k + k * .72, y * k, k * .2, k - 7);
  }
  for (let i = 0; i < moss * 260; i++) { g.globalAlpha = .5; g.fillStyle = rnd() > .5 ? '#7b8a2c' : '#5d6b2a'; g.beginPath(); g.arc(rnd() * n, rnd() * n, 4 + rnd() * 15, 0, 7); g.fill(); }
}) }));
const brick = (c, mortar = '#b9aa98') => once('b' + c, () => mat({ map: tex(512, 1.5, (g, n) => {
  g.fillStyle = mortar; g.fillRect(0, 0, n, n); const h = n / 16, w = n / 6;
  for (let y = 0; y < 16; y++) for (let x = -1; x < 6; x++) { g.fillStyle = shade(c, .72 + rnd() * .5); g.fillRect(x * w + (y % 2) * w / 2 + 2, y * h + 2, w - 4, h - 4); }
}) }));
const stone = (c) => once('s' + c, () => mat({ map: tex(512, 2, (g, n) => {
  g.fillStyle = shade(c, .55); g.fillRect(0, 0, n, n);
  for (let y = 0; y < 8; y++) { let x = -20; while (x < n) { const w = 40 + rnd() * 60; g.fillStyle = shade(c, .75 + rnd() * .4); g.fillRect(x + 2, y * n / 8 + 2, w - 4, n / 8 - 4); x += w; } }
}) }));
const plank = (c) => once('w' + c, () => mat({ map: tex(512, 2, (g, n) => {
  for (let x = 0; x < 14; x++) { g.fillStyle = shade(c, .75 + rnd() * .4); g.fillRect(x * n / 14, 0, n / 14, n); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(x * n / 14, 0, 3, n); }
}) }));
const ground = (kind) => once('g' + kind, () => {
  const [c, m] = { cim: ['#6f8f45', 6], asfalt: ['#6d7075', 6], tas: ['#8b8880', 2], yaprak: ['#8a7a55', 6], kaldirim: ['#a39c90', 2] }[kind];
  return mat({ roughness: 1, map: tex(512, m, (g, n) => {
    g.fillStyle = c; g.fillRect(0, 0, n, n);
    if (m === 2) { for (let y = 0; y < 12; y++) for (let x = -1; x < 12; x++) { g.fillStyle = shade(c, .8 + rnd() * .3); g.fillRect((x + (y % 2) / 2) * n / 12 + 2, y * n / 12 + 2, n / 12 - 4, n / 12 - 4); } }
    else for (let i = 0; i < 9000; i++) { g.fillStyle = shade(c, .8 + rnd() * .4); g.fillRect(rnd() * n, rnd() * n, 3, kind === 'cim' ? 7 : 3); }
  }) });
});
const glass = mat({ color: lin('#4a5f6e'), roughness: .2, metalness: .1 });

function mesh(geo, m, parent) { const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true; parent.add(o); return o; }
function box(p, m, w, h, d, x, y, z) { // x,z merkez; y alt kenar. UV metre cinsinden
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, n = g.attributes.normal;
  for (let i = 0; i < uv.count; i++) { const a = Math.abs(n.getX(i)) > .5 ? d : w, b = Math.abs(n.getY(i)) > .5 ? d : h; uv.setXY(i, uv.getX(i) * a, uv.getY(i) * b); }
  const o = mesh(g, m, p); o.position.set(x, y + h / 2, z); return o;
}
const shapeOf = (pts) => new THREE.Shape(pts.map(a => new THREE.Vector2(a[0], a[1])));
const extr = (pts, t) => new THREE.ExtrudeGeometry(shapeOf(pts), { depth: t, bevelEnabled: false });
function grp(p, x = 0, y = 0, z = 0, ry = 0) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; p.add(g); return g; }
function roofPart(p) { const g = grp(p); g.userData.roof = true; return g; }

// Beşik çatılı kütle. Mahya x ekseninde. df/db: mahyadan ön/arka duvara; hf/hb: saçak; r: mahya.
function house(p, o) {
  const { w, r, x = 0, z = 0, ry = 0, wall, roof, ov = .35, og = .25, t = .3 } = o;
  const df = o.df ?? o.d / 2, db = o.db ?? o.d / 2, hf = o.hf ?? o.h, hb = o.hb ?? o.h, d = df + db;
  const g = grp(p, x, o.y || 0, z, ry), ro = roofPart(g), walls = o.walls || {};
  const F = { f: grp(g, 0, 0, df), b: grp(g, 0, 0, -db, Math.PI), l: grp(g, -w / 2, 0, (df - db) / 2, -Math.PI / 2), r: grp(g, w / 2, 0, (df - db) / 2, Math.PI / 2) };
  const W = w / 2, D = d / 2, s = df - D; // yan yüzde mahya konumu
  const put = (k, pts) => { const m = mesh(extr(pts, t), walls[k] || wall, F[k]); m.position.z = -t; };
  put('f', [[-W, 0], [W, 0], [W, hf], [-W, hf]]);
  put('b', [[-W, 0], [W, 0], [W, hb], [-W, hb]]);
  put('l', [[-D, 0], [D, 0], [D, hf], [-s, r], [-D, hb]]);
  put('r', [[-D, 0], [D, 0], [D, hb], [s, r], [-D, hf]]);
  F.top = { f: () => hf, b: () => hb,
    r: (q) => q < s ? hf + (r - hf) * (q + D) / (s + D) : hb + (r - hb) * (D - q) / (D - s),
    l: (q) => q < -s ? hb + (r - hb) * (q + D) / (D - s) : hf + (r - hf) * (D - q) / (D + s) };
  box(g, flat('#8d7b62'), w - .5, .12, d - .5, 0, .05, (df - db) / 2);
  for (const y of o.floors || []) box(g, flat('#a58f6d'), w - .55, .2, d - .55, 0, y, (df - db) / 2);
  const slope = (dd, hh, ry) => {
    if (dd < .05) return;
    const a = Math.atan2(r - hh, dd), L = Math.hypot(dd, r - hh) + ov, G = grp(ro, 0, 0, 0, ry);
    const m = mesh(extr([[-W - og, 0], [W + og, 0], [W + og, L], [-W - og, L]], .14), roof, G);
    m.position.set(0, hh - ov * Math.sin(a) + .03, dd + ov * Math.cos(a)); m.rotation.x = -(Math.PI / 2 - a);
    if (o.gutter !== 0) { const q = mesh(new THREE.CylinderGeometry(.07, .07, w + 2 * og, 8), flat(o.gutter || '#8d9499'), G); q.rotation.z = Math.PI / 2; q.position.set(0, hh - ov * Math.sin(a), dd + ov * Math.cos(a) + .05); }
  };
  slope(df, hf, 0); slope(db, hb, Math.PI);
  if (df > .05 && db > .05) { const c = mesh(new THREE.CylinderGeometry(.13, .13, w + 2 * og, 8), roof, ro); c.rotation.z = Math.PI / 2; c.position.y = r + .13; }
  const at = (zz) => zz >= 0 ? r - (r - hf) * zz / df : r - (r - hb) * -zz / db; // çatı yüksekliği
  for (const [cx, cz, ch = 1, cc = '#a4583f'] of o.chim || []) { box(ro, brick(cc), .55, ch + 1, .55, cx, at(cz) - 1 + .4, cz); box(ro, flat('#555'), .65, .08, .65, cx, at(cz) + ch + .4, cz); }
  for (const [sx, sz, sw = .6, sh = .9] of o.sky || []) { const a = Math.atan2(r - hf, df), G = grp(ro, sx, at(sz) + .17, sz); const k = box(G, flat('#3a3f45'), sw, .08, sh, 0, 0, 0); G.rotation.x = a; box(G, glass, sw - .12, .04, sh - .12, 0, .06, 0); }
  return { g, F, ro, w, d, r, hf, at, df, db };
}
// Yüz üzerindeki öğeler: x = yüz merkezinden, dışarıdan bakınca sağa
function win(f, x, y, w, h, o = {}) {
  const fr = flat(o.fr || '#f3f2ec'), g = grp(f, x, y, 0);
  if (o.trim) { const k = o.tw || .14, tm = flat(o.trim); box(g, tm, w + 2 * k, k, .1, 0, h, .02); box(g, tm, w + 2 * k, k, .16, 0, -k, .03); box(g, tm, k, h, .1, -w / 2 - k / 2, 0, .02); box(g, tm, k, h, .1, w / 2 + k / 2, 0, .02); }
  if (o.closed) box(g, plank(o.closed), w, h, .1, 0, 0, .02);
  else {
    box(g, o.open ? flat('#15120e') : glass, w, h, .06, 0, 0, .01);
    const e = .07; box(g, fr, w, e, .12, 0, 0, .02); box(g, fr, w, e, .12, 0, h - e, .02); box(g, fr, e, h, .12, -w / 2 + e / 2, 0, .02); box(g, fr, e, h, .12, w / 2 - e / 2, 0, .02);
    if (!o.open) for (let i = 1; i < (o.n || 1); i++) box(g, fr, e, h, .11, -w / 2 + i * w / o.n, 0, .02);
    if (o.bars) box(g, fr, w, .05, .11, 0, h * .62, .02);
    if (o.half) box(g, flat('#d8d8d4'), w - .1, h * o.half, .14, 0, h * (1 - o.half) - .04, .02);
  }
  if (o.sh) for (const s of [-1, 1]) { const c = Array.isArray(o.sh) ? o.sh[(s + 1) / 2] : o.sh; if (c) box(g, plank(c), w * .5, h + .1, .06, s * (w * .75 + (o.trim ? .16 : .03)), -.05, .05); }
}
function door(f, x, w, h, c, o = {}) {
  const g = grp(f, x, o.y || 0, 0);
  if (o.trim) { box(g, flat(o.trim), w + .24, h + .12, .08, 0, 0, .01); }
  box(g, o.plank ? plank(c) : flat(c), w, h, .14, 0, 0, .02);
  if (o.glass) box(g, glass, w * .6, h * o.glass, .16, 0, h * (.93 - o.glass), .02);
  for (let i = 0; i < (o.steps || 0); i++) box(g, o.stepMat || flat('#a9a59b'), w + .5 + (o.steps - i) * .3, .17, .35 * (o.steps - i), 0, -(o.y || 0) + i * .17, .35 * (o.steps - i) / 2);
}
function band(f, W, y, h, m, t = .05, x = 0) { return box(f, m, W, h, t, x, y, 0); }
// Ahşap karkas: dikmeler, kuşaklar, payandalar; çatı çizgisine göre kesilir
function timber(H, k, o) {
  const f = H.F[k], top = H.F.top[k], W = (k === 'f' || k === 'b') ? H.w : H.d, c = flat(o.c || '#4a3b2c'), y0 = o.y0 || 0, x0 = o.x0 ?? -W / 2, x1 = o.x1 ?? W / 2, b = .16;
  const n = o.cols; for (let i = 0; i <= n; i++) { const x = Math.min(x1 - b / 2, Math.max(x0 + b / 2, x0 + (x1 - x0) * i / n)), t = Math.min(top(x), o.y1 ?? 99) - .05; if (t > y0 + .2) box(f, c, b, t - y0, .07, x, y0, .02); }
  for (const y of o.rows) { let a = x0, z = x1; while (a < x1 && top(a) < y + b) a += .05; while (z > x0 && top(z) < y + b) z -= .05; if (z - a > .4) box(f, c, z - a, b, .08, (a + z) / 2, y, .02); }
  for (const [xa, ya, xb, yb] of o.br || []) { const L = Math.hypot(xb - xa, yb - ya), m = box(f, c, b, L, .09, 0, 0, .02); m.position.set((xa + xb) / 2, (ya + yb) / 2, .03); m.rotation.z = -Math.atan2(xb - xa, yb - ya); }
}
// Küçük beşik çatılı çatı penceresi; öne bakar
function dormer(H, x, zf, w, hEave, hTop, o = {}) {
  const y = H.at(zf) - .3, L = o.L || 2.6;
  const D = house(H.ro, { w: L, d: w, h: hEave + .3, r: hTop + .3, x, y, z: zf - L / 2, ry: -Math.PI / 2, wall: o.wall || flat('#5b636b'), roof: o.roof, ov: .15, og: .15, t: .1, gutter: 0 });
  if (o.timber) timber(D, 'r', { cols: 4, rows: [.35, hEave + .2], c: o.timber });
  win(D.F.r, 0, .45, o.ww || w * .55, o.wh || hEave * .75, { n: 2, fr: o.fr, bars: o.bars }); return D;
}
function poly(p, pts, m) { // düz çokgen (yelpaze), UV: kenar yönü + eğim
  const v = pts.map(a => new THREE.Vector3(...a)), u = v[1].clone().sub(v[0]).normalize(), n = u.clone().cross(v[2].clone().sub(v[0])).normalize(), q = n.clone().cross(u), P = [], U = [];
  for (let i = 1; i < v.length - 1; i++) for (const k of [v[0], v[i], v[i + 1]]) { P.push(k.x, k.y, k.z); const d = k.clone().sub(v[0]); U.push(d.dot(u), d.dot(q)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); return mesh(g, m, p);
}
function tree(p, x, z, h = 6, c = '#5f7f3a') {
  const g = grp(p, x, 0, z); g.userData.tree = h; const t = mesh(new THREE.CylinderGeometry(.12, .2, h * .55, 7), flat('#6b5a45'), g); t.position.y = h * .27;
  for (let i = 0; i < 5; i++) { const s = mesh(new THREE.IcosahedronGeometry(h * (.17 + rnd() * .09), 1), once('tr' + c, () => mat({ color: lin(c), flatShading: true })), g); s.position.set((rnd() - .5) * h * .4, h * (.55 + rnd() * .32), (rnd() - .5) * h * .4); }
}
function bush(p, x, z, s = 1, c = '#6d8440') { const b = mesh(new THREE.IcosahedronGeometry(s, 1), once('tr' + c, () => mat({ color: lin(c), flatShading: true })), p); b.position.set(x, s * .55, z); }
function strip(p, kind, w, d, x, z, y = .02) { const m = box(p, ground(kind), w, .04, d, x, y - .02, z); m.castShadow = false; return m; }
function person(p, x, z) { // 1,75 m ölçek figürü
  const g = grp(p, x, 0, z), c = flat('#e0115f'), b = mesh(new THREE.CylinderGeometry(.2, .14, 1.42, 12), c, g); b.position.y = .71; const k = mesh(new THREE.SphereGeometry(.16, 14, 12), c, g); k.position.y = 1.59;
}
// Parsel: harita pikselleri + ilandaki m² => ölçek. origin = ev merkezinin pikseli. Kuzey = -z
function plot(px, area, origin) {
  let A = 0; px.forEach((a, i) => { const b = px[(i + 1) % px.length]; A += a[0] * b[1] - b[0] * a[1]; });
  const s = Math.sqrt(area / Math.abs(A / 2)), P = (x, y) => [(x - origin[0]) * s, (y - origin[1]) * s];
  return { s, P, pts: px.map(a => P(...a)) };
}
