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
const MASS = []; // kurulan kütleler; duvarları en son, pencere/kapı boşluklarıyla örülür
function house(p, o) {
  const { w, r, x = 0, z = 0, ry = 0, wall, roof, ov = .35, og = .25, t = .3 } = o;
  const df = o.df ?? o.d / 2, db = o.db ?? o.d / 2, hf = o.hf ?? o.h, hb = o.hb ?? o.h, d = df + db;
  const g = grp(p, x, o.y || 0, z, ry), ro = roofPart(g), walls = o.walls || {};
  const F = { f: grp(g, 0, 0, df), b: grp(g, 0, 0, -db, Math.PI), l: grp(g, -w / 2, 0, (df - db) / 2, -Math.PI / 2), r: grp(g, w / 2, 0, (df - db) / 2, Math.PI / 2) };
  const W = w / 2, D = d / 2, s = df - D; // yan yüzde mahya konumu
  const H = { g, F, ro, w, d, r, hf, hb, df, db, t, alt: o.y || 0, ic: !!p.userData.roof, pts: {}, delik: { f: [], b: [], l: [], r: [] }, duvar: k => walls[k] || wall };
  const put = (k, pts) => { H.pts[k] = pts; F[k].userData.H = [H, k]; }; MASS.push(H);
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
  H.at = at; return H;
}
// Yüz üzerindeki öğeler: x = yüz merkezinden, dışarıdan bakınca sağa
const delik = (f, x, y, w, h) => { const u = f.userData.H; if (u) u[0].delik[u[1]].push([x, y, w, h]); };
function win(f, x, y, w, h, o = {}) {
  delik(f, x, y, w, h);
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
  delik(f, x, o.y || 0, w, h); const g = grp(f, x, o.y || 0, 0);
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

// ---- İç mekân: duvar boşlukları, kat kesitleri, odalar ----
const KESIT = 1.5; // kat kesiti döşemeden bu kadar yukarıda
const kesikMat = new THREE.MeshStandardMaterial({ color: lin('#2b3238'), roughness: 1 });
function orme(H) { // cephe duvarlarını gerçek kapı ve pencere boşluklarıyla kur
  for (const k of 'fblr') {
    const top = H.F.top[k], W = (k < 'g' ? H.w : H.d) / 2, ok = [];
    for (let [x, y, w, h] of H.delik[k]) {
      const y0 = Math.max(y, .02), y1 = y + h, a = x - w / 2, b = x + w / 2;
      if (a < -W + .02 || b > W - .02 || y1 > Math.min(top(a), top(b)) - .03 || ok.some(q => a < q[1] + .02 && b > q[0] - .02 && y0 < q[3] + .02 && y1 > q[2] - .02)) continue;
      ok.push([a, b, y0, y1]);
    }
    H.delik[k] = ok; const s = shapeOf(H.pts[k]);
    for (const [a, b, c, d] of ok) s.holes.push(new THREE.Path([[a, c], [a, d], [b, d], [b, c]].map(v => new THREE.Vector2(...v))));
    mesh(new THREE.ExtrudeGeometry(s, { depth: H.t, bevelEnabled: false }), H.duvar(k), H.F[k]).position.z = -H.t;
  }
}
// e çerçevesindeki (x,z) noktasına değen dış duvar yüzleri
function yuzler(e, x, z, tol = .45) {
  const v = new THREE.Vector3(), out = [];
  for (const H of MASS) if (!H.ic) for (const k of 'fblr') { e.localToWorld(v.set(x, 0, z)); H.F[k].worldToLocal(v); if (Math.abs(v.z + H.t / 2) < tol && Math.abs(v.x) < (k < 'g' ? H.w : H.d) / 2) out.push([H, k, v.x]); }
  return out;
}
function kesitKapak(H, cut) { // kesilen dış duvarların koyu üst yüzü
  const y = cut - H.alt, out = [];
  if (!H.ic) for (const k of 'fblr') {
    const W = (k < 'g' ? H.w : H.d) / 2, top = H.F.top[k]; let a = -W, b = W;
    while (a < b && top(a) < y) a += .04; while (b > a && top(b) < y) b -= .04; if (b - a < .1) continue;
    const g = grp(H.F[k]); let x = a; out.push(g);
    for (const q of H.delik[k].filter(q => q[2] < y && q[3] > y && q[1] > a && q[0] < b).sort((m, n) => m[0] - n[0]).concat([[b, b]])) { const l = Math.min(b, q[0]) - x; if (l > .01) box(g, kesikMat, l, .03, H.t, x + l / 2, y - .03, -H.t / 2); x = Math.max(x, q[1]); }
  }
  return out;
}
const TIP = { oturma: '#c89a66', yatak: '#b88a5c', oda: '#c4a47c', mutfak: '#ddd3b8', banyo: '#9fc8d4', wc: '#9fc8d4', hol: '#d9cdb8', kiler: '#b5ada0', depo: '#9c9384', ham: '#a78c66' };
function esya(p, tip, x0, x1, z0, z1, kose, y) { // simgesel eşya, odanın verilen köşesine
  const sx = kose[0] === '+' ? 1 : -1, sz = kose[1] === '+' ? 1 : -1, cx = sx > 0 ? x1 - .33 : x0 + .33, cz = sz > 0 ? z1 - .33 : z0 + .33, bey = flat('#f4f4f1'), uz = x1 - x0 >= z1 - z0;
  // u: köşeden uzun kenar boyunca, v: içeri doğru
  const b = (m, u, v, w, d, h, yy = 0) => uz ? box(p, m, w, h, d, cx - sx * (u + w / 2), y + yy, cz - sz * (v + d / 2)) : box(p, m, d, h, w, cx - sx * (v + d / 2), y + yy, cz - sz * (u + w / 2));
  if (tip === 'yatak') { b(plank('#8a6240'), .1, .05, 1.6, 2, .32); b(bey, .15, .1, 1.5, 1.9, .16, .32); b(flat('#5f83a8'), .15, .7, 1.5, 1.32, .05, .48); }
  if (tip === 'oturma') { b(flat('#7b5a4a'), .1, .05, 2.1, .85, .42); b(flat('#6a4c3e'), .1, .05, 2.1, .22, .8); b(plank('#8a6240'), .55, 1.35, 1.1, .6, .42); }
  if (tip === 'mutfak') { b(flat('#e9e4d6'), .05, .02, 1.7, .6, .86); b(flat('#7a5b41'), .05, .02, 1.7, .62, .05, .86); b(flat('#3c4146'), 1.77, .02, .6, .6, .9); b(flat('#c9d2d6'), .5, .12, .55, .38, .03, .91); }
  if (tip === 'banyo') { b(bey, .05, .03, 1.6, .7, .55); b(flat('#c4e2ea'), .13, .1, 1.44, .56, .02, .55); }
  if (tip === 'banyo' || tip === 'wc') { const o = tip === 'banyo' ? 1.75 : .05; b(bey, o, .03, .4, .6, .42); b(bey, o, .03, .4, .18, .85); if (uz || z1 - z0 > 1.9) b(bey, o + .5, .03, .5, .42, .85); }
}
function merdiven(p, [x0, x1, z0, z1, yon], y, cut) {
  const ax = yon[1], s = yon[0] === '+' ? 1 : -1, L = ax === 'x' ? x1 - x0 : z1 - z0, n = Math.round(L / .26), m = plank('#96704c');
  for (let i = 0; i < n; i++) { const h = Math.min(.19 * (i + 1), cut - y - .02), u = (s > 0 ? i + .5 : n - i - .5) * L / n; ax === 'x' ? box(p, m, L / n - .015, h, z1 - z0, x0 + u, y, (z0 + z1) / 2) : box(p, m, x1 - x0, h, L / n - .015, (x0 + x1) / 2, y, z0 + u); }
}
function merdivenBoslugu(p, [x0, x1, z0, z1, yon], y) {
  box(p, flat('#4c4238'), x1 - x0, .02, z1 - z0, (x0 + x1) / 2, y + .03, (z0 + z1) / 2);
  const ax = yon[1], L = ax === 'x' ? x1 - x0 : z1 - z0, n = Math.round(L / .26); for (let i = 1; i < n; i++) ax === 'x' ? box(p, flat('#96704c'), .05, .02, z1 - z0, x0 + i * L / n, y + .04, (z0 + z1) / 2) : box(p, flat('#96704c'), x1 - x0, .02, .05, (x0 + x1) / 2, y + .04, z0 + i * L / n);
}
function icDuvar(p, a, b, y, cut, at) { // a→b iç duvar; eğimli çatıda tavana göre alçalır
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .05) return;
  const n = Math.max(1, Math.ceil(L / .3)), h = i => Math.max(.02, Math.min(cut, at ? at(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n) - .12 : 99) - y);
  const g = grp(p, a[0], y, a[1], -Math.atan2(b[1] - a[1], b[0] - a[0])), pts = [[0, 0], [L, 0]]; for (let i = n; i >= 0; i--) pts.push([L * i / n, h(i)]);
  mesh(extr(pts, .14), plaster('#f1ece1', .15), g).position.z = -.07;
  let i0 = 0, i1 = n; while (i0 < n && h(i0) < cut - y - .01) i0++; while (i1 > i0 && h(i1) < cut - y - .01) i1--; if (i1 > i0) box(g, kesikMat, (i1 - i0) * L / n, .02, .14, (i0 + i1) / 2 * L / n, cut - y, 0);
}
// Kat: K = {ad, key, y, at, odalar:[[ad, tip, x0, x1, z0, z1, köşe]], kapi:[[x, z, en]], mer, bos, seg}
function odaKur(e, K) {
  const g = grp(e), et = grp(g), y = K.y, cut = y + KESIT, dis = (x, z) => yuzler(e, x, z).length > 0, list = []; et.visible = false;
  const duv = (a, b, ...k) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = (p, q) => dis(...p) ? [p[0] + (q[0] - p[0]) * .2 / L, p[1] + (q[1] - p[1]) * .2 / L] : p; if (L > .45) icDuvar(g, n(a, b), n(b, a), ...k); }; // dış duvarın içinde bitir
  const X = [...new Set(K.odalar.flatMap(o => [o[2], o[3]]))].sort((a, b) => a - b), Z = [...new Set(K.odalar.flatMap(o => [o[4], o[5]]))].sort((a, b) => a - b), par = { x: {}, z: {} };
  for (const [ad, tip, x0, x1, z0, z1, kose] of K.odalar) {
    const zm = tip === 'banyo' || tip === 'wc' || tip === 'mutfak' ? flat(TIP[tip]) : plank(TIP[tip]), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, i = (x, z) => dis(x, z) ? .3 : .07;
    box(g, zm, x1 - x0, .03, z1 - z0, mx, y, mz).castShadow = false; const a0 = x0 + i(x0, mz), a1 = x1 - i(x1, mz), b0 = z0 + i(mx, z0), b1 = z1 - i(mx, z1), m2 = Math.max(1, Math.round((a1 - a0) * (b1 - b0)));
    if (kose) esya(g, tip, a0 - .25, a1 + .25, b0 - .25, b1 + .25, kose, y + .03); list.push([ad, m2]);
    et.add(Object.assign(odaEtiket(ad, (K.kesin ? '' : '~') + m2 + ' m²', Math.min(2.7, (x1 - x0) * .95)), {})); et.children[et.children.length - 1].position.set(mx, y + .9, mz);
    if (K.seg) continue;
    for (const x of [x0, x1]) Z.forEach((z, j) => { if (z >= z0 && Z[j + 1] <= z1) (par.z[x] = par.z[x] || new Set()).add(j); });
    for (const z of [z0, z1]) X.forEach((x, j) => { if (x >= x0 && X[j + 1] <= x1) (par.x[z] = par.x[z] || new Set()).add(j); });
  }
  const kapi = K.kapi || [], ciz = (sabit, a, b, dik) => { // dik: x sabit
    const P = u => dik ? [sabit, u] : [u, sabit], ks = kapi.map(([x, z, w = .85]) => dik ? [x, z, w] : [z, x, w]).filter(k => Math.abs(k[0] - sabit) < .12 && k[1] > a && k[1] < b).sort((m, n) => m[1] - n[1]); let u = a;
    for (const [, c, w] of ks) { duv(P(u), P(c - w / 2), y, cut, K.at); u = c + w / 2; if (w < 1) { const q = P(c - w / 2 + .03), l = box(g, flat('#a9805a'), dik ? w - .05 : .04, KESIT - .06, dik ? .04 : w - .05, q[0] + (dik ? w / 2 : 0), y + .03, q[1] + (dik ? 0 : w / 2)); if (K.at && K.at(q[0], q[1]) < cut + .2) l.visible = false; } }
    duv(P(u), P(b), y, cut, K.at);
  };
  for (const [ps, V, dik] of [[par.z, Z, true], [par.x, X, false]]) for (const c in ps) {
    const s = +c, js = [...ps[c]].sort((a, b) => a - b).filter(j => { const m = (V[j] + V[j + 1]) / 2; return !(dik ? dis(s, m) : dis(m, s)); });
    for (let i = 0; i < js.length; i++) { let k = i; while (js[k + 1] === js[k] + 1) k++; ciz(s, V[js[i]], V[js[k] + 1], dik); i = k; }
  }
  for (const q of K.seg || []) duv([q[0], q[1]], [q[2], q[3]], y, cut, K.at);
  for (const m of K.mer || []) merdiven(g, m, y, cut); for (const m of K.bos || []) merdivenBoslugu(g, m, y);
  const u = (i, f) => f(...K.odalar.map(o => o[i])), a0 = u(2, Math.min), a1 = u(3, Math.max), b0 = u(4, Math.min), b1 = u(5, Math.max);
  return { en: a1 - a0, boy: b1 - b0, orta: e.localToWorld(new THREE.Vector3((a0 + a1) / 2, 0, (b0 + b1) / 2)), ad: K.ad, key: K.key, y, cut, g, et, list, kapak: MASS.flatMap(H => kesitKapak(H, cut)) };
}
// Kapı listesindeki dış duvar geçişleri; orme()'den önce çağrılır
function gecitler(e, K) { for (const [x, z, w = .85] of K.kapi || []) for (const [H, k, u] of yuzler(e, x, z, .5)) H.delik[k].unshift([u, K.y - H.alt, w, 2.02]); }
function odaEtiket(ad, alt, en) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), f = '700 50px "Barlow Semi Condensed","Arial Narrow",Arial'; g.font = f;
  const soz = ad.split(' '), sat = ['']; for (const s of soz) { const k = sat.length - 1; if (sat[k] && g.measureText(sat[k] + ' ' + s).width > 330) sat.push(s); else sat[k] += (sat[k] ? ' ' : '') + s; }
  const w = Math.max(150, ...sat.map(s => g.measureText(s).width)) + 36, h = sat.length * 52 + 62; c.width = w; c.height = h; g.fillStyle = 'rgba(255,255,255,.93)'; g.fillRect(0, 0, w, h); g.fillStyle = '#14181c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = f; sat.forEach((s, i) => g.fillText(s, w / 2, 34 + i * 52)); g.font = '500 40px Barlow,Arial'; g.fillStyle = '#0b4aa2'; g.fillText(alt, w / 2, h - 28);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.minFilter = THREE.LinearFilter; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, fog: false })); const k = Math.min(en, w / 140) / w; s.scale.set(w * k, h * k, 1); s.renderOrder = 8; return s;
}
