// phân công giám thị: lịch thi, đọc danh sách coi thi, chia phòng, xuất PowerPoint theo mẫu của trường
(root => {
  const kd = s => String(s).toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
  const TA = 'Ng.ngữ', N2 = v => String(v).padStart(2, '0');
  // lịch theo kỳ cuối kì 1: ngày thứ mấy, buổi, giờ, sơ đồ
  const LICH = { '11|Văn': [0, 'S', '07:30', 'A'], '11|Lí': [0, 'S', '09:30', 'A'], '10|Văn': [0, 'C', '14:00', 'A'], '10|Lí': [0, 'C', '16:00', 'A'], '12|Văn': [1, 'S', '07:30', 'A'], '12|Sinh': [1, 'S', '09:30', 'A'], '12|Hóa': [1, 'S', '10:20', 'A'], '11|Toán': [1, 'C', '14:00', 'B'], '11|Hóa': [1, 'C', '16:00', 'B'], '12|Toán': [2, 'S', '07:30', 'B'], '12|Sử': [2, 'S', '09:30', 'B'], '12|Lí': [2, 'S', '10:30', 'B'], '10|Toán': [2, 'C', '14:00', 'B'], '10|Hóa': [2, 'C', '16:00', 'B'], ['12|' + TA]: [3, 'S', '07:30', 'C'], ['11|' + TA]: [3, 'S', '08:55', 'C'], ['10|' + TA]: [3, 'S', '10:20', 'C'] };
  const ngay = s => { const m = String(s || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); if (!m) return null; const d = new Date(+m[3], m[2] - 1, +m[1]); return d.getMonth() === m[2] - 1 ? d : null; }, chuNgay = d => N2(d.getDate()) + '/' + N2(d.getMonth() + 1) + '/' + d.getFullYear();
  const phut = g => { const m = String(g || '').match(/^(\d{1,2}):(\d{2})$/); return m ? m[1] * 60 + +m[2] : null; }, gio = p => N2(Math.floor(p / 60)) + 'h' + N2(p % 60) + '’';
  const mocNgay = (bd, n) => { const d = ngay(bd); if (!d) return ''; for (; d.getDay() === 0;) d.setDate(d.getDate() + 1); for (; n > 0; n--) do d.setDate(d.getDate() + 1); while (d.getDay() === 0); return chuNgay(d); };
  const lich = (k, M, bd) => { const m = M.find(x => LICH[k + '|' + x]), q = LICH[k + '|' + m]; return { d: q ? mocNgay(bd, q[0]) : '', c: q ? q[1] : 'S', g: q ? q[2] : '', p: M.some(x => x === 'Toán' || x === 'Văn') ? 90 : M.includes(TA) ? 60 : 45, sd: q ? q[3] : 'A', so: k === '12' && !M.includes(TA) ? 2 : 1, pc: {}, hl: [], hd: [], v: [] }; };
  const buoi = e => e.d && e.c ? e.d + e.c : '', moc = e => (ngay(e.d)?.getTime() ?? 9e15) + (phut(e.g) ?? (e.c === 'S' ? 420 : 840)) * 6e4;
  const chong = (a, b) => a.d === b.d && phut(a.g) !== null && phut(b.g) !== null && phut(a.g) < phut(b.g) + +b.p && phut(b.g) < phut(a.g) + +a.p;
  // tên gọi ngắn trên bảng chiếu: T HẠNH, C H TRANG
  function tenNgan(t, co, mon) { const A = String(t).trim().replace(/\s+/g, ' ').split(' '), c = /\s(thị|thi)\s/i.test(' ' + A.join(' ') + ' ') ? 'C' : 'T', x = A.at(-1).toUpperCase(), L = [c + ' ' + x]; if (A.length > 2) L.push(c + ' ' + A.at(-2)[0].toUpperCase() + ' ' + x); if (mon) L.push(c + ' ' + x + ' ' + mon[0].toUpperCase()); if (A.length > 2) L.push(c + ' ' + A.at(-2).toUpperCase() + ' ' + x); for (const n of L) if (!co.has(n)) return n; for (let i = 2; ; i++) if (!co.has(L[0] + ' ' + i)) return L[0] + ' ' + i; }
  // danh sách coi thi kèm quyết định: bảng có cột Họ tên, Nhiệm vụ và dấu X ở từng buổi
  function docQd(B, namCua) {
    const s = v => String(v ?? '').replace(/\s+/g, ' ').trim(), O = []; let C = null;
    for (let i = 0; i < B.length; i++) {
      const r = [...B[i]].map(s), j = r.findIndex(v => /^(ho (va )?ten|giao vien|giam thi|ten giao vien)\b/.test(kd(v)));
      if (j >= 0 && r.filter(Boolean).length > 1) {
        const D = [], SC = []; for (let q = i; q < Math.min(i + 3, B.length); q++) { const x = [...B[q]].map(s); if (q > i && s(x[j]) && !/^[sc]$/i.test(x[j]) && !x.some(v => /\d{1,2}\s*[\/-]\s*\d{1,2}/.test(v)) && x.some(v => /^\d+$/.test(v))) break; x.forEach((v, c) => { const m = v.match(/(\d{1,2})\s*[\/-]\s*(\d{1,2})(?:\s*[\/-]\s*(\d{4}))?/); if (m) D.push([c, N2(m[1]) + '/' + N2(m[2]) + '/' + (m[3] || namCua(+m[2]))]); if (c !== j && /^(s|c|sang|chieu)$/.test(kd(v))) SC.push([c, kd(v)[0].toUpperCase()]); }); }
        D.sort((a, b) => a[0] - b[0]); SC.sort((a, b) => a[0] - b[0]); let n = -1, tr = ''; const cot = SC.length ? SC.map(([c, b]) => { if (tr !== 'S' || b === 'S') n++; tr = b; return [c, D[n] ? [D[n][1] + b] : []]; }) : D.map(([c, d]) => [c, [d + 'S', d + 'C']]);
        C = { ten: j, nv: r.findIndex(v => /^nhiem vu/.test(kd(v))), mon: r.findIndex(v => /^(mon|bo mon|to)\b/.test(kd(v))), cot }; continue;
      }
      if (!C || !/[a-zà-ỹđ]/i.test(r[C.ten] || '') || r[C.ten].split(' ').length < 2 || /danh sách|cộng|tổng/i.test(r[C.ten])) continue; const nv = C.nv >= 0 ? r[C.nv] : null, x = C.cot.filter(([c]) => /^(x|v|1|✓|✔)$/i.test(r[c] || '')).flatMap(c => c[1]); O.push({ t: r[C.ten], x, coi: nv ? /\bgt\b|giam thi|coi thi/.test(kd(nv)) : true, mon: C.mon >= 0 ? r[C.mon] : '' });
    }
    return { gv: O, buoi: [...new Set((C?.cot || []).flatMap(c => c[1]))].filter(b => !O.some(g => g.x.length) || O.some(g => g.x.includes(b))) };
  }
  const vung = (n, day) => { const L = []; for (let a = 1; a <= n; a += day) L.push([a, Math.min(n, a + day - 1)]); return L; };
  // số người cần có mặt ở mỗi buổi
  const canBuoi = (D, E, day) => { const R = {}; for (const [i, n] of E) { const e = D.b[i], b = buoi(e); if (b) R[b] = Math.max(R[b] || 0, n * e.so + Math.ceil(n / day) + 2); } return R; };
  // chưa có danh sách theo buổi: tự chia để mỗi thầy cô có số buổi gần bằng nhau
  function chiaBuoi(D, E, rnd) {
    const can = canBuoi(D, E, D.day), G = D.gv.filter(g => g.v !== 'kc'), dem = new Map(G.map(g => [g.i, 0])), thieu = []; G.forEach(g => g.x = []);
    const L = Object.keys(can).sort((a, b) => can[b] - can[a]), coTA = b => E.some(([i]) => buoi(D.b[i]) === b && i.includes(TA)); L.sort((a, b) => coTA(b) - coTA(a));
    for (const b of L) { const ta = coTA(b) ? G.filter(g => g.m.includes(TA)) : [], q = G.filter(g => !ta.includes(g)).map(g => [dem.get(g.i) + rnd() * .5, g]).sort((x, y) => x[0] - y[0]).map(z => z[1]); const n = Math.max(0, can[b] - Math.min(ta.length, 3)); if (q.length < n) thieu.push([b, n - q.length]); for (const g of [...ta, ...q.slice(0, n)]) { g.x.push(b); dem.set(g.i, dem.get(g.i) + 1); } }
    return thieu;
  }
  // E: [[mã buổi, số phòng]...]; chi: chỉ xếp lại các mã này
  function xep(D, E, chi, rnd = Math.random) {
    const G = new Map(D.gv.map(g => [g.i, g])), lam = new Set(chi || E.map(e => e[0])), thieu = [], phong = {}, luot = {}, cap = {}, ngoai = {}, them = (o, k) => o[k] = (o[k] || 0) + 1, ck = (a, b) => a < b ? a + '_' + b : b + '_' + a;
    const ghi = i => { const e = D.b[i]; for (const [p, A] of Object.entries(e.pc)) { for (const a of A) if (a) { them(luot, a); them(phong, a + '|' + p); } if (A[0] && A[1]) them(cap, ck(A[0], A[1])); } for (const a of [...e.hl.flatMap(h => h[2]), ...e.hd]) them(ngoai, a); };
    const L = [...E].sort((a, b) => moc(D.b[a[0]]) - moc(D.b[b[0]])); L.forEach(([i]) => { if (!lam.has(i)) ghi(i); });
    const daXep = i => !lam.has(i) || xong.has(i), xong = new Set();
    for (const [i, n] of L) {
      if (!lam.has(i)) continue; const e = D.b[i], b = buoi(e), ta = i.includes(TA), van = new Set(e.v.map(v => v.i));
      const ban = new Set(L.filter(([j]) => j !== i && daXep(j) && chong(D.b[j], e)).flatMap(([j]) => [...Object.values(D.b[j].pc).flat(), ...D.b[j].hl.flatMap(h => h[2]), ...D.b[j].hd]));
      const Q = D.gv.filter(g => g.v !== 'kc' && g.x.includes(b) && !van.has(g.i) && !ban.has(g.i)), ngoaiTA = ta ? Q.filter(g => g.m.includes(TA)) : []; let R = Q.filter(g => !ngoaiTA.includes(g)); const can = n * e.so;
      const thu = g => g.v === 'uu' ? (g.u || 99) : 1000 - (luot[g.i] || 0) * 10 + (ngoai[g.i] || 0) * 4 + rnd(); const ra = [...R].sort((x, y) => thu(x) - thu(y)).slice(0, Math.max(0, R.length - can)); R = R.filter(g => !ra.includes(g)); if (R.length < can) thieu.push([i, can - R.length]);
      const o = Array(can).fill(0), id = R.map(g => g.i); for (let j = id.length - 1; j > 0; j--) { const k = Math.floor(rnd() * (j + 1));[id[j], id[k]] = [id[k], id[j]]; }
      // đủ người thì mỗi phòng đủ giám thị, thiếu người thì ưu tiên giám thị 1 của mọi phòng
      id.forEach((a, j) => o[j < n ? j * e.so : (j - n) * e.so + 1] = a);
      const gia = p => { const A = o.slice(p * e.so, p * e.so + e.so); let g = 0; for (const a of A) if (a) g += (phong[a + '|' + (p + 1)] || 0) * 4; if (A[0] && A[1]) g += (cap[ck(A[0], A[1])] || 0) * 6 + (G.get(A[0]).m.some(m => G.get(A[1]).m.includes(m)) ? 1 : 0); return g; };
      for (let v = 0; v < 6000; v++) { const x = Math.floor(rnd() * can), y = Math.floor(rnd() * can), p = Math.floor(x / e.so), q = Math.floor(y / e.so); if (p === q || !o[x] || !o[y]) continue; const t = gia(p) + gia(q);[o[x], o[y]] = [o[y], o[x]]; if (gia(p) + gia(q) > t)[o[x], o[y]] = [o[y], o[x]]; }
      e.pc = {}; for (let p = 0; p < n; p++) e.pc[p + 1] = o.slice(p * e.so, p * e.so + e.so);
      const NG = [...(ta ? ngoaiTA : []), ...ra], V = vung(n, D.day), nz = Math.min(V.length, NG.length), Z = nz < V.length && nz ? vung(n, Math.ceil(n / nz)) : nz ? V : []; e.hl = Z.map(z => [...z, []]); e.hd = [];
      NG.forEach((g, j) => { if (j < Z.length || ta && ngoaiTA.includes(g)) e.hl[j % Z.length][2].push(g.i); else e.hd.push(g.i); });
      xong.add(i); ghi(i);
    }
    return thieu;
  }
  // ---- PowerPoint ----
  const X = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const rong = (t, sz) => [...String(t)].reduce((a, c) => a + (c === ' ' || c === '\u00a0' ? .25 : /[0-9]/.test(c) ? .5 : /[I.,:()]/.test(c) ? .36 : /[MW]/.test(c) ? .95 : c === c.toLowerCase() && c !== c.toUpperCase() ? .52 : .73), 0) * sz;
  const run = (t, sz, mau = '000000', dam = 1) => `<a:r><a:rPr lang="vi-VN" sz="${Math.round(sz * 100)}" b="${dam}"><a:solidFill><a:srgbClr val="${mau}"/></a:solidFill><a:latin typeface="Times New Roman"/><a:cs typeface="Times New Roman"/></a:rPr><a:t>${X(t)}</a:t></a:r>`, doan = (r, giua = 1) => `<a:p><a:pPr algn="${giua ? 'ctr' : 'l'}"/>${r}</a:p>`;
  const DO = 'FF0000', NS = 'http://schemas.openxmlformats.org/drawingml/2006/main';
  const THU = ['CHỦ NHẬT', 'THỨ HAI', 'THỨ BA', 'THỨ TƯ', 'THỨ NĂM', 'THỨ SÁU', 'THỨ BẢY'], NGAN = { 'Toán': 'TOÁN', 'Văn': 'VĂN', 'Lí': 'LÍ', 'Hóa': 'HOÁ', 'Sinh': 'SINH', 'Sử': 'SỬ', 'Địa': 'ĐỊA', 'KTPL': 'KTPL', [TA]: 'TIẾNG ANH' };
  const tenMon = M => M.length > 1 ? M.map(m => NGAN[m] || m.toUpperCase()).join(' – ') : ({ 'Lí': 'VẬT LÍ', 'Sử': 'LỊCH SỬ', 'Hóa': 'HOÁ HỌC', 'Địa': 'ĐỊA LÍ', 'Sinh': 'SINH HỌC' })[M[0]] || NGAN[M[0]] || M[0].toUpperCase();
  // số báo danh trong phòng: A dọc từ cuối lớp lên, B ngang từ bàn đầu, C dọc từ bàn đầu xuống
  const soDo = (kieu, si = 24) => { const h = Math.max(6, Math.ceil(si / 4)), O = []; for (let r = 0; r < h; r++) O.push(kieu === 'B' ? (r % 2 ? [4, 3, 2, 1] : [1, 2, 3, 4]).map(x => r * 4 + x) : [0, 1, 2, 3].map(c => c * h + ((c % 2 === 0) === (kieu === 'C') ? r + 1 : h - r))); return O; };
  // B: [{k,M,e,phong:[[số,môn]],si}], T: {ten, nam, ngan(i), sang, chieu}
  async function pptx(mau, B, T, JSZip) {
    const z = await JSZip.loadAsync(mau), goc = [await z.file('ppt/slides/slide1.xml').async('string'), await z.file('ppt/slides/slide5.xml').async('string')], rel = await z.file('ppt/slides/_rels/slide1.xml.rels').async('string'); ['ppt/slides/slide1.xml', 'ppt/slides/slide5.xml', 'ppt/slides/_rels/slide1.xml.rels', 'ppt/slides/_rels/slide5.xml.rels'].forEach(f => z.remove(f));
    B.forEach((b, n) => {
      const e = b.e, hai = e.so > 1, d = new DOMParser().parseFromString(goc[+hai], 'application/xml'), bang = [...d.getElementsByTagNameNS(NS, 'tbl')], con = (x, t) => [...x.children].filter(y => y.localName === t), hang = t => con(t, 'tr'), o = r => con(r, 'tc');
      const dat = (tc, xml) => { const tb = con(tc, 'txBody')[0], q = new DOMParser().parseFromString(`<a:x xmlns:a="${NS}">${xml}</a:x>`, 'application/xml').documentElement; con(tb, 'p').forEach(p => p.remove());[...q.children].forEach(p => tb.append(d.importNode(p, true))); };
      const t = bang.find(x => hang(x).length === 13), sd = bang.find(x => hang(x).length === 6), g = bang.find(x => hang(x).length === 1), H = hang(t), c0 = phut(e.g), sai = e.v.filter(v => v.i), ng = i => i ? T.ngan(i) : '';
      if (T.truong) dat(o(H[0])[0], doan(run(T.so.toUpperCase(), Math.min(14, 14 * 215 / rong(T.so.toUpperCase(), 14)), '000000', 0)) + doan(run(T.truong.toUpperCase(), Math.min(14, 14 * 215 / rong(T.truong.toUpperCase(), 14)))));
      dat(o(H[0])[hai ? 3 : 2], doan(run(T.ten, Math.min(14, 14 * 225 / rong(T.ten, 14)))) + doan(run('Năm học: ' + T.nam, 14, '000000', 0)) + doan(run('Môn: ', 14, '000000', 0) + run(tenMon(b.M) + ' ' + b.k, 14)) + doan(run('Thời gian: ', 14, '000000', 0) + run(e.p + '’', 14, DO)) + doan(run(c0 === null ? ' ' : `(từ ${gio(c0)} đến ${gio(c0 + +e.p)})`, 14, '000000', 0)));
      const dn = ngay(e.d); dat(o(H[1])[0], doan(run(`BẢNG PHÂN CÔNG GIÁM THỊ – ${e.c === 'S' ? 'SÁNG' : 'CHIỀU'}${dn ? ' ' + THU[dn.getDay()] + ' ' + e.d.slice(0, 5) : ''}`, 13)));
      const P = b.phong, nua = Math.max(10, Math.ceil(P.length / 2)), cao = Math.round(+H[3].getAttribute('h') * 10 / nua); let R = H.slice(3); while (R.length < nua) { const x = R.at(-1).cloneNode(true); t.append(x); R.push(x); }
      const rn = hai ? [54, 83] : [64, 144], co = Math.min(hai ? 13 : 14, cao / 12700 * .56);
      R.forEach((r, j) => { r.setAttribute('h', cao); const C = o(r); [0, nua].forEach((cg, ben) => { const p = P[cg + j], c = ben ? (hai ? 5 : 4) : 0; if (!p) { for (let u = 0; u <= e.so; u++) dat(C[c + u], doan(run(' ', co))); return; }
        const nh = p[0] + (b.M.length > 1 ? ' ' + NGAN[p[1]] : ''); dat(C[c], doan(run(nh, Math.min(14, cao / 12700 * .56, 14 * (rn[0] - 4) / rong(nh, 14)), DO)));
        for (let u = 0; u < e.so; u++) { const a = e.pc[p[0]]?.[u], w = ng(a) || ' ', th = sai.find(v => v.t === a && a), sz = Math.min(co, co * (rn[1] - 4) / rong(w, co)); dat(C[c + 1 + u], doan(run(w, th ? Math.min(sz, cao / 12700 * .42) : sz)) + (th ? doan(run(`(THAY ${ng(th.i)})`, Math.min(cao / 12700 * .42, 11))) : '')); } }); });
      const S = soDo(e.sd, b.si), Rs = hang(sd), hs = Math.round(+Rs[0].getAttribute('h') * 6 / S.length); while (Rs.length < S.length) { const x = Rs.at(-1).cloneNode(true); sd.append(x); Rs.push(x); }
      Rs.forEach((r, j) => { r.setAttribute('h', hs); const C = o(r);[0, 1, 3, 4].forEach((c, u) => { const L = [...C[c].getElementsByTagNameNS(NS, 't')]; L.forEach((x, y) => x.textContent = y ? '' : S[j][u]); if (S.length > 6) C[c].querySelectorAll && [...C[c].getElementsByTagNameNS(NS, 'rPr')].forEach(x => x.setAttribute('sz', 1400)); }); });
      // cán bộ giám sát, thu bài và giám thị hội đồng: tự thu nhỏ chữ cho vừa ô
      const G = o(hang(g)[0]), hd = e.hd.map(ng), hl = e.hl.filter(h => h[2].length).map(h => [h[0] === h[1] ? `P${h[0]}` : `P${h[0]} – P${h[1]}`, h[2].map(x => ng(x).replace(/ /g, '\u00a0'))]), hai2 = hd.length > 7, W = hai2 ? [150, 76, 76] : [197, 105], vg = sai.map(v => ng(v.i).replace(/ /g, '\u00a0')).join(', ');
      const dong = (t, sz, w) => { let n = 1, a = 0; for (const x of t.split(' ')) { const l = rong(x, sz); if (a && a + rong(' ', sz) + l > w) { n++; a = l; } else a += (a ? rong(' ', sz) : 0) + l; } return n; };
      let sz = 16, s2 = 16; for (; sz > 8; sz -= .5) if ((1 + (hl.length ? hl.reduce((s, h) => s + dong(h[0] + ': ' + h[1].join(', '), sz, W[0] - 14), 0) : 2) + (vg ? 1 + dong('VẮNG: ' + vg, sz, W[0] - 14) : 0)) * sz * 1.2 <= 154) break;
      for (; s2 > 8; s2 -= .5) if ((1 + Math.ceil(hd.length / (hai2 ? 2 : 1))) * s2 * 1.2 <= 154 && hd.every(x => rong(x, s2) <= W[1] - 6)) break;
      if (hai2) { const gr = con(t.ownerDocument && g, 'tblGrid')[0], K = con(gr, 'gridCol'), k2 = K[1].cloneNode(true); gr.append(k2);[...con(gr, 'gridCol')].forEach((k, j) => { k.setAttribute('w', W[j] * 12700); [...k.getElementsByTagName('*')].forEach(y => y.localName === 'colId' && j === 2 && y.setAttribute('val', '20009')); }); const m = G[1].cloneNode(true); G[1].after(m); G.push(m); const pr = con(G[1], 'tcPr')[0], l = m.getElementsByTagNameNS(NS, 'lnL')[0]; if (l) { [...l.children].forEach(y => /Fill$/.test(y.localName) && y.replaceWith(d.createElementNS(NS, 'a:noFill'))); } const r = pr?.getElementsByTagNameNS?.(NS, 'lnR')[0]; if (r) [...r.children].forEach(y => /Fill$/.test(y.localName) && y.replaceWith(d.createElementNS(NS, 'a:noFill'))); }
      dat(G[0], doan(run('CBGS – THU BÀI', sz, DO)) + (hl.length ? '' : doan(run('MỖI GIÁM THỊ', sz), 0) + doan(run('THU BÀI 01 PHÒNG', sz), 0)) + hl.map(h => doan(run(h[0] + ': ' + h[1].join(', '), sz), 0)).join('') + (vg ? doan(run(' ', sz * .6), 0) + doan(run('VẮNG: ', sz) + run(vg, sz, DO), 0) : ''));
      const nh = hai2 ? Math.ceil(hd.length / 2) : hd.length; dat(G[1], doan(run('GTHĐ', s2, DO)) + hd.slice(0, nh).map(x => doan(run(x, s2))).join('')); if (hai2) dat(G[2], doan(run(' ', s2)) + hd.slice(nh).map(x => doan(run(x, s2))).join(''));
      for (const x of d.getElementsByTagNameNS(NS, 'p')) { const u = [...x.getElementsByTagNameNS(NS, 't')], w = u.map(y => y.textContent).join(''); if (/^Sáng \d\dh\d\d/.test(w)) u.forEach((y, j) => y.textContent = j ? '' : [T.sang && 'Sáng ' + T.sang, T.chieu && 'Chiều ' + T.chieu].filter(Boolean).join('  –  ')); }
      z.file(`ppt/slides/slide${n + 1}.xml`, '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' + new XMLSerializer().serializeToString(d.documentElement)); z.file(`ppt/slides/_rels/slide${n + 1}.xml.rels`, rel);
    });
    const sua = async (f, g) => z.file(f, g(await z.file(f).async('string'))), I = B.map((_, i) => i + 1);
    await sua('[Content_Types].xml', s => s.replace(/<Override[^>]*\/ppt\/slides\/slide\d+\.xml"[^>]*\/>/g, '').replace('</Types>', I.map(i => `<Override PartName="/ppt/slides/slide${i}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join('') + '</Types>'));
    await sua('ppt/_rels/presentation.xml.rels', s => s.replace(/<Relationship [^>]*relationships\/slide"[^>]*\/>/g, '').replace('</Relationships>', I.map(i => `<Relationship Id="rGt${i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i}.xml"/>`).join('') + '</Relationships>'));
    await sua('ppt/presentation.xml', s => s.replace(/<p:sldIdLst>.*?<\/p:sldIdLst>/s, '<p:sldIdLst>' + I.map(i => `<p:sldId id="${300 + i}" r:id="rGt${i}"/>`).join('') + '</p:sldIdLst>'));
    await sua('docProps/app.xml', s => s.replace(/<Slides>\d+/, '<Slides>' + B.length));
    Object.keys(z.files).forEach(f => { if (z.files[f].dir) delete z.files[f]; });
    return z.generateAsync({ type: 'blob', compression: 'DEFLATE', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' });
  }
  root.GT = { kd, TA, LICH, NGAN, lich, buoi, moc, chong, ngay, phut, gio, tenNgan, docQd, vung, canBuoi, chiaBuoi, xep, soDo, tenMon, pptx, THU };
})(typeof window === 'undefined' ? globalThis : window);
