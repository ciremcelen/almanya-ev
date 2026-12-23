// Her ev: ilan verisi + fotoğraf/harita oranlarından kurulan model. S.ev = satılan, S.cev = çevre
const YEL = '#e8cf83', WOOD = '#6e5238', PI = Math.PI;
const EVLER = [
{ id: 'kasendorf', ad: 'Kasendorf', eyalet: 'Bayern', km: 43, dk: 31, kus: 35, fiyat: 39900, oda: 5, ev: 136, arsa: 855, adres: 'Am Turmberg 15, 95359 Kasendorf', url: 'kasendorf-%E2%80%93-am-turmberg-15',
  olcu: [11, 7.5, 9.4], guven: 'Yüksek', kaynak: 'Cephe fotoğrafı ve ölçek çubuklu parsel haritası', gorunmeyen: 'Arka (orman tarafı) ve kuzeydoğu yan cephe', aci: [36, 9],
  durum: 'Yaklaşık 1900 yapımı, garajlı, bodrumsuz. Tadilat gerekiyor.', dikkat: 'Yol, parselin içinden geçiyor. İlanda da komşunun geçiş hakkı olduğu yazıyor.',
  kur(S) {
    const pl = plot([[414,253],[500,328],[590,495],[662,510],[723,662],[736,758],[730,859],[544,933],[224,323],[312,301],[376,284],[393,273]], 855, [450,446]); S.plot(pl.pts);
    S.ry = Math.atan2(-.606, -.795); const e = S.evin(), w = plaster(YEL, 1.4);
    const H = house(e, { w: 11, d: 7.5, h: 5.5, r: 9.4, wall: w, roof: tiles('#6b5145', .1), floors: [2.75, 5.3], chim: [[1, -.5, .7]] });
    for (const k of 'fblr') band(H.F[k], k < 'g' ? 11 : 7.5, 0, .5, stone('#8d8778'), .1);
    band(H.F.f, 11, 2.85, .12, flat('#d9bf78'), .08); band(H.F.r, 7.5, 2.85, .12, flat('#d9bf78'), .08);
    const T = { trim: '#cfc3b2', fr: '#7a4a2a', n: 1 };
    for (const x of [-4.2, -2.3, -.3, 2, 4.2]) win(H.F.f, x, 3.65, .95, 1.15, { ...T, tw: .1, sh: '#6b6142' });
    for (const x of [-4.4, -2.7, 2, 4.2]) win(H.F.f, x, 1.05, .85, 1.25, T);
    door(H.F.f, -.4, 1, 2.1, '#8a4b22', { y: .55, trim: '#cfc3b2', steps: 3, stepMat: brick('#a5532f'), glass: .25 });
    box(H.F.f, flat('#4a4238'), 3.4, .06, .8, -.6, 2.95, .4);
    win(H.F.r, -2.3, 1, .85, 1.25, T); win(H.F.r, .3, 1, .85, 1.25, { trim: '#cfc3b2', closed: '#e8e6df' }); win(H.F.r, 2.6, 1, .8, 1.2, T);
    win(H.F.r, -.9, 3.6, .85, 1.2, T); win(H.F.r, 1.7, 3.6, .85, 1.2, T); win(H.F.r, 0, 6.2, .7, .95, { closed: '#8a7b6d', trim: '#b9a88a' }); win(H.F.r, 0, 8, .4, .6, { closed: '#8a7b6d' });
    const G = house(e, { w: 4.6, d: 4, h: 2.1, r: 2.9, x: 9.6, z: -5.2, wall: plank('#8a7a66'), roof: tiles('#b5673a', .15), gutter: 0 }); door(G.F.f, 0, 3, 1.9, '#7d6d58', { plank: 1 });
    strip(S.cevEv, 'asfalt', 34, 5.5, -1, 7.2); strip(S.cevEv, 'asfalt', 6, 10, 8.9, 2); for (const [x, z] of [[-9, -5], [-7, -10], [3, -9], [8, -13], [-2, -15], [12, -9], [3, -21], [9, -24], [-5, -20]]) tree(S.cevEv, x, z, 7 + rnd() * 3, '#4d7034'); for (const x of [3, 5, 6.4]) bush(S.cevEv, x, 4.3, .4);
  } },
{ id: 'ruhla', ad: 'Ruhla', eyalet: 'Thüringen', km: 166, dk: 116, kus: 117, fiyat: 49900, oda: 8, ev: 223, arsa: 943, adres: 'Untere Lindenstraße 21, 99842 Ruhla', url: 'ruhla-%E2%80%93-untere-lindenstra%C3%9Fe-21',
  olcu: [9.2, 9.5, 9.6], guven: 'Orta', kaynak: 'Cephe fotoğrafı ve 223 m² ev alanı', gorunmeyen: 'Arka cephe, avlu, sundurmalar ve bahçe', aci: [-22, 8],
  durum: 'Sıra ev. Kombi, su ve elektrik çalışıyor. Rutubet ve küf izleri var.', dikkat: 'İlanda parsel haritası yok. 943 m² arsanın şekli bilinmediği için sınır çizilmedi.',
  kur(S) {
    const e = S.evin(), w = plaster('#ecd691', .5), rf = tiles('#a8452f');
    const H = house(e, { w: 9.2, d: 9.5, h: 5.9, r: 9.6, wall: w, roof: rf, og: 0, floors: [2.9, 5.7], gutter: '#5b636b', chim: [[-.8, -.6, .7, '#d9c27a']] });
    band(H.F.f, 9.2, 0, .55, flat('#cfc8ba'), .08); band(H.F.f, 7.1, .55, .6, stone('#a9a3a6'), .1, -1.05); band(H.F.f, 9.2, 3.05, .16, flat('#8d8a7a'), .14); band(H.F.f, 9.2, 5.62, .28, flat('#5b636b'), .3);
    win(H.F.f, -2.3, 1.45, 1.75, 1.25, { n: 2, bars: 1, trim: '#f3f2ec', tw: .08 }); win(H.F.f, -.35, 1.45, 1.75, 1.25, { n: 2, bars: 1, trim: '#f3f2ec', tw: .08 });
    door(H.F.f, 3.3, 1, 2.1, '#4a2f22', { trim: '#8f9090', glass: .5, steps: 1 });
    win(H.F.f, -1.3, 3.85, 1.6, 1.25, { n: 2 }); win(H.F.f, 2.5, 3.85, 1.45, 1.2, { n: 2 });
    for (const x of [-2.3, 1.9]) dormer(H, x, 3.4, 1.35, 1.15, 1.75, { roof: flat('#4d555d'), n: 2, bars: 1 });
    box(H.ro, flat('#5b636b'), 9, .05, .05, 0, 6.45, 4.7);
    const N = house(S.cevEv, { w: 8, d: 9, h: 5.4, r: 8.7, x: -8.6, z: -.2, wall: brick('#c8623a'), roof: tiles('#8f4a35'), og: 0 }); win(N.F.f, 1.6, 3.5, 1.15, 1.15, { fr: '#3b2a20' }); door(N.F.f, 1.3, 1.3, 2.3, '#3b2a20', { glass: .4, steps: 2 });
    const B = house(S.cevEv, { w: 13, df: 5.5, db: 5.5, h: 7.2, r: 11.8, x: 10, z: 7.5, ry: -PI / 2, wall: plaster('#ecdcb8', .1), roof: tiles('#c9572f') }); for (const x of [-4, 0, 4]) { win(B.F.f, x, 1.4, 2.4, 1.6, { n: 3, bars: 1 }); win(B.F.f, x, 4.6, 1.5, 1.6, { n: 2, bars: 1 }); dormer(B, x, 4.4, 2, 1.7, 2.4, { roof: flat('#4d555d'), bars: 1 }); }
    strip(S.cevEv, 'tas', 18, 16, -4.5, 12.6);
  } },
{ id: 'langenweissbach', ad: 'Langenweißbach', eyalet: 'Sachsen', km: 183, dk: 115, kus: 149, fiyat: 29900, oda: 7, ev: 150, arsa: 2164, adres: 'Werkstraße 3b, 08134 Langenweißbach', url: 'langenwei%C3%9Fbach-%E2%80%93-werkstra%C3%9Fe-3b',
  olcu: [24.9, 7.5, 5.2], guven: 'Orta', kaynak: 'Cephe fotoğrafı, 150 m² ev alanı ve parsel haritası', gorunmeyen: 'Arka cephe ve ayrı garaj', aci: [6, 9],
  durum: 'Ormanın içinde tek katlı yapı. Kapsamlı tadilat gerekiyor, çatı yosunlu, bir pencere kırık.', dikkat: 'Haritada parselin çevresi tamamen orman, yola cephesi görünmüyor. Yasal yol erişimini sor. Binanın parseldeki yeri de tahmini.',
  kur(S) {
    const pl = plot([[647,210],[719,201],[711,250],[683,302]], 2164, [688,238]); S.plot(pl.pts); S.dim = [.65, 0, 0]; const e = S.evin(), w = plaster('#eceae2', 1.6), moss = tiles('#6d5a44', 1);
    const A = house(e, { w: 7, d: 7.4, h: 2.5, r: 5.2, x: -8.1, z: -.1, ry: -PI / 2, wall: w, roof: tiles('#55483d', .3), og: .6, ov: .7 });
    const f = A.F.r; mesh(extr([[-3.7, 2.45], [3.7, 2.45], [0, 5.12]], .08), plank('#6d5647'), f);
    win(f, -2.7, .6, 1.4, 1.6, {}); win(f, -1.2, .6, 1.1, 1.6, { open: 1, fr: '#7d6248' }); win(f, 0, .6, .7, 1.6, {}); win(f, .3, 3.5, .7, .6, {});
    for (const x of [-3.6, -1.9, -.5]) box(f, flat('#7d6248'), .16, 2.4, .12, x, 0, .05);
    const E = house(e, { w: 1.6, d: 3.1, h: 2.3, r: 3.1, x: -6.2, z: 4.1, ry: -PI / 2, wall: w, roof: tiles('#8a6a50', .4), gutter: 0, ov: .15 }); door(E.F.r, -.35, 1, 2, '#d9d6cc', { glass: .45 }); door(E.F.r, .85, .8, 2, '#3a2a20', {});
    const L = house(e, { w: 5.4, df: 4.5, db: .02, hf: 2.35, hb: 3, r: 3, x: -1.8, z: -2.2, wall: w, roof: moss }); win(L.F.f, -1.4, 1.1, .9, .9, { n: 2 }); win(L.F.f, .1, 1.1, .6, .9, {});
    const R = house(e, { w: 12.4, d: 7.5, h: 2.5, r: 4.9, x: 6.9, z: 0, wall: w, roof: moss, og: .5, ov: .5, gutter: '#e5e3dc', chim: [[-1.6, -.4, .5]], walls: {} });
    mesh(extr([[-3.7, 2.5], [3.7, 2.5], [0, 4.85]], .06), plank('#6d5647'), R.F.l);
    win(R.F.f, -3.3, .95, 1.7, 1.25, { n: 3 }); win(R.F.f, .6, .95, 1.1, 1.15, { n: 2 }); win(R.F.f, 2.3, .95, 1.7, 1.15, { n: 2 });
    door(R.F.f, -5.4, .9, 2, '#5d3a26', { glass: .4 }); box(e, w, .2, 2.4, 1.5, .8, 0, 4.4); const pr = roofPart(e); const q = box(pr, moss, 3.6, .12, 2, 2.4, 2.45, 4.6); q.rotation.x = .1; const pa = box(e, plank('#7d5a3c'), 1, 1.5, .12, 3.6, .05, 4.6); pa.rotation.z = -.35;
    S.zemin = 'yaprak'; for (let i = 0; i < 30; i++) { const a = Math.PI * (.93 + rnd() * 1.14), r = 20 + rnd() * 16; tree(S.cev, Math.cos(a) * r, Math.sin(a) * r * .75, 8 + rnd() * 5, i % 3 ? '#8a8150' : '#4f6b3c'); }
  } },
{ id: 'ebeleben', ad: 'Ebeleben', eyalet: 'Thüringen', km: 191, dk: 152, kus: 155, fiyat: 14900, oda: 5, ev: 120, arsa: 199, adres: 'Lindenstraße 5, 99713 Ebeleben', url: 'alter-hof-mit-nebengeb%C3%A4uden',
  olcu: [11, 5.3, 6.3], guven: 'Yüksek', kaynak: 'Cephe fotoğrafı ve üstten parsel fotoğrafı', gorunmeyen: 'Kuzey ve doğu cepheleri', aci: [-32, 14],
  durum: 'Avlulu eski çiftlik. İçi tamamen sökülmüş, tuvalet yok, foseptikli. Su ve elektrik bağlı.', dikkat: 'Binalar arsanın çoğunu kaplıyor. Avlu dışında boş alan yok.', olcuNot: 'Ölçüler caddeye bakan taş kanat içindir.',
  kur(S) {
    const pl = plot([[485,261],[628,261],[632,411],[577,387],[489,305]], 199, [565,330]); S.plot(pl.pts); const P = pl.P, k = pl.s, e = S.evin(), T = tiles('#a8553a', .08), br = brick('#c49a62');
    let [x, z] = P(538, 287); const N = house(e, { w: 95 * k, d: 45 * k, h: 3.5, r: 6.3, x, z, wall: br, roof: T, floors: [2.6], sky: [[.8, 1.6]], walls: { f: brick('#b98a5c'), l: stone('#c2a468') }, og: .1 });
    timber(N, 'f', { cols: 9, rows: [1.1, 2.2, 3.3], br: [[-3.5, .2, -2.8, 3.3], [1.5, 3.3, 2.3, .2]] }); win(N.F.f, 1.2, 1.7, .7, .9, { fr: '#e5dcc8' }); door(N.F.f, 3.6, 1.1, 2, '#1d1712', {});
    win(N.F.l, .1, 1.9, .75, 1.3, { closed: '#5b5148' }); win(N.F.l, .1, 4.2, .7, 1.1, { closed: '#5b5148' }); band(N.F.l, 45 * k, 0, 1.6, brick('#a85a3a'), .06);
    [x, z] = P(607, 287); const C = house(e, { w: 50 * k, d: 40 * k, h: 3.2, r: 5.9, x, z, ry: -PI / 2, wall: brick('#b98a5c'), roof: T, og: .15 });
    [x, z] = P(601, 338); const O = house(e, { w: 50 * k, d: 52 * k, h: 2.9, r: 4.9, x, z, ry: -PI / 2, wall: brick('#b98a5c'), roof: T, og: .05, chim: [[-.6, -.6, .5]] }); timber(O, 'f', { cols: 5, rows: [.9, 1.9, 2.7] }); for (const a of [-1.4, 1]) win(O.F.f, a, 1.2, 1, 1.15, { trim: '#2f7f70', tw: .1 });
    [x, z] = P(602, 380); const Z = house(e, { w: 33 * k, d: 50 * k, h: 2.2, r: 4.9, x, z, ry: -PI / 2, wall: brick('#b9683f'), roof: T, og: .15, walls: { f: plaster('#c9b58c', 2) } }); for (const a of [-1.6, .2, 1.7]) win(Z.F.r, a, .9, .55, .9, { closed: '#e8e2d2' }); win(Z.F.r, .1, 2.9, .55, .8, { closed: '#5b5148' }); band(Z.F.r, 50 * k, 0, .4, stone('#bfae86'), .08);
    const a = P(490, 306), b = P(577, 386), L = Math.hypot(b[0] - a[0], b[1] - a[1]), D = grp(e, (a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, -Math.atan2(b[1] - a[1], b[0] - a[0]));
    box(D, brick('#a85a3a'), L - 4, 2, .3, -2, .3, 0); box(D, stone('#bfae86'), L - 4, .3, .36, -2, 0, 0); box(D, plank('#3f322b'), 3, 2.2, .1, L / 2 - 2.4, 0, 0); box(D, plaster('#c9b58c', 2), .9, 2.3, .3, L / 2 - .4, 0, 0);
    S.dim = [...P(538, 287), 0]; S.ry = -Math.PI / 5.2; strip(S.cevEv, 'tas', 40, 6.5, 0, 9.6); strip(S.cevEv, 'kaldirim', 40, 1.6, 0, 5.4, .05); tree(S.cev, -1, -11, 7, '#86a14a'); tree(S.cev, 6, -13, 8, '#7d9a45');
    const nb = P(520, 215); house(S.cev, { w: 7, d: 6, h: 3, r: 4.8, x: nb[0], z: nb[1] - 1, wall: plaster('#cfc4ae'), roof: tiles('#8d3b30') });
  } },
{ id: 'greussen', ad: 'Greußen', eyalet: 'Thüringen', km: 217, dk: 150, kus: 149, fiyat: 18900, oda: 2, ev: 85, arsa: 258, adres: 'Am Dorfanger 2, 99718 Greußen OT Wolferschwenda', url: 'bauerngeh%C3%B6ft-mit-innenhof-in-gru%C3%9Fen',
  olcu: [8, 15, 9.6], guven: 'Orta', kaynak: 'İki farklı açıdan dış cephe fotoğrafı', gorunmeyen: 'Avlu tarafı, arka cephe ve arka binalar', aci: [-30, 9],
  durum: 'Yaklaşık 1800 yapımı ahşap karkas çiftlik evi. Tuvalet yok, elektrik ve su tesisatı yenilenmeli.', dikkat: 'Öndeki büyük kapılı bölüm ahır veya depo gibi duruyor. İlana göre yaşam alanı yalnızca 85 m² ve 2 oda.',
  kur(S) {
    S.dim = [.2, -7.5, 0]; const e = S.evin(), w = plaster('#edc95c', .5), T = tiles('#5f5048', .15), st = stone('#b8a88c'), c = '#54443a';
    const H = house(e, { w: 15, df: 3.8, db: 4.2, hf: 5, hb: 4.4, r: 9.6, ry: -PI / 2, z: -7.5, wall: w, roof: T, floors: [2.5, 4.9], chim: [[-3.4, .8, 1.2]], ov: .45 });
    const f = H.F.r; band(f, 8, 0, 1.1, st, .06); timber(H, 'r', { cols: 10, y0: 1.1, c, rows: [1.1, 2.1, 3.1, 4.2, 5.2, 6.1, 7, 7.9, 8.6], br: [[-3.6, 4.1, -2.9, 1.2], [-1.2, 1.2, -.5, 5]] });
    door(f, 1.8, 3.5, 3.4, '#7a5638', { plank: 1, y: .05 }); door(f, -2.1, 1.7, 1.75, '#6b4a30', { plank: 1, y: .05 }); band(f, 7.8, 4.05, .2, flat('#a9aeb0'), .22); win(f, -2.3, 2.5, .8, .8, { closed: '#4a3a2c' }); win(f, 1.8, 4.35, 1, .95, { closed: '#4f4032' }); band(f, .9, 6.3, .7, brick('#a86a4a'), .06, -.6);
    const a = H.F.f; band(a, 15, 0, .7, st, .08); timber(H, 'f', { cols: 16, y0: .7, c, rows: [.7, 1.9, 3.1, 4.4], br: [[-6.3, .8, -5.5, 4.8], [1.3, .8, .6, 4.8], [5.4, .8, 6.4, 4.8]] }); band(a, 4.2, 0, 2.7, st, .16, -2.6); win(a, -2.5, 1.2, .9, 1.1, { n: 2, bars: 1, trim: '#d8d2c2', tw: .08 }); win(a, -6.6, 3.2, .6, .8, {});
    const F = grp(e, 6.7, 0, -.6); box(F, plank('#8a6444'), 1.1, 2.4, .1, -2.2, 0, 0); box(F, plank('#8a6444'), 2.6, 2.4, .1, .75, 0, 0); box(F, plank('#8a6444'), 5, .45, .1, -.2, 2.3, 0); box(F, plank('#c79a62'), .5, 1.5, .06, -1.35, .2, -.3);
    const W = grp(e, 11.7, 0, -.6); box(W, st, 5, 1, .4, 0, 0, 0); box(W, brick('#a85a3a'), 5, .8, .35, 0, 1, 0); const sr = roofPart(W); const s = box(sr, flat('#8f9698'), 5, .06, 2.6, 0, 1.95, -1.1); s.rotation.x = -.18;
    const B = house(e, { w: 8.5, d: 4.5, h: 2.6, r: 4.3, x: 9.6, z: -12.6, wall: plaster('#d8b877', 1), roof: tiles('#7a5a4a', .2) });
    strip(S.cevEv, 'kaldirim', 34, 1.7, 2, 1.4, .04); tree(S.cev, -10, -8, 8, '#6f8f3e'); tree(S.cev, -10.5, -16, 9, '#5f7f3a'); tree(S.cev, 15, 5, 8, '#4d7034');
  } },
{ id: 'sonnenstein', ad: 'Sonnenstein', eyalet: 'Thüringen', km: 235, dk: 190, kus: 185, fiyat: 29900, oda: 4, ev: 92, arsa: 225, adres: 'Hinterstraße 25, 37345 Sonnenstein OT Jützenbach', url: 'wohnhaus-in-sonnenstein',
  olcu: [7.8, 6, 8], guven: 'Orta', kaynak: 'Drone fotoğrafı ve parsel haritası', gorunmeyen: 'Yan ve arka cepheler, alt kat girişi', aci: [20, 36],
  durum: 'Pencerelerin çoğu ısıcamlı, üstü kapalı iç avlusu var. Tadilat gerekiyor.', dikkat: 'Öndeki tuğla bina parsel çizgisinin dışında görünüyor ve parselin yola cephesi yok. Ön binanın satışa dahil olup olmadığını ve geçiş hakkını sor. Modelde gri gösterildi.',
  kur(S) {
    const pl = plot([[305,266],[446,287],[436,338],[301,295]], 225, [423,305]); S.plot(pl.pts); S.ry = Math.atan2(.98, .19); const e = S.evin(), w = plaster('#d8cfc0', 1), T = tiles('#4c4a49', .1);
    const H = house(e, { w: 7.8, d: 6, h: 5, r: 8, wall: w, roof: T, floors: [2.5, 4.8], gutter: 0 }); dormer(H, -.3, 2.3, 3.2, 1.2, 2.5, { wall: plaster('#f2efe6', .1), roof: T, timber: '#5a4030', ww: 1.2, wh: .9, L: 2.4 });
    box(e, plaster('#c9bda8', 1), 6.4, 2.6, .25, .2, 0, -6.6); for (const x of [-2.9, 3.3]) box(e, plaster('#c9bda8', 1), .25, 2.6, 3.6, x, 0, -4.8); const r = roofPart(e); const q = box(r, flat('#9c3f3a'), 6.8, .1, 4, .2, 2.7, -4.95); q.rotation.x = -.05;
    const g = plaster('#a3a3a3', .3); const B = house(S.cevEv, { w: 8.6, df: 5.4, db: 1.2, hf: 3.1, hb: 5, r: 5.8, x: -.2, z: 4.35, wall: g, roof: tiles('#77797b') });
    const N = house(S.cevEv, { w: 9, d: 7, h: 4, r: 7, x: -11.5, z: 1, wall: plaster('#b5b5b2', .2), roof: tiles('#77797b') }); win(N.F.f, -1, 2.2, 1.3, 1.1, { n: 2 }); win(N.F.f, 2.6, 1.8, 1.3, 1.6, { n: 2 });
    strip(S.cevEv, 'asfalt', 44, 6, 0, 21); strip(S.cevEv, 'tas', 2.6, 12, 6.8, 12); bush(S.cevEv, -4, 12, 1.9, '#4a5a2c'); for (const [x, z] of [[-6, -13], [5, -14], [0, -24], [8, -20], [-9, -20]]) tree(S.cevEv, x, z, 6 + rnd() * 2, '#5f7f3a');
  } },
{ id: 'hettstedt', ad: 'Hettstedt', eyalet: 'Sachsen-Anhalt', km: 289, dk: 179, kus: 199, fiyat: 25900, oda: 3, ev: 80, arsa: 351, adres: 'Schöne Aussicht 4, 06333 Hettstedt', url: 'wohnhaus-mitten-in-hettstedt',
  olcu: [13.4, 6.8, 6.6], guven: 'Orta', kaynak: 'Cephe fotoğrafı ve kadastro haritası', gorunmeyen: 'Arka cephe ve bahçe tarafı', aci: [16, 10],
  durum: 'Tek katlı, dik çatılı sıra ev. Boş, küçük bahçesi var. Tapuda borç kaydı olmadığı yazıyor.', dikkat: 'Cephe boyu kadastro çiziminden alındı. Fotoğraf çok geniş açılı olduğu için pencere aralıkları yaklaşık.',
  kur(S) {
    const pl = plot([[354,315],[451,371],[415,415],[392,515],[306,490],[325,403]], 351, [358,479]); S.plot(pl.pts); S.ry = Math.atan2(-.28, .96); const e = S.evin(), w = plaster('#f0ece0', .9), T = tiles('#94664a', .1);
    const H = house(e, { w: 13.4, d: 6.8, h: 2.7, r: 6.6, wall: w, roof: T, og: 0, floors: [2.55], gutter: '#d8d5cc', chim: [[2.2, -.3, .6, '#c9a27a']], sky: [[-2.6, 1.6], [2.9, 1.7, .9, .8]] });
    band(H.F.f, 13.4, 0, .5, brick('#b9814f'), .07); band(H.F.f, 13.4, .5, .5, brick('#e3d29a', '#cbbd8d'), .06); const W = { fr: '#6b4a36', trim: '#7d5a45', tw: .13 };
    win(H.F.f, -4, 1.05, .8, 1.15, W); win(H.F.f, -2.9, 1.05, .8, 1.15, W); win(H.F.f, 4.1, 1.05, 1.35, 1.2, W); door(H.F.f, 1, .95, 2, '#f1f1ee', { trim: '#8a6a55', glass: .32, y: .2, steps: 1 });
    const R = house(e, { w: 5, d: 4.4, h: 2.5, r: 4.2, x: -4, z: -5.5, ry: PI / 2, wall: w, roof: T });
    const pipe = mesh(new THREE.CylinderGeometry(.06, .06, 2.7, 8), flat('#8f4a35'), e); pipe.position.set(6.55, 1.35, 3.5);
    const N = house(S.cevEv, { w: 9, d: 6.8, h: 2.7, r: 6.2, x: -11.3, wall: plaster('#e6cf8d', .4), roof: tiles('#a83a30'), og: 0 }); for (const x of [-2.4, 1.6, 2.8]) win(N.F.f, x, 1.05, .8, 1.1, W); dormer(N, .5, 2.6, 1.7, 1.5, 1.9, { roof: flat('#4d4038'), wall: plaster('#d9b48c', .2) });
    house(S.cevEv, { w: 8, d: 6.8, h: 2.9, r: 6.5, x: 10.8, wall: plaster('#eceae2', .4), roof: tiles('#a84a38'), og: 0 });
    strip(S.cevEv, 'kaldirim', 30, 1.2, -1, 6.2, .04); bush(S.cevEv, -9, 10, 1.2, '#7d7a4a'); bush(S.cevEv, -5, 10.5, 1, '#7d7a4a'); tree(S.cevEv, 3, -13, 5);
  } },
{ id: 'guesten', ad: 'Güsten', eyalet: 'Sachsen-Anhalt', km: 303, dk: 179, kus: 217, fiyat: 19900, oda: 3, ev: 78, arsa: 71, adres: 'Neundorfer Straße 16, 39439 Güsten', url: 'g%C3%BCsten-%E2%80%93-neundorfer-stra%C3%9Fe-16',
  olcu: [7.4, 5.8, 7.4], guven: 'Yüksek', kaynak: 'Düz cephe fotoğrafı ve ölçek çubuklu parsel haritası', gorunmeyen: 'Arka cephe ve avlu', aci: [0, 7],
  durum: 'Çatı birkaç yerden akıtıyor, yatak odasına ve banyoya su girmiş. Duş ve küvet yok.', dikkat: 'Cephe yaklaşık 7,4 m, parsel çizgisi ise sokakta yaklaşık 5 m. Evin sağ parçası parsel dışında kalıyor gibi. Satın almadan önce kadastrodan mutlaka doğrulat.',
  kur(S) {
    const pl = plot([[516,257],[583,253],[586,360],[542,363],[538,282],[517,283]], 71, [573.6,337]); S.plot(pl.pts); const e = S.evin(), w = plaster('#b9a27c', 1.3), T = tiles('#a83a2c');
    const H = house(e, { w: 7.4, d: 5.8, h: 5.4, r: 7.4, wall: w, roof: T, og: 0, floors: [2.9, 5.2], gutter: '#8d9499' });
    for (const x of [-2.15, 2.15]) { const D = house(H.ro, { w: 2.9, d: 3.05, h: 5.4, r: 6.95, x, z: 1.47, ry: -PI / 2, wall: w, roof: T, ov: .12, og: .12, t: .1, gutter: 0 }); }
    band(H.F.f, 7.4, 0, .38, brick('#d9993f', '#a87a3a'), .08); const p = roofPart(e); const q = box(p, T, 7.6, .1, .75, 0, 3.05, 3.2); q.rotation.x = .45; box(p, flat('#6d747a'), 7.6, .1, .1, 0, 2.85, 3.55);
    const U = { fr: '#4a3226', trim: '#33363b', tw: .07 }; win(H.F.f, -2.9, 3.75, .7, 1, U); win(H.F.f, -1.64, 3.75, .7, 1, { ...U, half: .15 }); win(H.F.f, 0, 3.75, .45, .85, { trim: '#33363b', tw: .07, half: .2 }); win(H.F.f, 1.7, 3.7, .7, 1.05, { ...U, half: .1 }); win(H.F.f, 2.9, 3.7, .7, 1.05, { ...U, half: .4 });
    for (const x of [-2.1, -.9, 2.85]) win(H.F.f, x, 1.2, .72, 1.1, { trim: '#c9a878', tw: .1, half: .12 }); door(H.F.f, .75, .85, 2.05, '#4a241c', { trim: '#9db4c8', y: .2, steps: 1, glass: .4 }); box(H.F.f, flat('#f2f2ee'), .28, .3, .12, -.15, 1.35, .05);
    const [ax, az] = pl.P(547, 300); house(e, { w: 1.9, d: 2.4, h: 2.3, r: 2.7, x: ax + 1, z: az, wall: plaster('#c9bfa8', 1), roof: flat('#8f9698'), gutter: 0 });
    const N = house(S.cevEv, { w: 8, d: 6.5, h: 5.7, r: 7.6, x: 7.75, wall: plaster('#e5bf98', 1), roof: tiles('#4c4a49'), og: 0 }); for (const x of [-2.2, 1.6]) { win(N.F.f, x, 1.1, .9, 1.2, { half: .6, fr: '#4a3226' }); win(N.F.f, x, 3.8, 1, 1.4, { half: .9, trim: '#8a7466' }); }
    const L = house(S.cevEv, { w: 5, d: 6, h: 2.6, r: 5, x: -6.25, wall: plaster('#ece6d2', .2), roof: T, og: 0 }); door(L.F.f, 1.6, 1, 2.1, '#3b2a20');
    strip(S.cevEv, 'kaldirim', 30, 5, 0, 5.4, .04); strip(S.cevEv, 'asfalt', 30, 5, 0, 10.5); for (const x of [.8, 2, 3.2, 4.4, 5.6]) bush(S.cevEv, x, 7.3, .5, '#c0747c');
  } },
{ id: 'ovelguenne', ad: 'Ovelgünne', eyalet: 'Sachsen-Anhalt', km: 371, dk: 213, kus: 251, fiyat: 22000, oda: 16, ev: 287, arsa: 721, adres: 'Ovelgünner Bahnhofstraße 5, 39365 Eilsleben OT Ovelgünne', url: 'ovelguenne-ovelguenner-bahnhofstrasse-5',
  olcu: [30, 8.6, 7.4], guven: 'Yüksek', kaynak: 'Cephe fotoğrafı ve ölçek çubuklu parsel haritası', gorunmeyen: 'Arka (avlu) cephe, girişler, garaj ayrıntısı', aci: [14, 9],
  durum: 'Dört daire. Kapsamlı tadilat gerekiyor, bir bölümde çatı kısmen açık, içi boşaltılmamış.', dikkat: 'Çatının hangi bölümünün açık olduğu fotoğrafta görünmüyor, modelde çatı sağlam çizildi. Taksit seçeneği yok.',
  kur(S) {
    const pl = plot([[531,127],[696,197],[570,493],[406,421]], 721, [501,300]); S.plot(pl.pts); S.ry = Math.atan2(-.92, -.39); const e = S.evin(), w = plaster('#edd992', .6), T = tiles('#66483c', .12);
    const H = house(e, { w: 30, d: 8.6, h: 3.3, r: 7.4, wall: w, roof: T, floors: [3], chim: [[-9, -.3, .4, '#a59a88'], [-2, -.3, .4, '#a59a88'], [5, -.3, .4, '#a59a88'], [11.5, -.3, .4, '#a59a88']] });
    band(H.F.f, 30, 0, .4, brick('#a86a4a'), .07); const G = '#6b5f55', R = '#6e2f24', sh = [[G, G], [R, R], [R, R], [G, G], 0, 0, [G, R], [R, R]];
    sh.forEach((s, i) => win(H.F.f, -11.8 + i * 3.45, 1.15, 1.25, 1.3, s ? { n: 2, sh: s } : { closed: '#cfccc2', trim: '#8a867a', tw: .05 }));
    // uzun, yanları eğik kırmızı çatı penceresi
    const zf = 2.9, y0 = H.at(zf) + .1, y1 = y0 + 1.15, zt = .35, yt = H.at(zt) + .22, a = -6.6, b = 8.6, i = 1.7, r = H.ro, rd = plank('#8e2c28');
    poly(r, [[a, y0, zf], [b, y0, zf], [b - i, y1, zf], [a + i, y1, zf]], rd); poly(r, [[a + i - .2, y1 + .02, zf + .3], [b - i + .2, y1 + .02, zf + .3], [b - i + .2, yt, zt], [a + i - .2, yt, zt]], T); poly(r, [[a, y0, zf], [a + i, y1, zf + .1], [a + i, yt, zt]], T); poly(r, [[b, y0, zf], [b - i, y1, zf + .1], [b - i, yt, zt]], T);
    const df = grp(r, 0, 0, zf); for (const x of [-3.4, -.4, 3, 5.6]) win(df, x, y0 + .35, 1.05, .55, {});
    const [gx, gz] = pl.P(628, 342), ry = S.ry; house(S.evin(1), { w: 11, d: 3.6, h: 2.3, r: 3, x: gx, z: gz, ry, wall: plaster('#bfb09a', 1), roof: tiles('#8f4a3a', .1), gutter: 0 });
    strip(S.cevEv, 'kaldirim', 46, 2.2, 0, 9.5, .04); strip(S.cevEv, 'asfalt', 46, 5.5, 0, 14); tree(S.cevEv, 1, -12, 6); tree(S.cevEv, -9, -11, 6); tree(S.cevEv, -20, -2, 7, '#3f5f38'); for (const x of [6, 8, 11, 13]) bush(S.cevEv, x, 5, .45, '#a5a03c');
  } },
{ id: 'hamersleben', ad: 'Hamersleben', eyalet: 'Sachsen-Anhalt', km: 374, dk: 225, kus: 241, fiyat: 29900, oda: 5, ev: 154, arsa: 877, adres: 'Hornhäuser Straße 16A, 39393 Hamersleben', url: 'hamersleben-%E2%80%93-hornh%C3%A4user-stra%C3%9Fe-16a',
  olcu: [9.6, 12, 10.1], guven: 'Yüksek', kaynak: 'Düz cephe fotoğrafı ve ölçek çubuklu parsel haritası', gorunmeyen: 'Yan ve arka cepheler', aci: [-20, 9],
  durum: 'Bodrumunda garaj, ayrıca kış bahçesi ve marangoz atölyesi var. Mazotlu ısıtma. Elektrik ve su var.', dikkat: 'Arsa üç ayrı parselden oluşuyor (392 + 372 + 113 m²). Üçünün de sözleşmede yazdığından emin ol.',
  kur(S) {
    const pl = plot([[892,190],[985,194],[1298,218],[1253,555],[925,499],[900,482],[884,454]], 877, [1018,352]); S.plot(pl.pts); S.ry = -PI / 2; const e = S.evin(), c = plaster('#c3bfb2', 2.2), T = tiles('#6a5648', .05), P = pl.P;
    const H = house(e, { w: 12, d: 9.6, h: 5.4, r: 10.1, ry: -PI / 2, wall: c, roof: T, og: .3, ov: .6, floors: [2.45, 5.2], gutter: '#6b4a3a', chim: [[-2.5, .4, .6]] });
    const f = H.F.r; for (const k of 'fblr') band(H.F[k], k < 'g' ? 12 : 9.6, 0, 2.5, plaster('#a08a5c', 2), .05); band(f, 9.6, 5.35, .1, flat('#8f8b80'), .1); for (const x of [-3.4, -.7, .7, 2.1]) box(f, flat('#9b978b'), .05, H.F.top.r(x) - 2.6, .05, x, 2.5, .02);
    const W = { trim: '#6b3f30', tw: .1 }; win(f, -2.85, 3.5, 1, 1.45, W); win(f, 1.15, 3.5, 1.05, 1.45, W); win(f, 2.55, 3.5, 1.15, 1.5, { closed: '#d9c8b8', trim: '#6b3f30', tw: .08 }); win(f, -.1, 6.6, 1.05, 1.5, { half: .3 }); win(f, -2.35, 1.1, .8, .8, { fr: '#3a332a' });
    door(f, 2.1, 2.9, 2.2, '#4f3a2b', { plank: 1, trim: '#5a4636' }); for (const x of [1.4, 2.8]) { const q = box(f, flat('#cfc8b8'), .42, .42, .16, x, 1.35, .04); q.rotation.z = PI / 4; }
    const E = S.evin(1); let [x, z] = P(1043, 280); house(E, { w: 5, d: 3.8, h: 5.4, r: 7.4, x, z: z + 1.5, ry: PI / 2, wall: c, roof: T });
    [x, z] = P(1038, 438); house(E, { w: 7, df: 2.6, db: .02, hf: 2.6, hb: 3.6, r: 3.6, x, z: z - .9, wall: flat('#b9c4c6'), roof: tiles('#8a6a55') });
    [x, z] = P(1172, 402); house(E, { w: 11.2, d: 4.5, h: 2.7, r: 4, x, z, ry: PI / 2, wall: plaster('#b9ad98', 1), roof: tiles('#9a7d6b') });
    strip(S.cevEv, 'kaldirim', 40, 2, -4, 13.2, .04); strip(S.cevEv, 'asfalt', 40, 5, -4, 17); strip(S.cevEv, 'kaldirim', 3, 6.3, 2.1, 9.2); for (const [x, z] of [[-8, 4], [-9, 0], [-8, -6], [8.5, 5], [10, 1]]) bush(S.cevEv, x, z, 1.3, '#8a8a4a'); box(e, stone('#a59c86'), 7, .8, .25, 8, 0, 11);
  } },
];
