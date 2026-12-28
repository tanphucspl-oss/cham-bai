// Vẽ phiếu trả lời trắng (để in), phiếu mẫu đã tô (để chạy thử) và ảnh bài đã chấm.
(function (root) {
  const W = 1653, H = 2338, KH = [[90, 157], [1563, 157], [1563, 2277], [90, 2277]], CHU = '"Be Vietnam Pro",system-ui,sans-serif';
  let nhom; const NHOM = () => { if (nhom) return nhom; const f = OMR.phep(OMR.GOCB, KH); return nhom = Object.fromEntries(OMR.mauB().map(g => [g.k, g.o.map(o => [...f(o[0], o[1]), o[2]])])); };
  const lamTron = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

  function ve(g, o = {}) { // o: truong, ky, mon, ten, lop, phong, sbd, ma, nhan
    const N = NHOM(), T = (s, x, y, c = 24, d = 400, al = 'left', m = '#1d1a26') => { g.font = `${d} ${c}px ${CHU}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = m; g.fillText(s, x, y); };
    g.save(); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.fillStyle = '#000'; for (const [x, y] of KH) g.fillRect(x - 18, y - 18, 36, 36);
    T(o.truong || '', W / 2, 92, 27, 600, 'center'); T('PHIẾU TRẢ LỜI TRẮC NGHIỆM', W / 2, 142, 42, 800, 'center'); T([o.ky, o.mon && 'Môn: ' + o.mon].filter(Boolean).join('   '), W / 2, 194, 25, 400, 'center');
    g.strokeStyle = '#1d1a26'; g.lineWidth = 2;
    const net = (nh, gt, x, y, x2) => { T(nh, x, y, 25, 600); g.font = `600 25px ${CHU}`; const a = x + g.measureText(nh).width + 12; if (gt) T(gt, a, y - 1, 27, 600); g.setLineDash([3, 6]); g.beginPath(); g.moveTo(a, y + 18); g.lineTo(x2, y + 18); g.stroke(); g.setLineDash([]); };
    lamTron(g, 72, 236, 935, 296, 16); g.stroke(); net('Họ và tên:', o.ten, 100, 286, 980); net('Lớp:', o.lop, 100, 350, 480); net('Phòng thi:', o.phong, 510, 350, 980); net('Ngày thi:', '', 100, 414, 480); net('Chữ ký thí sinh:', '', 510, 414, 980); net('Giám thị 1:', '', 100, 484, 480); net('Giám thị 2:', '', 510, 484, 980);
    lamTron(g, 72, 552, 935, 200, 16); g.fillStyle = '#f3f1f6'; g.fill(); T('Cách tô', 100, 584, 25, 800);
    ['Dùng bút chì, tô kín một ô cho mỗi câu. Muốn sửa thì tẩy thật sạch.', 'Tô 2 ô trong một câu là phạm quy, câu đó không được tính điểm.', 'Phần III: ghi đáp số từ cột đầu tiên, tô liền các cột, không bỏ cách cột.'].forEach((s, i) => T(s, 100, 624 + i * 40, 23));
    // SBD, mã đề
    const kho = (ten, tien, n) => { const P = N[tien + '0'], Q = N[tien + (n - 1)], b = (Q[0][0] - P[0][0]) / Math.max(1, n - 1); T(ten, (P[0][0] + Q[0][0]) / 2, 244, 24, 800, 'center'); for (let i = 0; i < n; i++) { const x = N[tien + i][0][0]; g.strokeRect(x - b / 2, 270, b, 44); const c = String(tien === 's' ? o.sbd || '' : o.ma || '')[i]; if (c) T(c, x, 293, 27, 600, 'center'); } for (let v = 0; v < 10; v++) T(v, P[v][0] - 34, P[v][1], 20, 600, 'center'); };
    kho('Số báo danh', 's', 8); kho('Mã đề', 'm', 4);
    // phần I
    const ten = (s, p, y) => { T(s, 72, y, 28, 800); g.font = `800 28px ${CHU}`; T(p, 72 + g.measureText(s).width + 14, y, 21); };
    ten('Phần I', 'Chọn một phương án A, B, C, D', 800); ten('Phần II', 'Mỗi ý chọn Đúng hoặc Sai', 1298); ten('Phần III', 'Trả lời ngắn', 1618);
    for (let c = 0; c < 4; c++) { const P = N['1.' + (c * 10 + 1)], x = P[0][0] - 76; lamTron(g, x, 828, 312, 446, 12); g.stroke(); P.forEach((p, i) => T('ABCD'[i], p[0], 855, 20, 600, 'center')); for (let q = 1; q <= 10; q++) T(c * 10 + q, P[0][0] - 28, N['1.' + (c * 10 + q)][0][1], 21, 600, 'right'); }
    for (let q = 1; q <= 8; q += 2) { const P = N[`2.${q}a`], R = N[`2.${q + 1}a`]; lamTron(g, P[0][0] - 70, 1322, 312, 264, 12); g.stroke(); for (const [k, z] of [[q, P], [q + 1, R]]) { T('Câu ' + k, (z[0][0] + z[1][0]) / 2, 1350, 21, 800, 'center'); T('Đ', z[0][0], 1390, 20, 600, 'center'); T('S', z[1][0], 1390, 20, 600, 'center'); } 'abcd'.split('').forEach(y => T(y, P[0][0] - 36, N[`2.${q}${y}`][0][1], 21, 600, 'center')); }
    for (let q = 1; q <= 6; q++) { const P = [0, 1, 2, 3].map(c => N[`3.${q}#${c}`]), x0 = P[0][0][0]; lamTron(g, x0 - 66, 1642, 212, 588, 12); g.stroke(); T('Câu ' + q, x0 + 40, 1666, 21, 800, 'center'); P.forEach(p => { g.lineWidth = 1.5; g.strokeRect(p.at(-1)[0] - 17, 1686, 34, 40); g.lineWidth = 2; }); const h = {}; P.forEach(p => p.forEach(a => h[a[2]] ??= a[1])); for (const [k, y] of Object.entries(h)) T(k === '-' ? '−' : k, x0 - 38, y, 20, 600, 'center'); }
    g.lineWidth = 2; for (const L of Object.values(N)) for (const [x, y] of L) { g.beginPath(); g.arc(x, y, 14, 0, 7); g.stroke(); }
    const toDam = (k, v) => { const p = N[k]?.find(a => a[2] === v); if (p) { g.fillStyle = '#1d1a26'; g.beginPath(); g.arc(p[0], p[1], 13, 0, 7); g.fill(); } };
    if (o.sbd) [...String(o.sbd)].forEach((c, i) => toDam('s' + i, c)); if (o.ma) [...String(o.ma)].forEach((c, i) => toDam('m' + i, c));
    T(o.nhan || 'Super Grader, mẫu 40-8-6', W / 2, 2282, 19, 400, 'center', '#6b6675'); g.restore();
  }
  const trang = o => { const c = document.createElement('canvas'); c.width = W; c.height = H; ve(c.getContext('2d'), o); return c; };

  function toChi(g, k, v, dam = .72) { // tô bút chì giả lập
    const p = NHOM()[k]?.find(a => a[2] === v); if (!p) return; g.save(); g.globalAlpha = dam; g.fillStyle = '#34323c'; g.beginPath(); for (let i = 0; i < 26; i++) { const t = i / 26 * 6.283, r = 13 + Math.random() * 2; g.lineTo(p[0] + r * Math.cos(t), p[1] + r * Math.sin(t)); } g.fill(); g.restore();
  }

  // ---- PDF nhiều trang, mỗi trang một ảnh JPEG ----
  async function pdf(canvases, moi) {
    const te = new TextEncoder(), P = [], vt = []; let dai = 0; const them = u => { P.push(u); dai += u.length; }, ch = s => them(te.encode(s)), ob = (i, s) => { vt[i] = dai; ch(`${i} 0 obj\n${s}\nendobj\n`); };
    ch('%PDF-1.4\n'); const n = canvases.length, kids = [];
    for (let i = 0; i < n; i++) {
      const c = await canvases[i](), u = new Uint8Array(await (await new Promise(r => c.toBlob(r, 'image/jpeg', .82))).arrayBuffer()), a = 3 + i * 3; kids.push(a + ' 0 R');
      ob(a, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</I ${a + 1} 0 R>>>>/Contents ${a + 2} 0 R>>`);
      vt[a + 1] = dai; ch(`${a + 1} 0 obj\n<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${u.length}>>\nstream\n`); them(u); ch('\nendstream\nendobj\n');
      const s = 'q 595.28 0 0 841.89 0 0 cm /I Do Q'; ob(a + 2, `<</Length ${s.length}>>\nstream\n${s}\nendstream`); moi?.(i + 1, n);
    }
    ob(1, '<</Type/Catalog/Pages 2 0 R>>'); ob(2, `<</Type/Pages/Count ${n}/Kids[${kids.join(' ')}]>>`);
    const x = dai; ch(`xref\n0 ${vt.length}\n0000000000 65535 f \n` + vt.slice(1).map(v => String(v).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<</Size ${vt.length}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(P, { type: 'application/pdf' });
  }

  // ---- ảnh bài đã chấm ----
  const XANH = '#00825a', DO = '#cd1e1e', CAM = '#c96a00', F = z => String(+(+z).toFixed(2)).replace('.', ',');
  function baiCham(im, a, b, d, r, tt) { // im: ảnh đã xoay đứng; a: {vt,tho,ng}; tt: {ten, max}
    const V = a.vt, q = Math.hypot(V['1.1'][1][0] - V['1.1'][0][0], V['1.1'][1][1] - V['1.1'][0][1]) / 61.8, B = Math.round(118 * q), c = document.createElement('canvas'); c.width = im.width; c.height = im.height + B; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, B);
    const T = (s, x, y, k, d, m, al = 'left') => { g.font = `${d} ${k * q}px ${CHU}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = m; g.fillText(s, x, y); return g.measureText(s).width; }, vong = (p, m, k = 19, w = 5) => { g.strokeStyle = m; g.lineWidth = w * q; g.beginPath(); g.arc(p[0], p[1] + B, k * q, 0, 7); g.stroke(); }, cham = p => { vong(p, XANH, 21, 2); g.fillStyle = XANH; g.beginPath(); g.arc(p[0], p[1] + B, 5 * q, 0, 7); g.fill(); };
    const rong = c.width - 40 * q; T(tt.ten, 20 * q, 34 * q, 30, 800, '#1d1a26'); if (r && d) { T(`Trắc nghiệm ${F(r.tn)}/${F(tt.max)}`, 20 * q + rong, 34 * q, 32, 800, DO, 'right'); T([d.a1 && 'Phần I: ' + F(r.p1), d.a2 && 'Phần II: ' + F(r.p2), d.a3.length && 'Phần III: ' + F(r.p3)].filter(Boolean).join('   '), 20 * q + rong, 86 * q, 22, 600, '#1d1a26', 'right'); }
    let lx = 34 * q; for (const [m, s] of [[XANH, 'đúng'], [DO, 'sai'], [CAM, 'phạm quy (tô 2 ô)'], [null, 'đáp án đúng']]) { const p = [lx, 86 * q - B]; vong(p, m || XANH, 13, m ? 5 : 2); if (!m) { g.fillStyle = XANH; g.beginPath(); g.arc(p[0], p[1] + B, 5 * q, 0, 7); g.fill(); } lx += 24 * q + T(s, lx + 24 * q, 86 * q, 21, 600, m || XANH) + 34 * q; }
    if (!d) return c;
    const o = (k, chu, sel, da, ok) => { const N = V[k], S = a.tho[k]; if (sel === '*') N.forEach((p, i) => S[i] >= a.ng && vong(p, CAM)); else if (chu.includes(sel)) vong(N[chu.indexOf(sel)], ok ? XANH : DO); if (!ok && chu.includes(da)) cham(N[chu.indexOf(da)]); const p = N.at(-1); T(ok ? 'Đ' : sel === '*' ? 'PQ' : 'S', p[0] + 25 * q, p[1] + B, 21, 800, ok ? XANH : sel === '*' ? CAM : DO); };
    [...d.a1].forEach((k, i) => o('1.' + (i + 1), 'ABCD', b.a1[i], k, k === 'X' || k === b.a1[i])); [...d.a2].forEach((k, i) => o(`2.${(i >> 2) + 1}${'abcd'[i % 4]}`, 'DS', b.a2[i], k, k === 'X' || k === b.a2[i]));
    d.a3.forEach((k, i) => { const z = String(b.a3[i] || ''), ok = k === 'X' || OMR.dung3(z, k), m = ok ? XANH : z.includes('*') ? CAM : DO; for (let h = 0; h < 4; h++) { const n = `3.${i + 1}#${h}`; const S = [...(h === 0 ? '-' : h < 3 ? ',' : ''), ...'0123456789']; V[n].forEach((p, j) => (z[h] === '*' ? a.tho[n][j] >= a.ng : S[j] === z[h]) && vong(p, m, 19, 4)); } const p = V[`3.${i + 1}#0`], x = p[0][0], y1 = p.at(-1)[1];
      T((ok ? 'Đúng' : z.includes('*') ? 'Phạm quy' : !z ? 'Bỏ trống' : z.includes('_') ? 'Cách cột' : 'Sai') + (ok || k === 'X' ? '' : ', đáp án ' + k), x - 30 * q, y1 + B + 34 * q, 19, 800, m); });
    return c;
  }
  root.PHIEU = { W, H, trang, ve, toChi, pdf, baiCham, NHOM };
})(window);
