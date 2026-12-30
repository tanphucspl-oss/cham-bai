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
        if (c === 0) o.unshift([x, 1737.9, '-']);
        if (c === 1 || c === 2) o.unshift([x, 1773.5, ',']);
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

  // các vị trí ngay ngoài mỗi khối, nơi chắc chắn không có ô tròn: lưới bị lệch đúng một hàng hay một cột sẽ lộ ra ở đây
  function ngoaiB(N) {
    const R = {}, het = N.flatMap(n => n.o);
    for (const k of Object.keys(KHOIB)) { const [o, a, b] = KHOIB[k], c = k === 's' ? 8 : k[0] === '2' ? 2 : 4, h = k[0] === '2' ? 4 : k[0] === '3' ? 12 : 10, L = [];
      for (let j = -1; j <= h; j++) for (let i = -1; i <= c; i++) if (i < 0 || j < 0 || i === c || j === h || k[0] === '3' && j < 2) { const x = o[0] + a[0] * i + b[0] * j, y = o[1] + a[1] * i + b[1] * j; if (!het.some(q => Math.hypot(q[0] - x, q[1] - y) < 30)) L.push([x, y]); }
      R[k] = L; }
    return R;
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

  function doc(g, w, h, nhanh) { // nhanh: soi camera, ảnh khó thì trả về ngay cho khung hình sau
    // g: ảnh xám Uint8, trả về kết quả đọc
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
    const S = Math.min(w, h), lon = [], nhoV = [], st = new Int32Array(w * h);
    for (let i0 = 0; i0 < w * h; i0++) if (B[i0] === 1) {
      let sp = 0, n = 0, a = w, b = 0, c = h, d = 0, sx = 0, sy = 0; st[sp++] = i0; B[i0] = 2;
      while (sp) {
        const i = st[--sp], x = i % w, y = i / w | 0; n++; sx += x; sy += y;
        if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y;
        if (x > 0 && B[i - 1] === 1) { B[i - 1] = 2; st[sp++] = i - 1; } if (x < w - 1 && B[i + 1] === 1) { B[i + 1] = 2; st[sp++] = i + 1; }
        if (y > 0 && B[i - w] === 1) { B[i - w] = 2; st[sp++] = i - w; } if (y < h - 1 && B[i + w] === 1) { B[i + w] = 2; st[sp++] = i + w; }
      }
      const bw = b - a + 1, bh = d - c + 1, ti = Math.max(bw, bh) / S;
      if (ti > .006 && ti < .024 && bw / bh > .66 && bw / bh < 1.5 && n > .66 * bw * bh) nhoV.push([sx / n, sy / n, Math.sqrt(n)]);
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
    let nhom, F, tl, rong = true, bk = 8, mauA = false;
    // mẫu có các ô vuông nhỏ giữa trang (QM 2025, CV 1239): bám từng ô vuông nên giấy cong, chụp xiên vẫn đúng chỗ
    const A1 = (() => { let b = null; const thu = new Set(), GG = goc.map(g => g.slice(0, 3)); for (const p of GG[0]) for (const q of GG[1]) for (const r of GG[2]) for (const s of GG[3]) { const c = [p, q, r, s]; if (new Set(c.map(x => x.join())).size < 4) continue; for (let k = 0; k < 4; k++) { const f = phep(GOC, [0, 1, 2, 3].map(i => c[(i + k) % 4])); if (!f) continue; const a0 = f(825, 1200), a1 = f(835, 1200), a2 = f(825, 1210), z = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]) / 10, z2 = Math.hypot(a2[0] - a0[0], a2[1] - a0[1]) / 10; if (z / z2 > 1.5 || z2 / z > 1.5) continue;
        const tim1 = ([x, y]) => { const [u, v] = f(x, y); let m = null, d = 46 * z; for (const o of nhoV) { const e = Math.hypot(o[0] - u, o[1] - v); if (e < d && o[2] > 14 * z && o[2] < 32 * z) { d = e; m = o; } } return m && [x, y, m[0] - u, m[1] - v]; };
        const M = NHO.map(tim1).filter(Boolean), v = M.length / NHO.length; if (v < .72 || b && v <= b.v) continue; const t8 = [[1097, 270.5], [1097, 744.5]].map(tim1).filter(Boolean), t6 = [[1156, 270.5], [1156, 744.5]].map(tim1).filter(Boolean); b = { v, f, k, M, z, t8, t6 }; } } return b; })();
    if (A1) {
      mauA = true; best = A1; const f0 = A1.f, L8 = t => t.reduce((s, m) => s + Math.abs(m[2]), 0); tl = A1.z; rong = A1.t8.length !== A1.t6.length ? A1.t8.length > A1.t6.length : L8(A1.t8) <= L8(A1.t6); nhom = mau(rong ? 8 : 6, rong ? 4 : 3); bk = 9;
      const M = A1.M.concat(rong ? A1.t8 : A1.t6, GOC.map(g => [...g, 0, 0])), co = (x, y) => { const a = (x - 825) / 825, b = (y - 1200) / 1200; return [1, a, b, a * a, a * b, b * b, a * a * a, a * a * b, a * b * b, b * b * b]; }, PH = [.001, .001, .001, .02, .02, .02, .1, .1, .1, .1]; let P, W1 = M.map(() => 1);
      for (let l = 0; l < 4; l++) { const n = 10, A = Array.from({ length: n }, (_, i) => { const r = new Float64Array(n + 2); r[i] = PH[i]; return r; }); M.forEach(([x, y, u, v], q) => { const c = co(x, y); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] += W1[q] * c[i] * c[j]; A[i][n] += W1[q] * c[i] * u; A[i][n + 1] += W1[q] * c[i] * v; } });
        for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]]; for (let r = 0; r < n; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < n + 2; k++) A[r][k] -= f * A[c][k]; } } P = [0, 1].map(z => A.map((r, i) => r[n + z] / r[i]));
        W1 = M.map(([x, y, u, v]) => { const c = co(x, y), a = P.map(p => p.reduce((s, t, i) => s + t * c[i], 0)); return 1 / (1 + (Math.hypot(a[0] - u, a[1] - v) / tl / 7) ** 4); }); }
      const G = (x, y) => { const [u, v] = f0(x, y), c = co(x, y); return [u + P[0].reduce((s, t, i) => s + t * c[i], 0), v + P[1].reduce((s, t, i) => s + t * c[i], 0)]; };
      // từng khối ô tròn dịch nhẹ cho khớp viền in
      const KH = {}, VONG = day(12, 0, Math.PI / 6).map(a => [Math.cos(a), Math.sin(a)]); for (const n of nhom) { n.kh = /[sm]/.test(n.k[0]) ? n.k[0] : n.k[0] === '1' ? '1' + ((n.k.slice(2) - 1) / 10 | 0) : n.k[0] + n.k[2]; (KH[n.kh] ??= []).push(...n.o); }
      const D = {}; for (const k in KH) { const V = [], N = []; for (const [x, y] of KH[k]) for (const [c, d] of VONG) { V.push(G(x + 13 * c, y + 13 * d)); N.push(G(x + 17.5 * c, y + 17.5 * d)); } const diemK = (dx, dy) => { let s = 0; for (let i = 0; i < V.length; i++) s += Math.min(.6, toi(V[i][0] + dx, V[i][1] + dy)) - Math.min(.6, toi(N[i][0] + dx, N[i][1] + dy)); return s / V.length; }; let b = { v: -9, x: 0, y: 0 }; for (const [buoc, tam] of [[2.5, 4], [.8, 2]]) { const x0 = b.x, y0 = b.y; for (let y = -tam; y <= tam; y++) for (let x = -tam; x <= tam; x++) { const dx = x0 + x * buoc * tl, dy = y0 + y * buoc * tl, v = diemK(dx, dy) - .002 * Math.hypot(dx, dy) / tl; if (v > b.v) b = { v, x: dx, y: dy }; } } D[k] = [b.x, b.y]; }
      F = (x, y, k) => { const [u, v] = G(x, y), d = k && D[k]; return d ? [u + d[0], v + d[1]] : [u, v]; }; F.tong = 1; F.v = A1.v;
    } else if (best && best.v >= .7) {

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
      let tot = null, hai = null; const UV = [];
      // chụp xiên bằng điện thoại thì 4 góc không còn là hình bình hành: chưa khớp mới nới rộng
      for (const xien of [0, 1]) { if (xien && tot && tot.v >= .2) break; for (const p of G[0]) for (const q of G[1]) for (const r of G[2]) for (const s of G[3]) {
        const c = [p, q, r, s]; if (c.filter(x => x[2]).length > (xien ? 0 : 1)) continue;
        if (Math.hypot(p[0] + r[0] - q[0] - s[0], p[1] + r[1] - q[1] - s[1]) > (xien ? .16 : .03) * S) continue;
        const n = Math.hypot(q[0] - p[0], q[1] - p[1]), d = Math.hypot(s[0] - p[0], s[1] - p[1]), t = Math.min(n, d) / Math.max(n, d); if (t < (xien ? .56 : .64) || t > (xien ? .84 : .75) || Math.max(n, d) < .6 * Math.max(w, h)) continue;
        for (let k = 0; k < 4; k++) { if ((k % 2 ? n / d : d / n) < 1) continue; const f = phep(GOCB, [0, 1, 2, 3].map(i => c[(i + k) % 4])); if (!f) continue; const v = vien(f, LAY, 0, 0); UV.push({ v, f, k }); if (!tot || v > tot.v) tot = { v, f, k }; }
      } }
      if (nhanh && (!tot || tot.v < .1)) return { loi: 'Chưa rõ', v: tot && tot.v };
      if (!nhanh && UV.length && tot.v < .2) { // phiếu cong: 4 góc đúng nhưng bên trong lệch, so từng hướng sau khi cho mỗi khối dịch rộng
        const V6 = VONG.filter((_, i) => i % 2 === 0), NG = ngoaiB(N), KT = ['s', '10', '12', '13', '24', '30', '35'].map(k => { const L = N.filter(n => n.kh === k).flatMap(n => n.o).filter((_, i) => i % 2 === 0), G = NG[k].filter((_, i) => i % 2 === 0); return [...L.map(q => [q[0], q[1], 1 / L.length]), ...G.map(q => [q[0], q[1], -.5 / G.length])]; }); let t2 = null; const HG = {};
        const dem = {}; for (const u of UV.sort((x, y) => y.v - x.v)) { if ((dem[u.k] = (dem[u.k] || 0) + 1) > 3) continue; const p0 = u.f(825, 1200), p1 = u.f(835, 1200), z = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / 10; let s = 0;
          for (const L of KT) { const Q = L.map(([x, y, w]) => [...u.f(x, y), w]); let m = -1; for (let dy = -78; dy <= 78; dy += 6) for (let dx = -78; dx <= 78; dx += 6) { let v = 0; for (const [a, b, w] of Q) for (const [c, d] of V6) v += w * (Math.min(.6, toi(a + (14 * c + dx) * z, b + (14 * d + dy) * z)) - Math.min(.6, toi(a + (18.5 * c + dx) * z, b + (18.5 * d + dy) * z))); m = Math.max(m, v / 6); } s += m / KT.length; }
          if (!HG[u.k] || s > HG[u.k].v) HG[u.k] = { ...u, v: s }; if (!t2 || s > t2.v) t2 = HG[u.k]; }
        if (t2.v > .07) { tot = t2; hai = Object.values(HG).find(h => h.k !== t2.k && h.v > .6 * t2.v); } }
      if (!tot || tot.v < .02) return { loi: 'Không nhận ra mẫu phiếu', v: tot && tot.v };
      nhom = N; const giai = tot => { let F, tl; const f0 = tot.f, p0 = f0(825, 1200), p1 = f0(835, 1200); tl = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / 10;
      const D = {}, DV = {}; // mỗi khối dịch nhẹ cho khớp viền in
      for (const k of Object.keys(KHOIB)) { const L = N.filter(n => n.kh === k).flatMap(n => n.o); let b = { v: -1, x: 0, y: 0 }; for (const [buoc, tam] of [[2, 4], [.7, 2]]) { const x0 = b.x, y0 = b.y; for (let y = -tam; y <= tam; y++) for (let x = -tam; x <= tam; x++) { const dx = x0 + x * buoc * tl, dy = y0 + y * buoc * tl, v = vien(f0, L, dx, dy) - .0004 * Math.hypot(dx, dy); if (v > b.v) b = { v, x: dx, y: dy }; } } D[k] = [b.x, b.y]; DV[k] = b.v; }
      F = (x, y, k) => { const [u, v] = f0(x, y); return [u + D[k][0], v + D[k][1]]; };
      // giấy bị kéo lệch khi quét: phiếu cong, 4 góc đúng mà bên trong trượt cả ô. Dò rộng từng khối rồi nắn theo mặt cong
      const KS = Object.keys(KHOIB), vs = KS.map(k => DV[k]).sort((x, y) => x - y), giua = vs[vs.length >> 1];
      const canCong = vs[0] < .8 * giua || KS.some(k => Math.hypot(...D[k]) > 7 * tl); if (canCong && nhanh) kho = true;
      if (canCong && !nhanh) {
        const LK = {}, TAM = {}, NG = ngoaiB(N), V6 = VONG.filter((_, i) => i % 2 === 0); for (const k of KS) { const L = LK[k] = N.filter(n => n.kh === k).flatMap(n => n.o); TAM[k] = [L.reduce((s, o) => s + o[0], 0) / L.length, L.reduce((s, o) => s + o[1], 0) / L.length]; }
        const co = (x, y) => { const a = (x - 825) / 825, b = (y - 1200) / 1200; return [1, a, b, a * a, a * b, b * b, a * a * a, a * a * b, a * b * b, b * b * b]; }, PH = [.001, .001, .001, .01, .01, .01, .03, .03, .03, .03];
        let P = [new Array(10).fill(0), new Array(10).fill(0)]; const cong = (x, y) => { const c = co(x, y); return P.map(p => p.reduce((s, v, i) => s + v * c[i], 0)); }, G2 = (x, y) => { const [u, v] = f0(x, y), [a, b] = cong(x, y); return [u + a, v + b]; };
        const v6 = (L, dx, dy) => { let s = 0; for (const [x, y] of L) { const [u, v] = G2(x, y); for (const [c, d] of V6) s += Math.min(.6, toi(u + (14 * c + dx) * tl, v + (14 * d + dy) * tl)) - Math.min(.6, toi(u + (18.5 * c + dx) * tl, v + (18.5 * d + dy) * tl)); } return s / L.length / 6; };
        const vk = (k, dx, dy) => v6(LK[k], dx, dy) - .5 * Math.max(0, v6(NG[k], dx, dy)); const khop = M => { const n = 10, A = Array.from({ length: n }, (_, i) => { const r = new Float64Array(n + 2); r[i] = PH[i]; return r; }); for (const [x, y, u, v, w] of M) { const c = co(x, y); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] += w * c[i] * c[j]; A[i][n] += w * c[i] * u; A[i][n + 1] += w * c[i] * v; } }
          for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]]; for (let r = 0; r < n; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < n + 2; k++) A[r][k] -= f * A[c][k]; } } P = [0, 1].map(z => A.map((r, i) => r[n + z] / r[i])); };
        const MM = {}, NEO = GOCB.map(([x, y]) => [x, y, 0, 0, 2]), KHONG = () => [new Array(10).fill(0), new Array(10).fill(0)];
        const do1 = vong => { let mx = 0; for (const k of KS) { let b = { v: -9, x: 0, y: 0 }; for (const [buoc, tam] of vong ? [[2, 3], [.7, 2]] : [[3, 4], [1, 2], [.5, 1]]) { const x0 = b.x, y0 = b.y; for (let y = -tam; y <= tam; y++) for (let x = -tam; x <= tam; x++) { const dx = x0 + x * buoc, dy = y0 + y * buoc, v = vk(k, dx, dy) - .0003 * Math.hypot(dx, dy); if (v > b.v) b = { v, x: dx, y: dy }; } }
            const [a, c] = cong(...TAM[k]); MM[k] = [...TAM[k], a + b.x * tl, c + b.y * tl, b.v, b.x, b.y]; mx = Math.max(mx, b.v); }
          let W = KS.map(k => { const m = MM[k]; return [m[0], m[1], m[2], m[3], Math.max(.01, m[4] / mx) ** 4]; });
          for (let l = 0; l < 4; l++) { khop(NEO.concat(W)); W = W.map((m, i) => { const [a, b] = cong(m[0], m[1]), e = Math.hypot(a - m[2], b - m[3]) / tl; return [m[0], m[1], m[2], m[3], Math.max(.01, MM[KS[i]][4] / mx) ** 4 / (1 + (e / 6) ** 4)]; }); } };
        // mỗi khối giữ vài vị trí khớp được (đúng chỗ, lệch một hàng, lệch một cột), rồi chọn bộ vị trí mà cả tờ cong đều nhất
        const kemK = () => { const m = Math.max(...KS.map(q => MM[q][4])); return KS.some(k => MM[k][4] < .55 * m); }; let hay = null;
        for (const R of [16, 26]) { // dò gần trước, chưa ổn mới dò rộng
        const DINH = {}, SUM = new Float32Array((2 * R + 1) ** 2); let mxd = 0; const truocDo = hay; hay = null; NEO.forEach(q => q[4] = R > 16 ? .3 : 2);
        for (const k of KS) { const B = 3, w2 = 2 * R + 1, S0 = new Float32Array(w2 * w2); for (let y = 0; y < w2; y++) for (let x = 0; x < w2; x++) S0[y * w2 + x] = vk(k, (x - R) * B, (y - R) * B); const L = [];
          for (let y = 0; y < w2; y++) for (let x = 0; x < w2; x++) { const v = S0[y * w2 + x]; if (v > 0) SUM[y * w2 + x] += v; let t = 1; for (let b = -2; b <= 2 && t; b++) for (let a = -2; a <= 2; a++) if (x + a >= 0 && x + a < w2 && y + b >= 0 && y + b < w2 && S0[(y + b) * w2 + x + a] > v) { t = 0; break; } if (t) L.push([(x - R) * B, (y - R) * B, v]); }
          L.sort((a, b) => b[2] - a[2]); DINH[k] = L.slice(0, 14); mxd = Math.max(mxd, L[0][2]); }
        const dau = [KHONG()]; { P = KHONG(); khop(NEO.concat(KS.map(k => [...TAM[k], DINH[k][0][0] * tl, DINH[k][0][1] * tl, 1]))); dau.push(P); for (const g of [['s', 'm'], ['10', '11', '12', '13'], ['30', '31', '32', '33', '34', '35'], ['13', '26', '27', '35', 'm'], ['10', '20', '21', '30']]) { P = KHONG(); khop(NEO.concat(g.map(k => [...TAM[k], DINH[k][0][0] * tl, DINH[k][0][1] * tl, 1]))); dau.push(P); } }
        if (R > 16) { const w = 2 * R + 1, L = []; for (let y = 2; y < w - 2; y++) for (let x = 2; x < w - 2; x++) { let v = 0; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) v += SUM[(y + b) * w + x + a]; L.push([v, (x - R) * 3, (y - R) * 3]); } L.sort((a, b) => b[0] - a[0]); const T = []; for (const t of L) { if (T.length > 6) break; if (T.every(q => Math.hypot(q[1] - t[1], q[2] - t[2]) > 12)) T.push(t); } for (const t of T) { P = KHONG(); P[0][0] = t[1] * tl; P[1][0] = t[2] * tl; dau.push(P); } }
        for (const p0 of dau) { P = p0; let truoc = '';
          for (let l = 0; l < 8; l++) { const ch = KS.map(k => { const [a, b] = cong(...TAM[k]); let t = null, m = -1e9; DINH[k].forEach((d, i) => { const s = d[2] / mxd - .5 * (Math.hypot(d[0] - a / tl, d[1] - b / tl) / 16) ** 2; if (s > m) { m = s; t = i; } }); return t; }); if (ch.join() === truoc) break; truoc = ch.join(); khop(NEO.concat(KS.map((k, i) => { const d = DINH[k][ch[i]]; return [...TAM[k], d[0] * tl, d[1] * tl, Math.max(.05, d[2] / mxd) ** 2]; }))); }
          if (hay?.ds.has(truoc)) continue; do1(0); let s = 0; for (const k of KS) s += MM[k][4] - .02 * Math.min(4, (Math.hypot(MM[k][5], MM[k][6]) / 6) ** 2); const ds = hay?.ds || new Set(); ds.add(truoc); if (!hay || s > hay.s) hay = { s, P, ds }; else hay.ds = ds; }
        if (truocDo && truocDo.s > hay.s) { hay = truocDo; NEO.forEach(q => q[4] = 2); } P = hay.P; do1(1); do1(1); if (!kemK()) break; }
        let TH = null;
        if (kemK()) { // máy kéo giấy bị khựng, phiếu giãn hoặc xô không đều: nắn từng dải theo chiều kéo giấy, lan từ chỗ đã khớp sang chỗ chưa khớp
          const [ax, ay] = f0(800, 1200), [bx, by] = f0(850, 1200), ng = Math.abs(by - ay) > Math.abs(bx - ax), ax0 = ng ? 0 : 1, DAI = ng ? 1650 : 2340, K = 18, NN = 10 + 2 * (K + 1), DL = [];
          for (const k of KS) { const G = {}; for (const n of N.filter(n => n.kh === k)) n.o.forEach((o, i) => { const [g, a, b] = KHOIB[k], w = [o[0] - g[0], o[1] - g[1]], de = a[0] * b[1] - a[1] * b[0], ci = Math.round((w[0] * b[1] - w[1] * b[0]) / de), ri = Math.round((a[0] * w[1] - a[1] * w[0]) / de); (G[ng ? ci : ri] ??= []).push(o); }); for (const g of Object.values(G)) if (g.length > 1) DL.push({ k, o: g, x: g.reduce((s, o) => s + o[0], 0) / g.length, y: g.reduce((s, o) => s + o[1], 0) / g.length }); }
          const CO = (x, y) => { const c = co(x, y), t = Math.min(K - 1e-6, Math.max(0, (ng ? x : y) / DAI * K)), j = t | 0, e = t - j, z = ng ? (y - 1200) / 1200 : (x - 825) / 825, r = new Float64Array(NN); r.set(c); r[10 + 2 * j] = 1 - e; r[12 + 2 * j] = e; r[11 + 2 * j] = (1 - e) * z; r[13 + 2 * j] = e * z; return r; };
          let Q = P.map(p => { const r = new Float64Array(NN); r.set(p); return r; });
          const cg = (x, y) => { const c = CO(x, y); return Q.map(q => { let s = 0; for (let i = 0; i < NN; i++) if (c[i]) s += q[i] * c[i]; return s; }); }, G3 = (x, y) => { const [u, v] = f0(x, y), [a, b] = cg(x, y); return [u + a, v + b]; };
          const giaiQ = M => { const A = Array.from({ length: NN }, (_, i) => { const r = new Float64Array(NN + 2); r[i] = i < 10 ? PH[i] : .02; return r; });
            for (let z = 0; z < 2; z++) for (let j = 1; j < K; j++) { const I = [8 + 2 * j + z, 10 + 2 * j + z, 12 + 2 * j + z], w = [1, -2, 1], l = .25; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) A[I[a]][I[b]] += l * w[a] * w[b]; }
            for (const [x, y, u, v, w] of M) { const c = CO(x, y); for (let i = 0; i < NN; i++) { if (!c[i]) continue; for (let j = 0; j < NN; j++) A[i][j] += w * c[i] * c[j]; A[i][NN] += w * c[i] * u; A[i][NN + 1] += w * c[i] * v; } }
            for (let c = 0; c < NN; c++) { let p = c; for (let r = c + 1; r < NN; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]]; for (let r = 0; r < NN; r++) if (r !== c) { const f = A[r][c] / A[c][c]; if (f) for (let k = c; k < NN + 2; k++) A[r][k] -= f * A[c][k]; } } return [0, 1].map(z => Float64Array.from(A, (r, i) => r[NN + z] / r[i])); };
          const vong = L => { const V = [], R = []; for (const [x, y] of L) for (const [c, d] of V6) { V.push(G3(x + 14 * c, y + 14 * d)); R.push(G3(x + 18.5 * c, y + 18.5 * d)); } return (dx, dy) => { let s = 0; for (let i = 0; i < V.length; i++) s += Math.min(.6, toi(V[i][0] + dx, V[i][1] + dy)) - Math.min(.6, toi(R[i][0] + dx, R[i][1] + dy)); return s / V.length; }; };
          const moc = Math.max(...KS.map(k => MM[k][4]));
          for (let l = 0; l < 14; l++) { const M = NEO.map(q => [...q.slice(0, 4), .5]);
            for (const d of DL) { const f = vong(d.o); let b = { v: -9, x: 0, y: 0 }; for (const [buoc, tam] of l < 10 ? [[3, 4], [1, 2]] : [[1.5, 3], [.5, 2]]) { const x0 = b.x, y0 = b.y; for (let y = -tam; y <= tam; y++) for (let x = -tam; x <= tam; x++) { const dx = (x0 + x * buoc), dy = (y0 + y * buoc), v = f(dx * tl, dy * tl) - .0006 * Math.hypot(dx, dy); if (v > b.v) b = { v, x: dx, y: dy }; } }
              const [a, c] = cg(d.x, d.y); d.v = b.v; d.r = [b.x * tl, b.y * tl]; M.push([d.x, d.y, a + b.x * tl, c + b.y * tl, Math.max(.004, Math.min(1, (b.v - .1 * moc) / moc)) ** 2]); }
            Q = giaiQ(M); }
          let sm = 0; const kem = []; for (const k of KS) { const v = Math.max(0, vong(LK[k])(0, 0)); if (v < .45 * moc) kem.push(k); sm += v - .5 * Math.max(0, vong(NG[k])(0, 0)); } TH = { sm, G3, kem };
        }
        const DU = {}; let tong = 0; for (const k of KS) { const [a, b] = cong(MM[k][0], MM[k][1]), u = MM[k][2] - a, v = MM[k][3] - b; DU[k] = Math.hypot(u, v) < 8 * tl ? [u, v] : [0, 0]; tong += v6(LK[k], DU[k][0] / tl, DU[k][1] / tl); }
        if (TH && TH.sm > tong) { F = TH.G3; F.cong = 2; F.kem = TH.kem; tong = TH.sm; } else if (tong > KS.reduce((s, k) => s + DV[k], 0)) { F = (x, y, k) => { const [u, v] = G2(x, y); return [u + DU[k][0], v + DU[k][1]]; }; F.cong = 1; }
        F.tong = Math.max(tong, KS.reduce((s, k) => s + DV[k], 0));
      } else F.tong = KS.reduce((s, k) => s + DV[k], 0);
      F.D = D; F.v = tot.v; return { F, tl, tot }; };
      if (tot.v < .11) return { loi: 'Không nhận ra mẫu phiếu', v: tot.v }; bk = 9.5; let kho = false, kq1 = giai(tot); if (kho) return { loi: 'Chưa rõ', v: tot.v }; if (hai) { const b = giai(hai); if (b.F.tong > kq1.F.tong) kq1 = b; } F = kq1.F; tl = kq1.tl; best = kq1.tot;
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
    return { ...(mauA ? { mau: 'A', rong, F: (x, y) => F(x, y) } : {}), sbd: noi('s', rong ? 8 : 6), ma: noi('m', rong ? 4 : 3), a1, a2, a3, nghi: [...new Set(nghi.map(k => k.split('#')[0]))], cham, xoay: best.k, cong: F.cong || 0, tong: F.tong || 0, kem: [...new Set((F.kem || []).map(k => k[0]))].filter(k => /[123]/.test(k)).join(''), D: F.D, v: F.v, nen, F1, ng, tho: Object.fromEntries(nhom.map(n => [n.k, n.o.map(o => +o[3].toFixed(2))])), vt: Object.fromEntries(nhom.map(n => [n.k, n.o.map(o => [Math.round(o[4]), Math.round(o[5])])])) };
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
