// Bộ đọc phiếu trả lời trắc nghiệm 40-8-6 (8 số SBD + 4 số mã đề, và 6 + 3).
(function (root) {
  const RONG = 1653, GOC = [[93.5, 137.5], [1556, 137.5], [1556, 2200], [93.5, 2200]];
  const NHO = [];
  for (const x of [93.5, 459.5, 825, 1556]) NHO.push([x, 782.5]);
  for (const x of [93.5, 459.5, 825, 1190.5, 1556]) NHO.push([x, 1270]);
  for (const x of [93.5, 337.5, 459.5, 581, 825, 1068.5, 1190.5, 1312.5, 1556]) NHO.push([x, 1577.5]);
  for (const x of [337.5, 581, 825, 1068.5, 1312.5]) NHO.push([x, 2199.5]);
  NHO.push([1403, 270.5], [1403, 744.5]);
  const day = (n, a, b) => Array.from({ length: n }, (_, i) => a + b * i);
  const SO = day(10, 321.5, 41.33);

  function mau(soSbd, soMa) { // danh sách nhóm ô: mỗi nhóm chọn tối đa 1 ô
    const g = [];
    day(soSbd, soSbd === 8 ? 1141.5 : 1199.7, 29.15).forEach((x, i) => g.push({ k: 's' + i, o: SO.map((y, v) => [x, y, '' + v]) }));
    day(soMa, 1445.1, 29.2).forEach((x, i) => g.push({ k: 'm' + i, o: SO.map((y, v) => [x, y, '' + v]) }));
    const X = [180.3, 545.8, 911.5, 1277];
    for (let q = 0; q < 40; q++) g.push({ k: '1.' + (q + 1), o: [0, 1, 2, 3].map(c => [X[q / 10 | 0] + 76.3 * c, 882.5 + 35.66 * (q % 10), 'ABCD'[c]]) });
    for (let q = 0; q < 8; q++) for (let y = 0; y < 4; y++)
      g.push({ k: '2.' + (q + 1) + 'abcd'[y], o: [0, 1].map(c => [X[q >> 1] + 76.3 * (c + 2 * (q % 2)), 1415.1 + 35.6 * y, 'DS'[c]]) });
    [180.3, 423.9, 667.6, 911.5, 1155.3, 1398.9].forEach((x0, q) => {
      for (let c = 0; c < 4; c++) {
        const x = x0 + 35.7 * c, o = day(10, 1808.7, 35.67).map((y, v) => [x, y, '' + v]);
        if (c === 0) o.push([x, 1737.9, '-']);
        if (c === 1 || c === 2) o.push([x, 1773.5, ',']);
        g.push({ k: '3.' + (q + 1) + '#' + c, o });
      }
    });
    return g;
  }

  // Mẫu 001-A4-8SBD-4MD-40-8-6: chỉ có 4 ô định vị ở góc. Mỗi khối ô: [gốc, bước ngang, bước dọc].
  const GOCB = [[104.61000061035156, 156.83999633789062], [1574.6199951171875, 156.83999633789062], [1555.3900146484375, 2277.179931640625], [77.9800033569336, 2277.0400390625]], KHOIB = {"s": [[1079.212, 342.17], [37.95, -0.014], [-0.468, 43.568]], "m": [[1430.505, 341.85], [37.992, -0.102], [-0.467, 43.577]], "10": [[209.56, 893.591], [61.83, 0.138], [-0.415, 38.708]], "11": [[580.093, 894.0], [61.644, 0.042], [-0.391, 38.703]], "12": [[949.929, 894.02], [61.716, -0.024], [-0.387, 38.704]], "13": [[1320.069, 893.929], [61.878, -0.162], [-0.365, 38.706]], "20": [[203.535, 1435.35], [61.95, 0.3], [-0.39, 38.7]], "21": [[327.345, 1435.695], [61.95, 0.15], [-0.33, 38.67]], "22": [[574.44, 1435.905], [61.8, -0.15], [-0.36, 38.73]], "23": [[697.98, 1435.995], [61.5, -0.15], [-0.42, 38.67]], "24": [[944.685, 1436.04], [61.65, 0.0], [-0.39, 38.64]], "25": [[1068.045, 1435.695], [61.65, 0.15], [-0.33, 38.67]], "26": [[1315.08, 1435.56], [61.8, 0.0], [-0.42, 38.76]], "27": [[1438.62, 1435.35], [61.8, -0.3], [-0.18, 38.7]], "30": [[194.938, 1759.378], [38.312, 0.097], [-0.407, 38.77]], "31": [[428.78, 1759.753], [38.028, 0.002], [-0.407, 38.782]], "32": [[661.402, 1759.619], [37.934, -0.014], [-0.376, 38.785]], "33": [[893.832, 1759.625], [38.03, 0.033], [-0.361, 38.763]], "34": [[1126.744, 1759.581], [38.027, -0.039], [-0.367, 38.774]], "35": [[1359.29, 1759.512], [38.334, -0.136], [-0.328, 38.754]]};
  function mauB() {
    const g = [], v = (k, i, j) => { const [o, a, b] = KHOIB[k]; return [o[0] + a[0] * i + b[0] * j, o[1] + a[1] * i + b[1] * j]; };
    const cot = (ten, k, i, js, ch) => g.push({ k: ten, kh: k, o: js.map((j, n) => [...v(k, i, j), ch[n]]) }), M = day(10, 0, 1), SOS = [...'0123456789'];
    for (let i = 0; i < 8; i++) cot('s' + i, 's', i, M, SOS);
    for (let i = 0; i < 4; i++) cot('m' + i, 'm', i, M, SOS);
    for (let q = 0; q < 40; q++) g.push({ k: '1.' + (q + 1), kh: '1' + (q / 10 | 0), o: [0, 1, 2, 3].map(c => [...v('1' + (q / 10 | 0), c, q % 10), 'ABCD'[c]]) });
    for (let q = 0; q < 8; q++) for (let y = 0; y < 4; y++) g.push({ k: '2.' + (q + 1) + 'abcd'[y], kh: '2' + q, o: [0, 1].map(c => [...v('2' + q, c, y), 'DS'[c]]) });
    for (let q = 0; q < 6; q++) for (let c = 0; c < 4; c++) cot('3.' + (q + 1) + '#' + c, '3' + q, c, [...(c === 0 ? [0] : c < 3 ? [1] : []), ...M.map(j => j + 2)], [...(c === 0 ? ['-'] : c < 3 ? [','] : []), ...SOS]);
    return g;
  }

  function phep(src, dst) { // phép chiếu 4 điểm
    const A = [];
    for (let i = 0; i < 4; i++) {
      const [x, y] = src[i], [u, v] = dst[i];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]);
    }
    for (let c = 0; c < 8; c++) {
      let p = c; for (let r = c; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      if (Math.abs(A[p][c]) < 1e-9) return null;
      [A[c], A[p]] = [A[p], A[c]];
      for (let r = 0; r < 8; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < 9; k++) A[r][k] -= f * A[c][k]; }
    }
    const h = A.map((r, i) => r[8] / r[i]);
    return (x, y) => { const d = h[6] * x + h[7] * y + 1; return [(h[0] * x + h[1] * y + h[2]) / d, (h[3] * x + h[4] * y + h[5]) / d]; };
  }

  function doc(g, w, h) { // g: ảnh xám Uint8, trả về kết quả đọc
    const T = 32, tw = Math.ceil(w / T), th = Math.ceil(h / T), wh = new Float32Array(tw * th);
    for (let ty = 0; ty < th; ty++) for (let tx = 0; tx < tw; tx++) {
      const hs = new Uint32Array(256); let n = 0;
      for (let y = ty * T; y < Math.min(h, ty * T + T); y += 2) for (let x = tx * T; x < Math.min(w, tx * T + T); x += 2) { hs[g[y * w + x]]++; n++; }
      let c = 0, v = 255; while (v > 0 && (c += hs[v]) < n * .2) v--;
      wh[ty * tw + tx] = v;
    }
    const W = new Float32Array(tw * th);
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) {
      let m = 60; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) if (y + j >= 0 && y + j < th && x + i >= 0 && x + i < tw) m = Math.max(m, wh[(y + j) * tw + x + i]);
      W[y * tw + x] = m;
    }
    const toi = (x, y) => { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= w || y >= h) return 0; return Math.max(0, 1 - g[y * w + x] / W[(y / T | 0) * tw + (x / T | 0)]); };

    // tìm ô vuông đen
    const B = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g[y * w + x] < .55 * W[(y / T | 0) * tw + (x / T | 0)]) B[y * w + x] = 1;
    const S = Math.min(w, h), lon = [], st = new Int32Array(w * h);
    for (let i0 = 0; i0 < w * h; i0++) if (B[i0] === 1) {
      let sp = 0, n = 0, a = w, b = 0, c = h, d = 0, sx = 0, sy = 0; st[sp++] = i0; B[i0] = 2;
      while (sp) {
        const i = st[--sp], x = i % w, y = i / w | 0; n++; sx += x; sy += y;
        if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y;
        if (x > 0 && B[i - 1] === 1) { B[i - 1] = 2; st[sp++] = i - 1; } if (x < w - 1 && B[i + 1] === 1) { B[i + 1] = 2; st[sp++] = i + 1; }
        if (y > 0 && B[i - w] === 1) { B[i - w] = 2; st[sp++] = i - w; } if (y < h - 1 && B[i + w] === 1) { B[i + w] = 2; st[sp++] = i + w; }
      }
      const bw = b - a + 1, bh = d - c + 1, ti = Math.max(bw, bh) / S;
      if (ti > .014 && ti < .04 && bw / bh > .7 && bw / bh < 1.43 && n > .72 * bw * bh) lon.push([sx / n, sy / n]);
    }
    const goc = [[0, 0], [w, 0], [w, h], [0, h]].map(([cx, cy]) => lon.filter(p => Math.abs(p[0] - cx) < w * .35 && Math.abs(p[1] - cy) < h * .35)
      .sort((p, q) => Math.hypot(p[0] - cx, p[1] - cy) - Math.hypot(q[0] - cx, q[1] - cy)).slice(0, 4));
    let best = null;
    const diem = (f, ds) => { let s = 0; for (const [x, y] of ds) { let t = 0; for (const [a, b] of [[0, 0], [-6, -6], [6, 6], [-6, 6], [6, -6]]) t += toi(...f(x + a, y + b)) > .4; s += t >= 4; } return s / ds.length; };
    for (const p of goc[0]) for (const q of goc[1]) for (const r of goc[2]) for (const s of goc[3]) {
      const c = [p, q, r, s];
      for (let k = 0; k < 4; k++) {
        const f = phep(GOC, [0, 1, 2, 3].map(i => c[(i + k) % 4])); if (!f) continue;
        const v = diem(f, NHO); if (!best || v > best.v) best = { v, f, k };
      }
    }
    let nhom, F, tl, rong = true, bk = 8;
    if (best && best.v >= .7) {

    // nắn lại theo các ô định vị nhỏ
    const f0 = best.f, p0 = f0(825, 1200), p1 = f0(835, 1200); tl = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / 10;
    const tam8 = diem(f0, [[1097, 270.5], [1097, 744.5]]), tam6 = diem(f0, [[1156, 270.5], [1156, 744.5]]);
    rong = tam8 >= tam6; const lech = [];
    for (const [x, y] of NHO.concat(GOC, [[rong ? 1097 : 1156, 270.5], [rong ? 1097 : 1156, 744.5]])) {
      const [cx, cy] = f0(x, y), R = 20 * tl; let n = 0, sx = 0, sy = 0;
      for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) if (toi(cx + a, cy + b) > .45) { n++; sx += a; sy += b; }
      if (n > 200 * tl * tl) lech.push([x, y, sx / n, sy / n]);
    }
    F = (x, y) => {
      const [u, v] = f0(x, y); let s = 0, a = 0, b = 0;
      for (const l of lech) { const k = 1 / ((l[0] - x) ** 2 + (l[1] - y) ** 2 + 900); s += k; a += k * l[2]; b += k * l[3]; }
      return s ? [u + a / s, v + b / s] : [u, v];
    };

      nhom = mau(rong ? 8 : 6, rong ? 4 : 3);
    } else {
      // so viền ô tô: vòng in phải đậm hơn khoảng trống ngay ngoài vòng
      const N = mauB(), VONG = day(12, 0, Math.PI / 6).map(a => [Math.cos(a), Math.sin(a)]);
      const vien = (f, L, dx, dy) => { let s = 0; for (const [x, y] of L) for (const [c, d] of VONG) { const [u, v] = f(x + 14 * c, y + 14 * d), [p, q] = f(x + 18.5 * c, y + 18.5 * d); s += Math.min(.6, toi(u + dx, v + dy)) - Math.min(.6, toi(p + dx, q + dy)); } return s / L.length / 12; };
      const LAY = N.filter((_, i) => i % 5 === 0).map(n => n.o[0]), G = [0, 1, 2, 3].map(i => goc[i].slice());
      const them = GOCB[0].map((_, z) => GOCB[0][z] + GOCB[2][z] - GOCB[1][z] - GOCB[3][z]);
      for (let i = 0; i < 4; i++) for (const p of goc[(i + 1) % 4].slice(0, 2)) for (const q of goc[(i + 3) % 4].slice(0, 2)) for (const r of goc[(i + 2) % 4].slice(0, 2)) G[i].push([p[0] + q[0] - r[0], p[1] + q[1] - r[1], 1]);
      let tot = null;
      for (const p of G[0]) for (const q of G[1]) for (const r of G[2]) for (const s of G[3]) {
        const c = [p, q, r, s]; if (c.filter(x => x[2]).length > 1) continue;
        if (Math.hypot(p[0] + r[0] - q[0] - s[0], p[1] + r[1] - q[1] - s[1]) > .03 * S) continue;
        const n = Math.hypot(q[0] - p[0], q[1] - p[1]), d = Math.hypot(s[0] - p[0], s[1] - p[1]), t = Math.min(n, d) / Math.max(n, d); if (t < .64 || t > .75 || Math.max(n, d) < .6 * Math.max(w, h)) continue;
        for (let k = 0; k < 4; k++) { if ((k % 2 ? n / d : d / n) < 1) continue; const f = phep(GOCB, [0, 1, 2, 3].map(i => c[(i + k) % 4])); if (!f) continue; const v = vien(f, LAY, 0, 0); if (!tot || v > tot.v) tot = { v, f, k }; }
      }
      if (!tot || tot.v < .02) return { loi: 'Không nhận ra mẫu phiếu', v: tot && tot.v };
      best = tot; nhom = N; const f0 = tot.f, p0 = f0(825, 1200), p1 = f0(835, 1200); tl = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / 10; bk = 9.5;
      const D = {}; // mỗi khối dịch nhẹ cho khớp viền in
      for (const k of Object.keys(KHOIB)) { const L = N.filter(n => n.kh === k).flatMap(n => n.o); let b = { v: -1, x: 0, y: 0 }; for (const [buoc, tam] of [[2, 4], [.7, 2]]) { const x0 = b.x, y0 = b.y; for (let y = -tam; y <= tam; y++) for (let x = -tam; x <= tam; x++) { const dx = x0 + x * buoc * tl, dy = y0 + y * buoc * tl, v = vien(f0, L, dx, dy) - .0004 * Math.hypot(dx, dy); if (v > b.v) b = { v, x: dx, y: dy }; } } D[k] = [b.x, b.y]; }
      F = (x, y, k) => { const [u, v] = f0(x, y); return [u + D[k][0], v + D[k][1]]; }; F.D = D; F.v = tot.v;
    }

    const tat = [];
    for (const n of nhom) for (const o of n.o) {
      const [cx, cy] = F(o[0], o[1], n.kh); let mx = 0;
      for (const [dx, dy] of [[0, 0], [1.6, 0], [-1.6, 0], [0, 1.6], [0, -1.6]]) {
        let s = 0, c = 0; for (let b = -bk; b <= bk; b += 1.6) for (let a = -bk; a <= bk; a += 1.6) if (a * a + b * b <= bk * bk) { s += Math.min(.75, toi(cx + (a + dx) * tl, cy + (b + dy) * tl)); c++; }
        mx = Math.max(mx, s / c);
      }
      o.push(mx, cx, cy); tat.push(mx);
    }
    tat.sort((a, b) => a - b);
    const nen = tat[tat.length >> 1], den = tat.filter(v => v > nen + .17), F1 = den.length > 6 ? den[den.length >> 1] : nen + .45;
    const ng = nen + .45 * (F1 - nen), ngh = nen + Math.max(.1, .22 * (F1 - nen));
    const kq = {}, nghi = [], cham = [], mo = {}; // mo: cột phần III chỉ có một vết mờ
    for (const n of nhom) {
      const o = n.o.slice().sort((a, b) => b[3] - a[3]), [a, b] = o; let v = '';
      if (a[3] >= ng) {
        v = a[2];
        if (b[3] >= ng) { if (b[3] - nen < .62 * (a[3] - nen)) nghi.push(n.k); else { v = '*'; nghi.push(n.k); } }
        else if (b[3] >= ngh || a[3] < ng + .12 * (F1 - nen)) nghi.push(n.k);
      } else if (a[3] >= ngh) { nghi.push(n.k); if (/^[12]/.test(n.k) && b[3] - nen < .5 * (a[3] - nen)) v = a[2]; else if (n.k[0] === '3' && b[3] - nen < .5 * (a[3] - nen)) mo[n.k] = a[2]; }
      kq[n.k] = v; for (const x of n.o) if (x[3] >= ng) cham.push([x[4] / w, x[5] / h, n.k, x[2]]);
    }
    // tô mờ vẫn tính, nhưng ở phần III chỉ khi cả câu không có ô nào tô đậm (vết tẩy cạnh ô đậm thì bỏ)
    for (let q = 1; q <= 6; q++) { const K = [0, 1, 2, 3].map(c => '3.' + q + '#' + c); if (K.every(k => !kq[k])) K.forEach(k => { if (mo[k]) kq[k] = mo[k]; }); }
    const noi = (t, n) => day(n, 0, 1).map(i => kq[t + i] || '_').join('');
    let a1 = '', a2 = ''; const a3 = [];
    for (let q = 1; q <= 40; q++) a1 += kq['1.' + q] || '.';
    for (let q = 1; q <= 8; q++) for (const y of 'abcd') a2 += kq['2.' + q + y] || '.';
    for (let q = 1; q <= 6; q++) a3.push([0, 1, 2, 3].map(c => kq['3.' + q + '#' + c] || '_').join('').replace(/_+$/, '')); // _ là cột bỏ trống giữa chừng, không được tính
    return { sbd: noi('s', rong ? 8 : 6), ma: noi('m', rong ? 4 : 3), a1, a2, a3, nghi: [...new Set(nghi.map(k => k.split('#')[0]))], cham, xoay: best.k, D: F.D, v: F.v, nen, F1, ng, tho: Object.fromEntries(nhom.map(n => [n.k, n.o.map(o => +o[3].toFixed(2))])), vt: Object.fromEntries(nhom.map(n => [n.k, n.o.map(o => [Math.round(o[4]), Math.round(o[5])])])) };
  }

  // ---- chấm điểm ----
  const so = s => { s = String(s ?? '').trim().replace(/\s/g, '').replace(',', '.'); return /^-?\d+(\.\d+)?$/.test(s) ? parseFloat(s) : null; };
  const dung3 = (tl, da) => da !== '?' && String(da).split(/[\/|]/).some(d => { const a = so(tl), b = so(d); return a !== null && a === b; });
  const tron = (x, b) => Math.round(x / b + 1e-7) * b;
  function cham(b, d, c) { // b: bài, d: đáp án mã đề, c: cách tính
    const r = { p1: 0, p2: 0, p3: 0, d1: 0, d2: 0, d3: 0 };
    for (let i = 0; i < d.a1.length; i++) if (d.a1[i] === 'X' || d.a1[i] === b.a1[i]) { r.d1++; r.p1 += c.r?.['1.' + (i + 1)] ?? c.d1; }
    for (let q = 0; q < d.a2.length / 4; q++) { let n = 0; for (let y = 0; y < 4; y++) { const k = d.a2[q * 4 + y]; if (k === 'X' || k === b.a2[q * 4 + y]) n++; } r.d2 += n; if (n) r.p2 += c.s2[n - 1]; }
    d.a3.forEach((k, i) => { if (k === 'X' || dung3(b.a3[i], k)) { r.d3++; r.p3 += c.r?.['3.' + (i + 1)] ?? c.d3; } });
    r.tn = +(r.p1 + r.p2 + r.p3).toFixed(4);
    const tl = c.tl > 0 ? so(b.tl) : 0; r.thieu = c.tl > 0 && tl === null;
    r.tong = +tron(r.tn + (tl || 0), c.lt || .1).toFixed(2);
    return r;
  }
  const api = { doc, cham, dung3, so, GOCB, mauB, phep }; if (typeof module !== 'undefined') module.exports = api; else root.OMR = api;
})(this);
