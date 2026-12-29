// Bài làm tự luận: in giấy làm bài, tờ mã QR kẹp bài; đọc file scan bài đã chấm (nhận QR, tự xoay, đọc số thứ tự viết tay)
(function (root) {
  const MM = 1240 / 210, W = 210, CAT = 68, FONT = '"Be Vietnam Pro",system-ui,sans-serif';
  // vị trí tính bằng mm trên tờ A4: ô mốc, ô số thứ tự liền, ô tờ số
  const QR = { x: 181, y: 74, c: 16 }, OD = { x: 14, y: 75, w: 30, h: 13 }, OS = { x: 135, y: 75, w: 23, h: 13 }, OT = { x: 162, y: 75, w: 12, h: 13 }, KY = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  // ô vuông đen định vị: 4 góc và 1 ô kèm. Ô kèm nằm cạnh góc phải là mặt trước, cạnh góc trái là mặt sau
  const VC = 6, V4 = { tl: [9, 77], tr: [201, 77], bl: [9, 287], br: [201, 287] }, KEM = { truoc: ['tr', [189, 77]], sau: ['tl', [21, 77]] };
  const veVuong = (g, l) => { g.fillStyle = '#000'; for (const [x, y] of [...Object.values(V4), KEM[l][1]]) g.fillRect(x - VC / 2, y - VC / 2, VC, VC); };
  const ma = () => [...crypto.getRandomValues(new Uint8Array(10))].map(v => KY[v & 31]).join('');
  function veQr(g, t, x, y, c) { const q = qrcode(0, 'Q'); q.addData(t, 'Alphanumeric'); q.make(); const n = q.getModuleCount(), b = c / n; g.fillStyle = '#fff'; g.fillRect(x - 3 * b, y - 3 * b, c + 6 * b, c + 6 * b); g.fillStyle = '#000'; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (q.isDark(i, j)) g.fillRect(x + j * b, y + i * b, b + .02, b + .02); }
  const but = g => (s, x, y, c = 3.6, d = 400, al = 'left', m = '#000') => { g.font = `${d} ${c}px ${FONT}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = m; g.fillText(s, x, y); return g.measureText(s).width; };
  function to(tl, ve) { const c = document.createElement('canvas'); c.width = 210 * tl; c.height = 297 * tl; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.scale(tl, tl); ve(g, but(g)); return c; }
  // tờ kẹp bài: chỉ có mã phách, môn, khối; không phòng, không số bài, không ngày giờ
  const toQr = o => to(9, (g, T) => { T(o.ky || '', W / 2, 26, 5, 600, 'center'); T(o.mon, W / 2, 40, 9, 800, 'center'); T(o.ma, W / 2, 78, 44, 800, 'center'); veQr(g, 'SG' + o.q, 70, 112, 70); T('Đặt tờ này trên cùng xấp bài, bên trong bìa A3.', W / 2, 202, 5.2, 600, 'center'); T('Chấm xong để nguyên trong bìa. Khi quét, bỏ bìa ra và quét tờ này trước, bài làm ngay sau.', W / 2, 211, 4, 400, 'center'); g.lineWidth = .3; T('Giám khảo 1', 62, 232, 4.4, 600, 'center'); T('Giám khảo 2', 148, 232, 4.4, 600, 'center'); T('(ký, ghi họ tên)', 62, 238, 3.4, 400, 'center'); T('(ký, ghi họ tên)', 148, 238, 3.4, 400, 'center'); });
  const dongKe = (g, y0) => { g.strokeStyle = '#c4c4d0'; g.lineWidth = .18; for (let y = y0; y <= 282; y += 8) { g.beginPath(); g.moveTo(14, y); g.lineTo(198, y); g.stroke(); } };
  const truoc = o => to(9, (g, T) => {
    const net = (n, x, y, x2) => { const w = T(n, x, y, 3.8, 600); g.save(); g.setLineDash([.4, .8]); g.lineWidth = .25; g.beginPath(); g.moveTo(x + w + 1.5, y + 2); g.lineTo(x2, y + 2); g.stroke(); g.restore(); };
    g.strokeStyle = '#000'; T((o.truong || '').toUpperCase(), 14, 10, 4, 700); T('GIẤY LÀM BÀI TỰ LUẬN', 14, 19, 6.4, 800); net('Kỳ kiểm tra:', 14, 27, 140);
    g.lineWidth = .45; for (const [x, w, t] of [[146, 28, 'Mã phách'], [174, 24, 'Số thứ tự']]) { g.strokeRect(x, 7, w, 13); T(t, x + w / 2, 23, 3, 600, 'center'); } T('Người làm phách ghi, giống phần dưới', 172, 27.2, 2.6, 400, 'center', '#555');
    net('Họ và tên:', 14, 36, 128); net('Lớp:', 132, 36, 198); net('Số báo danh:', 14, 45, 84); net('Phòng thi:', 88, 45, 128); net('Môn:', 132, 45, 198); net('Giám thị 1:', 14, 54, 104); net('Giám thị 2:', 108, 54, 198);
    T('Làm nhiều tờ thì tờ nào cũng ghi đủ phần này. Không ghi tên hay đánh dấu ở phần dưới.', W / 2, 62, 3.4, 400, 'center');
    g.save(); g.setLineDash([2.4, 1.6]); g.lineWidth = .35; g.beginPath(); g.moveTo(0, CAT); g.lineTo(W, CAT); g.stroke(); g.restore(); g.fillStyle = '#fff'; g.fillRect(78, CAT - 2.5, 54, 5); T('Cắt phách theo đường này', W / 2, CAT, 3.4, 600, 'center');
    g.lineWidth = .3; for (const [x, w, t] of [[14, 30, 'Điểm số'], [44, 28, 'Điểm chữ'], [72, 34, 'Giám khảo ký']]) { g.strokeRect(x, 75, w, 13); T(t, x + w / 2, 91, 3, 600, 'center'); }
    g.lineWidth = .45; g.strokeRect(108, 75, 23, 13); for (const b of [OS, OT]) g.strokeRect(b.x, b.y, b.w, b.h); T('Mã phách', 119.5, 91, 3, 600, 'center'); T('Số thứ tự', OS.x + OS.w / 2, 91, 3, 600, 'center'); T('Tờ số', OT.x + OT.w / 2, 91, 3, 600, 'center'); T('Người làm phách ghi', 133, 95.3, 2.6, 400, 'center', '#555'); T('Học sinh ghi 1, 2, 3', OT.x + OT.w / 2, 95.3, 2.6, 400, 'center', '#555'); veVuong(g, 'truoc'); dongKe(g, 105);
  });
  const sau = () => to(9, (g, T) => { g.fillStyle = '#efeff3'; g.fillRect(0, 0, W, CAT - 1); T('Phần này sẽ bị cắt khi làm phách, học sinh không viết vào đây', W / 2, 34, 4.4, 600, 'center', '#666'); veVuong(g, 'sau'); dongKe(g, 97); });

  // ---- đọc trang scan ----
  const vung = (g, x, y, w, h) => { const d = g.getImageData(x | 0, y | 0, w | 0, h | 0), r = jsQR(d.data, d.width, d.height, { inversionAttempts: 'dontInvert' }); if (!r) return null; const p = v => ({ x: v.x + (x | 0), y: v.y + (y | 0) }), l = r.location; return { t: r.data, a: p(l.topLeftCorner), b: p(l.topRightCorner), d: p(l.bottomLeftCorner) }; };
  const cuaTa = r => r && /^SG[A-Z2-9]{10}$/.test(r.t);
  function timQr(g, w, h) { // góc trên phải (đúng chiều), góc dưới trái (đưa cạnh đáy vào trước), rồi cả trang
    for (const [x, y, a, b] of [[.62, 0, .38, .42], [0, .58, .38, .42], [.55, 0, .45, .6], [0, .4, .45, .6], [.15, .2, .7, .6], [0, 0, 1, 1]]) { const r = vung(g, x * w, y * h, a * w, b * h); if (cuaTa(r)) return r; }
    const c = document.createElement('canvas'), q = .6; c.width = w * q; c.height = h * q; const k = c.getContext('2d', { willReadFrequently: true }); k.drawImage(g.canvas, 0, 0, c.width, c.height); const r = vung(k, 0, 0, c.width, c.height); if (!cuaTa(r)) return null; for (const v of [r.a, r.b, r.d]) { v.x /= q; v.y /= q; } return r;
  }
  function timVuong(g, w, h) { // tìm các ô vuông đặc, rồi khớp với khuôn giấy ở mọi chiều xoay
    const q = 2, W2 = w / q | 0, H2 = h / q | 0, k = document.createElement('canvas'); k.width = W2; k.height = H2; const e = k.getContext('2d', { willReadFrequently: true }); e.imageSmoothingQuality = 'high'; e.drawImage(g.canvas, 0, 0, W2, H2); const D = e.getImageData(0, 0, W2, H2).data, N = new Uint8Array(W2 * H2), C = [], u0 = Math.min(W2, H2) / 210, S = VC * u0;
    for (let i = 0; i < N.length; i++) N[i] = D[i * 4] * .3 + D[i * 4 + 1] * .59 + D[i * 4 + 2] * .11 < 125 ? 1 : 0;
    const Q = []; for (let s = 0; s < N.length; s++) if (N[s] === 1) { let n = 0, sx = 0, sy = 0, x0 = W2, x1 = 0, y0 = H2, y1 = 0; Q.length = 0; Q.push(s); N[s] = 2; while (Q.length) { const o = Q.pop(), x = o % W2, y = o / W2 | 0; n++; sx += x; sy += y; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (x && N[o - 1] === 1) { N[o - 1] = 2; Q.push(o - 1); } if (x < W2 - 1 && N[o + 1] === 1) { N[o + 1] = 2; Q.push(o + 1); } if (y && N[o - W2] === 1) { N[o - W2] = 2; Q.push(o - W2); } if (y < H2 - 1 && N[o + W2] === 1) { N[o + W2] = 2; Q.push(o + W2); } } const a = x1 - x0 + 1, b = y1 - y0 + 1; if (Math.min(a, b) > S * .65 && Math.max(a, b) < S * 1.5 && n > a * b * .78) C.push([(sx / n + .5) * q, (sy / n + .5) * q]); }
    let T = null; const u = u0 * q; for (const l in KEM) { const [goc, kem] = KEM[l], G = V4[goc]; for (const p of C) for (const c of C) { if (p === c) continue; const dx = (c[0] - p[0]) / (kem[0] - G[0]), dy = (c[1] - p[1]) / (kem[0] - G[0]), s = Math.hypot(dx, dy); if (s < u * .8 || s > u * 1.35) continue; const F = (X, Y) => [p[0] + (X - G[0]) * dx - (Y - G[1]) * dy, p[1] + (X - G[0]) * dy + (Y - G[1]) * dx], K = [[G, p], [kem, c]]; let loi = 0; for (const t in V4) if (t !== goc) { const [x, y] = F(...V4[t]), z = C.map(v => [Math.hypot(v[0] - x, v[1] - y), v]).sort((a, b) => a[0] - b[0])[0]; if (z && z[0] < u * 9) { K.push([V4[t], z[1]]); loi += z[0]; } } if (K.length >= 4 && (!T || K.length > T.K.length || K.length === T.K.length && loi < T.loi)) T = { K, l, loi }; } }
    if (!T) return null; // nắn theo bình phương nhỏ nhất: x = a + bX + cY
    const giai = j => { const M = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]; for (const [m, v] of T.K) { const f = [1, m[0], m[1]]; for (let a = 0; a < 3; a++) { for (let b = 0; b < 3; b++) M[a][b] += f[a] * f[b]; M[a][3] += f[a] * v[j]; } } for (let a = 0; a < 3; a++) { let m = a; for (let b = a + 1; b < 3; b++) if (Math.abs(M[b][a]) > Math.abs(M[m][a])) m = b; [M[a], M[m]] = [M[m], M[a]]; for (let b = 0; b < 3; b++) if (b !== a) { const f = M[b][a] / M[a][a]; for (let d = a; d < 4; d++) M[b][d] -= f * M[a][d]; } } return M.map((r, a) => r[3] / r[a]); }, X = giai(0), Y = giai(1), at = (x, y) => ({ x: X[0] + X[1] * x + X[2] * y, y: Y[0] + Y[1] * x + Y[2] * y }), F0 = V4.tl, lech = Math.max(...T.K.map(([m, v]) => { const z = at(...m); return Math.hypot(z.x - v[0], z.y - v[1]); })); if (lech > u * 2.5) return null;
    // trả về cùng dạng với mã QR: ba điểm mốc của một ô vuông cạnh QR.c
    return { t: T.l === 'truoc' ? 'SGT1' : 'SGT2', v: [...Object.values(V4), KEM[T.l][1]].map(m => at(...m)), a: at(QR.x, QR.y), b: at(QR.x + QR.c, QR.y), d: at(QR.x, QR.y + QR.c) };
  }
  // lấy nét mực trong lòng một ô: ảnh xám đã nắn, từng mảng mực liền nhau
  function muc(g, r, b) {
    const n = 5, m = 1.1, w = Math.round((b.w - 2 * m) * n), h = Math.round((b.h - 2 * m) * n), ux = [(r.b.x - r.a.x) / QR.c, (r.b.y - r.a.y) / QR.c], uy = [(r.d.x - r.a.x) / QR.c, (r.d.y - r.a.y) / QR.c], P = (i, j) => { const X = b.x + m + (i + .5) / n - QR.x, Y = b.y + m + (j + .5) / n - QR.y; return [r.a.x + X * ux[0] + Y * uy[0], r.a.y + X * ux[1] + Y * uy[1]]; };
    const H = [P(0, 0), P(w, 0), P(0, h), P(w, h)], x0 = Math.floor(Math.min(...H.map(v => v[0]))) - 2, y0 = Math.floor(Math.min(...H.map(v => v[1]))) - 2, cw = Math.ceil(Math.max(...H.map(v => v[0]))) - x0 + 3, ch = Math.ceil(Math.max(...H.map(v => v[1]))) - y0 + 3, D = g.getImageData(x0, y0, cw, ch).data, A = new Float32Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const [x, y] = P(i, j), u = Math.min(cw - 2, Math.max(0, x - x0)), v = Math.min(ch - 2, Math.max(0, y - y0)), a = u | 0, c = v | 0, e = u - a, f = v - c, L = (s, t) => { const o = ((c + t) * cw + a + s) * 4; return D[o] * .3 + D[o + 1] * .59 + D[o + 2] * .11; }; A[j * w + i] = (L(0, 0) * (1 - e) + L(1, 0) * e) * (1 - f) + (L(0, 1) * (1 - e) + L(1, 1) * e) * f; }
    const S = Float32Array.from(A).sort(), nen = S[S.length * .8 | 0], toi = S[S.length * .005 | 0], ng = nen - Math.max(28, (nen - toi) * .35), nhan = new Int32Array(w * h).fill(-1), K = [];
    for (let s = 0; s < A.length; s++) if (A[s] < ng && nhan[s] < 0) { const q = [s], k = { id: K.length, n: 0, x0: w, x1: 0, y0: h, y1: 0 }; nhan[s] = K.length; while (q.length) { const o = q.pop(), i = o % w, j = o / w | 0; k.n++; k.x0 = Math.min(k.x0, i); k.x1 = Math.max(k.x1, i); k.y0 = Math.min(k.y0, j); k.y1 = Math.max(k.y1, j); for (let a = -1; a < 2; a++) for (let c = -1; c < 2; c++) { const I = i + a, J = j + c, t = J * w + I; if (I >= 0 && J >= 0 && I < w && J < h && nhan[t] < 0 && A[t] < ng) { nhan[t] = K.length; q.push(t); } } } K.push(k); }
    const G = K.filter(k => k.n >= 10 && !(k.x1 < 3 || k.x0 > w - 4 || k.y1 < 3 || k.y0 > h - 4)); return { A, w, h, nen, ng, nhan, G, co: G.some(k => k.y1 - k.y0 > h * .14), ban: G.some(k => k.n >= 14) };
  }
  // nhận một chữ số từ các mảng mực L, chỉ lấy cột từ c0 tới c1: phóng về cỡ chữ mà bộ đọc đã học
  function mot(M, L, c0 = 0, c1 = 1e9) {
    const { A, w, h, nen, nhan } = M, giu = new Set(L.map(k => k.id)); let X0 = w, X1 = 0, Y0 = h, Y1 = 0; for (let y = 0; y < h; y++) for (let x = Math.max(0, c0); x < Math.min(w, c1 + 1); x++) if (giu.has(nhan[y * w + x])) { if (x < X0) X0 = x; if (x > X1) X1 = x; if (y < Y0) Y0 = y; if (y > Y1) Y1 = y; } if (X1 < X0) return null;
    const q = Math.max((Y1 - Y0 + 1) / 14, (X1 - X0 + 1) / 12, 1.2), o = new Uint8Array(560), lay = (x, y) => { x = Math.round(x); y = Math.round(y); if (x < X0 - 2 || x > X1 + 2 || x < 0 || y < 0 || x >= w || y >= h || x < c0 || x > c1) return nen; const t = y * w + x; return nhan[t] >= 0 && !giu.has(nhan[t]) ? nen : A[t]; };
    for (let y = 0; y < 28; y++) for (let x = 0; x < 20; x++) { let s = 0; for (let a = 0; a < 3; a++) for (let c = 0; c < 3; c++) s += lay((X0 + X1) / 2 + (x - 10.5 + (a - 1) / 3) * q, (Y0 + Y1) / 2 + (y - 14.5 + (c - 1) / 3) * q); s /= 9; if ((y === 4 || y === 24) && x > 0 || (x === 1 && y > 3 && y < 25) || (x === 19 && y > 3 && y < 25)) s = nen * .3; o[y * 20 + x] = s; }
    return SO.chu(o);
  }
  // ô số thứ tự liền: tự tách một hay hai chữ số. Trả [hàng chục, hàng đơn vị], null là không có, 0 là có mực mà không rõ
  function oStt(g, r) {
    const M = muc(g, r, OS); if (!M.co) return [null, M.ban ? 0 : null, 0]; const cao = Math.max(...M.G.map(k => k.y1 - k.y0 + 1)); let N = M.G.map(k => ({ L: [k], x0: k.x0, x1: k.x1, y0: k.y0, y1: k.y1 }));
    const gop = (a, b) => { a.L.push(...b.L); a.x0 = Math.min(a.x0, b.x0); a.x1 = Math.max(a.x1, b.x1); a.y0 = Math.min(a.y0, b.y0); a.y1 = Math.max(a.y1, b.y1); N.splice(N.indexOf(b), 1); }, nho = a => a.y1 - a.y0 + 1 < cao * .42, cach = (a, b) => Math.max(a.x0, b.x0) - Math.min(a.x1, b.x1);
    for (let doi = 1; doi;) { doi = 0; N.sort((a, b) => a.x0 - b.x0); for (let i = 0; i + 1 < N.length; i++) { const a = N[i], b = N[i + 1]; if (-cach(a, b) > .3 * Math.min(a.x1 - a.x0 + 1, b.x1 - b.x0 + 1)) { gop(a, b); doi = 1; break; } } }
    for (const a of [...N]) if (N.length > 1 && nho(a) && N.includes(a)) { const b = N.filter(x => x !== a).sort((x, y) => cach(x, a) - cach(y, a))[0]; if (cach(a, b) < cao * .35) gop(b, a); else N.splice(N.indexOf(a), 1); }
    N.sort((a, b) => a.x0 - b.x0); let nghi = 0; while (N.length > 2) { nghi = 1; let v = 0; for (let i = 1; i + 1 < N.length; i++) if (cach(N[i], N[i + 1]) < cach(N[v], N[v + 1])) v = i; gop(N[v], N[v + 1]); }
    if (N.length === 2) return [mot(M, N[0].L), mot(M, N[1].L), nghi];
    const a = N[0], rg = a.x1 - a.x0 + 1, cc = a.y1 - a.y0 + 1; if (rg < cc * 1.02) return [null, mot(M, a.L), rg > cc * .85 ? 1 : 0];
    const id = new Set(a.L.map(k => k.id)); let v = 0, it = 1e9; for (let x = a.x0 + (rg * .28 | 0); x < a.x0 + rg * .72; x++) { let s = 0; for (let y = a.y0; y <= a.y1; y++) if (id.has(M.nhan[y * M.w + x])) s++; s += Math.abs(x - (a.x0 + a.x1) / 2) / rg; if (s < it) { it = s; v = x; } } return [mot(M, a.L, a.x0, v), mot(M, a.L, v + 1, a.x1), 1];
  }
  // ô tờ số: 1 đến 9, 0 là không ghi, -1 là có ghi mà khó đọc
  function oTo(g, r) { const M = muc(g, r, OT); if (!M.co) return M.ban ? -1 : 0; const p = mot(M, M.G), v = p.indexOf(Math.max(...p)); return v > 0 && p[v] > .75 ? v : -1; }
  // ---- ô Điểm số của giám khảo ----
  // chỉ giữ nét mực đỏ nên khung in đen không lẫn vào, chữ lố ra ngoài khung một chút vẫn lấy được; không có mực đỏ thì đọc như mực thường
  function mucDo(g, r, b) {
    const n = 5, le = 1.6, w = Math.round((b.w + le) * n), h = Math.round((b.h + 2 * le) * n), f = 1 / QR.c, ux = [(r.b.x - r.a.x) * f, (r.b.y - r.a.y) * f], uy = [(r.d.x - r.a.x) * f, (r.d.y - r.a.y) * f], W0 = g.canvas.width, H0 = g.canvas.height, P = (i, j) => { const X = b.x - le + (i + .5) / n - QR.x, Y = b.y - le + (j + .5) / n - QR.y; return [r.a.x + X * ux[0] + Y * uy[0], r.a.y + X * ux[1] + Y * uy[1]]; };
    const Q = [P(0, 0), P(w, 0), P(0, h), P(w, h)], x0 = Math.max(0, Math.floor(Math.min(...Q.map(v => v[0]))) - 2), y0 = Math.max(0, Math.floor(Math.min(...Q.map(v => v[1]))) - 2), cw = Math.min(W0 - x0, Math.ceil(Math.max(...Q.map(v => v[0]))) - x0 + 3), ch = Math.min(H0 - y0, Math.ceil(Math.max(...Q.map(v => v[1]))) - y0 + 3), D = g.getImageData(x0, y0, cw, ch).data, X = new Float32Array(w * h), C = new Uint8Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const [x, y] = P(i, j), u = Math.min(cw - 2, Math.max(0, x - x0)), v = Math.min(ch - 2, Math.max(0, y - y0)), a = u | 0, c = v | 0, e = u - a, q = v - c; let R = 0, G = 0, B = 0; for (const [s, t, k] of [[0, 0, (1 - e) * (1 - q)], [1, 0, e * (1 - q)], [0, 1, (1 - e) * q], [1, 1, e * q]]) { const o = ((c + t) * cw + a + s) * 4; R += D[o] * k; G += D[o + 1] * k; B += D[o + 2] * k; } X[j * w + i] = R * .15 + G * .5 + B * .35; C[j * w + i] = R - (G + B) / 2 > 34 ? 1 : 0; }
    let n1 = 0; for (const v of C) n1 += v; if (n1 < 30) return null;
    const S = Float32Array.from(X).sort(), nen = S[S.length * .8 | 0], A = new Float32Array(w * h).fill(nen); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let co = 0; for (let a = -1; a < 2 && !co; a++) for (let c = -1; c < 2; c++) { const I = i + a, J = j + c; if (I >= 0 && J >= 0 && I < w && J < h && C[J * w + I]) { co = 1; break; } } if (co) A[j * w + i] = X[j * w + i]; }
    const nhan = new Int32Array(w * h).fill(-1), K = [], ng = nen - 30; for (let s = 0; s < A.length; s++) if (C[s] && A[s] < ng && nhan[s] < 0) { const q = [s], k = { id: K.length, n: 0, x0: w, x1: 0, y0: h, y1: 0 }; nhan[s] = k.id; while (q.length) { const o = q.pop(), i = o % w, j = o / w | 0; k.n++; k.x0 = Math.min(k.x0, i); k.x1 = Math.max(k.x1, i); k.y0 = Math.min(k.y0, j); k.y1 = Math.max(k.y1, j); for (let a = -1; a < 2; a++) for (let c = -1; c < 2; c++) { const I = i + a, J = j + c, z = J * w + I; if (I >= 0 && J >= 0 && I < w && J < h && nhan[z] < 0 && A[z] < ng) { nhan[z] = k.id; q.push(z); } } } K.push(k); }
    const m = le * n, G = K.filter(k => { const x = (k.x0 + k.x1) / 2, y = (k.y0 + k.y1) / 2; return k.n >= 8 && x > m && x < w - 3 && y > m && y < h - m; }); return { A, w, h, nen, ng, nhan, G, co: G.some(k => k.y1 - k.y0 > h * .14), tran: G.some(k => k.x1 > w - 2) };
  }
  // trả {P: xác suất từng chữ số, phay: số chữ số trước dấu phẩy hoặc 0, ng}, null là ô trống
  function oDiem(g, r) {
    let M = mucDo(g, r, OD); if (!M) M = muc(g, r, OD); if (!M.co) return M.G.length ? { A: [], ng: 1 } : null; const cao0 = Math.max(...M.G.map(k => k.y1 - k.y0 + 1)), lon = M.G.filter(k => k.y1 - k.y0 + 1 > cao0 * .55), rx = k => (k.x0 + k.x1) / 2, F = [], L = []; let ng = M.tran ? 1 : 0;
    for (const k of M.G) { if (lon.includes(k) && k.y1 - k.y0 + 1 > cao0 * .7) { L.push(k); continue; } const a = lon.filter(x => x !== k).sort((x, y) => Math.abs(rx(x) - rx(k)) - Math.abs(rx(y) - rx(k)))[0]; if (a && k.y0 > a.y0 + (a.y1 - a.y0) * .5 && Math.max(a.x0, k.x0) - Math.min(a.x1, k.x1) > -3) F.push(k); else L.push(k); }
    let N = L.map(k => ({ L: [k], x0: k.x0, x1: k.x1, y0: k.y0, y1: k.y1 })); const gop = (a, b) => { a.L.push(...b.L); a.x0 = Math.min(a.x0, b.x0); a.x1 = Math.max(a.x1, b.x1); a.y0 = Math.min(a.y0, b.y0); a.y1 = Math.max(a.y1, b.y1); N.splice(N.indexOf(b), 1); }, cach = (a, b) => Math.max(a.x0, b.x0) - Math.min(a.x1, b.x1);
    for (let doi = 1; doi;) { doi = 0; N.sort((a, b) => a.x0 - b.x0); for (let i = 0; i + 1 < N.length; i++) { const a = N[i], b = N[i + 1]; if (-cach(a, b) > .3 * Math.min(a.x1 - a.x0 + 1, b.x1 - b.x0 + 1)) { gop(a, b); doi = 1; break; } } }
    for (const a of [...N]) if (N.length > 1 && a.y1 - a.y0 + 1 < cao0 * .42 && N.includes(a)) { const b = N.filter(x => x !== a).sort((x, y) => cach(x, a) - cach(y, a))[0]; if (cach(a, b) < cao0 * .2) gop(b, a); else { N.splice(N.indexOf(a), 1); ng = 1; } }
    N.sort((a, b) => a.x0 - b.x0); const f = F.length ? rx(F.sort((a, b) => b.n - a.n)[0]) : 0, gon = p => [...p].map(v => +v.toFixed(4)), tach = a => { const id = new Set(a.L.map(k => k.id)), rg = a.x1 - a.x0 + 1; let v = 0, it = 1e9; for (let x = a.x0 + (rg * .28 | 0); x < a.x0 + rg * .72; x++) { let s = 0; for (let y = a.y0; y <= a.y1; y++) if (id.has(M.nhan[y * M.w + x])) s++; if (s < it) { it = s; v = x; } } return v; };
    // vài cách tách để so: nguyên cụm, tách cụm rộng làm đôi, coi cụm thấp nhỏ là dấu phẩy
    const Q = N.map(a => ({ a, p: gon(mot(M, a.L)), rong: (a.x1 - a.x0 + 1) / (a.y1 - a.y0 + 1), thap: a.y1 - a.y0 + 1 < cao0 * .72 })), A = [], them = (D, phat, fx) => { const P = D.map(d => d[0]), n = fx ? D.filter(d => d[1] < fx + 3).length : 0; A.push({ P, phay: n && n < P.length ? n : 0, f: phat }); }, coBan = Q.map(q => [q.p, q.a.x1]);
    them(coBan, 0, f); Q.forEach((q, k) => { if (q.rong > .85) { const v = tach(q.a), D = [...coBan]; D.splice(k, 1, [gon(mot(M, q.a.L, q.a.x0, v)), v], [gon(mot(M, q.a.L, v + 1, q.a.x1)), q.a.x1]); them(D, q.rong > 1.35 ? 0 : 2.5, f); A[0].f = Math.max(A[0].f, q.rong > 1.35 ? 2.5 : 0); } if (!f && q.thap && k && k < Q.length - 1) { const D = coBan.filter((_, z) => z !== k); them(D, 2, rx(q.a)); } });
    return { A, ng };
  }
  // chọn điểm hợp lệ gần nhất. mx: điểm tối đa, buoc: mức chia nhỏ tính theo phần trăm điểm (25, 10, 5, 1)
  const NGD = [4, -1.5], VD = {}; function dsDiem(mx, buoc) { const k = mx + '|' + buoc; if (VD[k]) return VD[k]; const L = []; for (let v = 0; v <= Math.round(mx * 100); v += buoc) { const a = String(v / 100 | 0), b = String(v % 100).padStart(2, '0'), T = v % 100 ? (v % 10 ? [b] : [b[0], b]) : ['', '0', '00']; for (const x of T) L.push([v, a + x, a.length]); } return VD[k] = L; }
  function docDiem(o, mx, buoc = 1) {
    if (!o) return { v: null, ng: 'chưa thấy điểm trong ô' }; const H = o.A.map(h => ({ ...h, l: h.P.map(p => p.map(lg)) }));
    const nhat = b => { const M = new Map(); for (const h of H) { const n = h.P.length; for (const [v, s, a] of dsDiem(mx, b)) { if (s.length !== n) continue; let d = -h.f - (h.phay && h.phay !== a ? 3 : 0); for (let i = 0; i < n; i++) d += h.l[i][+s[i]]; if (!(M.get(v) >= d)) M.set(v, d); } } return [...M].sort((x, y) => y[1] - x[1]); };
    const A = nhat(buoc); if (!A.length) return { v: null, ng: 'không đọc được điểm' }; const [v, d] = A[0], cach = d - (A[1]?.[1] ?? -99), tu = buoc > 1 ? nhat(1)[0][1] : d; if (d < -7) return { v: null, ng: 'không đọc được điểm' };
    return { v: v / 100, ng: o.ng || cach < NGD[0] || d < NGD[1] ? 'số khó đọc' : tu - d > 2 ? 'không đúng mức chia nhỏ' : '' };
  }
  function coMuc(c) { // đếm số ô nhỏ có nét viết, bỏ mép giấy và dòng kẻ nhạt
    const w = 310, h = Math.round(w * c.height / c.width), k = document.createElement('canvas'); k.width = w; k.height = h; const g = k.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, w, h); const D = g.getImageData(0, 0, w, h).data, S = new Set(), X = w * .05 | 0, Y = h * .03 | 0;
    for (let y = Y; y < h - Y; y++) for (let x = X; x < w - X; x++) { const o = (y * w + x) * 4, r = D[o], a = D[o + 1], b = D[o + 2]; if (r * .3 + a * .59 + b * .11 < 135 || r - a > 55 || b - r > 55) S.add((y >> 2) * 100 + (x >> 2)); } return S.size;
  }
  const catO = (c, r, u, b) => { const k = document.createElement('canvas'); k.width = 210; k.height = 100; const e = k.getContext('2d'); e.fillStyle = '#fff'; e.fillRect(0, 0, 210, 100); e.scale(6 / u, 6 / u); const f = 1 / QR.c, X = b.x + b.w / 2 - QR.x, Y = b.y + b.h / 2 - QR.y, cx = r.a.x + X * (r.b.x - r.a.x) * f + Y * (r.d.x - r.a.x) * f, cy = r.a.y + X * (r.b.y - r.a.y) * f + Y * (r.d.y - r.a.y) * f; e.drawImage(c, 17.5 * u - cx, 8.33 * u - cy); return k.toDataURL('image/jpeg', .8); };
  // c: ảnh một trang; trả về loại trang, ảnh đã xoay đúng chiều, xác suất số thứ tự
  function doc(c, quay) {
    let g = c.getContext('2d', { willReadFrequently: true }), r = timVuong(g, c.width, c.height) || timQr(g, c.width, c.height);
    if (r && r.t.length === 12) return { l: 'phach', q: r.t.slice(2) };
    const goc = r ? ((Math.round(Math.atan2(r.b.y - r.a.y, r.b.x - r.a.x) / (Math.PI / 2)) % 4) + 4) % 4 : quay || 0;
    if (goc) { const d = document.createElement('canvas'); d.width = goc & 1 ? c.height : c.width; d.height = goc & 1 ? c.width : c.height; const k = d.getContext('2d', { willReadFrequently: true }); k.translate(d.width / 2, d.height / 2); k.rotate(-goc * Math.PI / 2); k.drawImage(c, -c.width / 2, -c.height / 2); const z = p => { const x = p.x - c.width / 2, y = p.y - c.height / 2, a = -goc * Math.PI / 2, s = Math.round(Math.sin(a)), q = Math.round(Math.cos(a)); return { x: x * q - y * s + d.width / 2, y: x * s + y * q + d.height / 2 }; }; if (r) r = { t: r.t, v: r.v?.map(z), a: z(r.a), b: z(r.b), d: z(r.d) }; c = d; g = k; }
    if (!r) return { l: '', c, trong: coMuc(c) < 8 };
    if (r.t === 'SGT2') { const m = Math.hypot(r.b.x - r.a.x, r.b.y - r.a.y), k = document.createElement('canvas'); k.width = c.width; k.height = c.height; const e = k.getContext('2d'); e.drawImage(c, 0, 0); e.fillStyle = '#fff'; if (r.v) { const u = m / QR.c; for (const z of r.v) e.fillRect(z.x - VC * u, z.y - VC * u, VC * 2 * u, VC * 2 * u); } else e.fillRect(r.a.x - m * .3, r.a.y - m * .3, m * 1.6, m * 1.6); return { l: 'sau', c, quay: goc, trong: coMuc(k) < 8 }; }
    const u = Math.hypot(r.b.x - r.a.x, r.b.y - r.a.y) / QR.c, k = document.createElement('canvas'); k.width = 258; k.height = 90; const e = k.getContext('2d'); e.fillStyle = '#fff'; e.fillRect(0, 0, 258, 90); e.scale(6 / u, 6 / u); e.drawImage(c, -(r.a.x + (OS.x - QR.x - 2) * u), -(r.a.y + (OS.y - QR.y - 1) * u));
    return { l: 'truoc', c, quay: goc, P: oStt(g, r), to: oTo(g, r), dr: oDiem(g, r), dc: catO(c, r, u, OD), cat: k.toDataURL('image/jpeg', .75) };
  }
  // ---- ghép số thứ tự cho cả phách ----
  const NG = [3, -1.1], lg = v => Math.log(Math.max(1e-4, v));
  const diem = (P, n) => { const [a, b] = P || []; if (!a && !b) return null; const S = []; for (let i = 1; i <= n; i++) S.push(!b ? (i < 10 ? lg(a[i]) : -9) : !a ? (i < 10 ? lg(b[i]) : -9) : lg(a[i / 10 | 0]) + lg(b[i % 10])); return S; };
  function hung(C) { // Hungary, số hàng không quá số cột, tìm tổng nhỏ nhất
    const n = C.length, m = C[0].length, u = Array(n + 1).fill(0), v = Array(m + 1).fill(0), p = Array(m + 1).fill(0), d = Array(m + 1).fill(0);
    for (let i = 1; i <= n; i++) { p[0] = i; let j0 = 0; const M = Array(m + 1).fill(Infinity), U = Array(m + 1).fill(false); do { U[j0] = true; const i0 = p[j0]; let e = Infinity, j1 = 0; for (let j = 1; j <= m; j++) if (!U[j]) { const c = C[i0 - 1][j - 1] - u[i0] - v[j]; if (c < M[j]) { M[j] = c; d[j] = j0; } if (M[j] < e) { e = M[j]; j1 = j; } } for (let j = 0; j <= m; j++) if (U[j]) { u[p[j]] += e; v[j] -= e; } else M[j] -= e; j0 = j1; } while (p[j0]); do { const j1 = d[j0]; p[j0] = p[j1]; j0 = j1; } while (j0); }
    const R = Array(n); for (let j = 1; j <= m; j++) if (p[j]) R[p[j] - 1] = j - 1; return R;
  }
  // L: các tờ [{P, to}], n: số bài của phách, vang: số thứ tự vắng. Tờ 1 mỗi em chỉ có một; tờ 2 trở đi được trùng số
  function xep(L, n, vang = []) {
    if (!L.length) return []; const S = L.map(x => diem(x.P, n)); if (L.length > n * 6) return L.map(() => ({ i: 0, ng: 'chưa rõ số' }));
    const PH = [0, 4, 6, 8, 9, 10], C = S.map((s, k) => PH.flatMap((f, b) => Array.from({ length: n }, (_, i) => -(s ? s[i] : -6) + (L[k].to > 1 ? (b ? .1 * b : 3) : f) + (vang.includes(i + 1) ? 5 : 0))));
    const R = hung(C), O2 = L.map((x, k) => { const s = S[k], i = R[k] % n; if (!s) return { i: i + 1, ng: 'ô số trống', muon: 0 }; const q = [...s].sort((a, b) => b - a), d = s[i]; return { i: i + 1, ng: x.P[0] === 0 || x.P[1] === 0 || x.P[2] || q[0] !== d || q[0] - (q[1] ?? -99) < NG[0] || d < NG[1] ? 'chữ số khó đọc' : vang.includes(i + 1) ? 'em này ghi vắng' : '', muon: q[0] !== d ? s.indexOf(q[0]) + 1 : 0 }; });
    // tờ khác đọc ra cùng số này mà phải nhường: cả hai tờ đều nhờ người nhìn lại
    for (const x of O2) if (x.muon) for (const y of O2) if (y !== x && y.i === x.muon && !y.ng) y.ng = 'có bài khác cũng giống số này'; return O2;
  }
  // soát các tờ của từng em: xếp theo tờ số, báo khi trùng, thiếu hay chưa rõ thứ tự. Trả Map số thứ tự -> {L, loi}
  function gopTo(L) {
    const M = new Map(); for (const y of L) (M.get(y.i) || M.set(y.i, { L: [], loi: '' }).get(y.i)).L.push(y);
    for (const [i, g] of M) { const T = g.L.map(y => y.to || 0); g.L = g.L.map((y, k) => [y, k]).sort((a, b) => (a[0].to > 0 ? a[0].to : 99) - (b[0].to > 0 ? b[0].to : 99) || a[1] - b[1]).map(v => v[0]); if (!i || g.L.every(y => y.ok)) continue; const max = Math.max(...T), D = T.filter(v => v > 0), trung = D.find((v, k) => D.indexOf(v) !== k), thieu = []; for (let v = 1; v <= max; v++) if (!D.includes(v)) thieu.push(v); g.loi = trung ? `có hai tờ ${trung} cùng số ${i}` : T.length > 1 && T.some(v => v <= 0) ? 'chưa rõ thứ tự các tờ' : max > 1 && thieu.length ? 'thiếu tờ ' + thieu.join(', ') : T.length === 1 && T[0] < 0 ? '' : ''; }
    return M;
  }
  root.BL = { hung, ma, toQr, truoc, sau, doc, xep, gopTo, docDiem, NGD, MM, NG };
})(typeof window === 'undefined' ? globalThis : window);
