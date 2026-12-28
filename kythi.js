// Quản lý kỳ thi: xếp số báo danh, phòng thi, làm phách, đọc điểm theo mã phách, ghép vào file điểm
(function (root) {
  const sach = v => String(v ?? '').replace(/\s+/g, ' ').trim(), khongDau = s => sach(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
  const THUTU = ['Toán', 'Văn', 'Ng.ngữ', 'Lí', 'Hóa', 'Sinh', 'Sử', 'Địa', 'KTPL'];
  const VN = { 'Toán': 'Toán học', 'Văn': 'Ngữ văn', 'Ng.ngữ': 'Ngoại ngữ', 'Lí': 'Vật lí', 'Hóa': 'Hóa học', 'Sinh': 'Sinh học', 'Sử': 'Lịch sử', 'Địa': 'Địa lí', 'KTPL': 'Giáo dục kinh tế và pháp luật' };
  const LOAI = [[/toan/, 'Toán'], [/ngu van|\bvan\b/, 'Văn'], [/ng\.? ?ngu|ngoai ngu|tieng anh|\banh\b|english/, 'Ng.ngữ'], [/dia li|dia ly|\bdia\b/, 'Địa'], [/vat li|vat ly|\bli\b|\bly\b/, 'Lí'], [/hoa hoc|\bhoa\b/, 'Hóa'], [/sinh hoc|\bsinh\b/, 'Sinh'], [/lich su|\bsu\b/, 'Sử'], [/kinh te|ktpl|gdkt|phap luat/, 'KTPL']];
  const monTu = t => { t = khongDau(t).replace(/_/g, ' '); const i = t.search(/\bmon\b/); if (i >= 0) { const v = t.slice(i + 3, i + 40).split(/ - |\||,|;/)[0]; const m = LOAI.find(x => x[0].test(v)); if (m) return m[1]; } return (LOAI.find(x => x[0].test(t.replace(/hoc sinh|thi sinh|gioi tinh/g, ' '))) || [])[1] || null; };
  // ---- mặc định theo kỳ cuối kì 1 năm học 2026-2027 của trường ----
  const MAU = { '10': { si: 22, don: 2, tu: 1, dau: 'A', cs: 3, ca: 'Toán; Văn; Ng.ngữ; Lí + Sinh + Sử; Hóa + Địa' }, '11': { si: 24, don: 2, tu: 1, dau: '', cs: 8, ca: 'Toán; Văn; Ng.ngữ; Lí + Sinh + Sử; Hóa + Địa' }, '12': { si: 24, don: 2, tu: 1, dau: '', cs: 8, ca: 'Toán; Văn; Ng.ngữ; Sử; Lí; Hóa + Địa; Sinh + KTPL' } };
  const tach = h => { if (h.t) return [h.h || '', h.t]; const a = sach(h.n).split(' '), t = a.pop(); return [a.join(' '), t]; };
  const so = new Intl.Collator('vi'), ngay = s => String(s || '').split('/').reverse().join(''), soLop = (a, b) => a.localeCompare(b, 'vi', { numeric: true });
  const xepTen = (a, b) => { const x = tach(a), y = tach(b); return so.compare(x[1], y[1]) || so.compare(x[0], y[0]) || soLop(a.l, b.l) || ngay(a.ns).localeCompare(ngay(b.ns)) || String(a.ma || '').localeCompare(String(b.ma || '')); };
  function docCa(t) { const L = [], la = []; for (const p of String(t).split(/[;\n]/)) { const g = []; for (const q of p.split(/[+,]/).map(sach).filter(Boolean)) { const m = THUTU.find(x => khongDau(x) === khongDau(q)) || monTu('môn ' + q); m ? g.push(m) : la.push(q); } if (g.length) L.push(g); } return { L, la }; }
  const chiaPhong = (n, si, don) => { const R = []; for (let i = n; i > 0; i -= si) R.push(Math.min(i, si)); if (R.length > 1 && R.at(-1) <= don) { const x = R.pop(); R[R.length - 1] += x; } return R; };
  const soBd = (c, n) => (c.dau || '') + String(n).padStart(+c.cs || (c.dau ? 3 : 8), '0');
  // hs: [{n,l,mon:[..],...}] -> danh sách có s (số báo danh), p {môn: phòng}
  function xep(hs, c) {
    const loi = [], { L, la } = docCa(c.ca), D = hs.map(h => ({ ...h, p: {} })).sort(xepTen); if (la.length) loi.push('Không hiểu tên môn: ' + la.join(', ')); const co = new Set(L.flat());
    const dem = {}; L.flat().forEach(m => dem[m] = (dem[m] || 0) + 1); Object.keys(dem).filter(m => dem[m] > 1).forEach(m => loi.push('Môn ' + m + ' xuất hiện hai lần trong các buổi thi'));
    const thieu = [...new Set(D.flatMap(h => h.mon))].filter(m => !co.has(m)); if (thieu.length) loi.push('Chưa xếp buổi thi cho môn ' + thieu.join(', '));
    if (!(c.si > 0)) loi.push('Số học sinh mỗi phòng chưa đúng'); const cs = +c.cs || (c.dau ? 3 : 8); if (!(cs >= 2 && cs <= 8)) loi.push('Số báo danh có từ 2 đến 8 chữ số'); else if (String(+c.tu + D.length - 1).length > cs) loi.push(`Số báo danh ${cs} chữ số không đủ cho ${D.length} học sinh`); if (loi.length) return { loi };
    D.forEach((h, i) => { h.s = soBd(c, +c.tu + i); });
    for (const g of L) { let ph = 0; for (const m of g) { const T = D.filter(h => h.mon.includes(m)); let i = 0; for (const n of chiaPhong(T.length, +c.si, +c.don || 0)) { ph++; for (let j = 0; j < n; j++) T[i++].p[m] = String(ph); } }
      const trung = D.filter(h => g.filter(m => h.mon.includes(m)).length > 1); if (trung.length) loi.push(`Buổi ${g.join(' + ')}: ${trung.length} em phải thi hai môn cùng lúc, ví dụ ${trung[0].n} (${trung[0].l})`); }
    return { loi, ds: D.map(({ mon, ...h }) => h) };
  }
  const xao = L => { const r = new Uint32Array(1); for (let i = L.length - 1; i > 0; i--) { crypto.getRandomValues(r); const j = r[0] % (i + 1); [L[i], L[j]] = [L[j], L[i]]; } return L; };
  // phách: mỗi môn của một khối một chữ cái, mỗi phòng một mã, trong phòng phân biệt bằng số thứ tự
  const CHU = [...'ABCDEFGHIJKLMNPQRSTUVWXYZO', ...[...'ABCDEFGHIJKLMNPQRSTUVWXYZ'].map(c => 'A' + c)];
  function taoPhach(P, chu) { const N = xao(P.map((_, i) => i + 1)), p = {}, i = {}; P.forEach(([, Q], j) => Q.forEach((h, t) => { p[h.s] = chu + N[j]; i[h.s] = t + 1; })); return { c: chu, p, i }; }
  // danh sách học sinh: mã, họ tên, ngày sinh, giới tính, lớp, môn thi
  function docHs(B, lopMd = '') {
    const O = []; let C = null, lop = lopMd; const nx = v => { const s = sach(v), m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/); return m ? m[1].padStart(2, '0') + '/' + m[2].padStart(2, '0') + '/' + m[3] : ''; };
    for (const r0 of B) {
      const r = r0.map(sach), t = r.map(khongDau), f = re => t.findIndex(x => re.test(x)), l = r.join(' ').match(/Lớp\s*:\s*(1[012]\s?[A-ZĐ]\s?\d{0,2})/i);
      const n = f(/^(ho va ten|ho ten|ho, ten|ten hoc sinh|ten thi sinh|ho dem|ho lot|ho$|ho va$|ho va dem)/), ma = f(/^ma (hs|hoc sinh)$/), lo = f(/^(lop|ten lop|don vi)$/), ns = f(/^ngay sinh/);
      if (n >= 0 && (ma >= 0 || lo >= 0 || ns >= 0) && r.filter(Boolean).length > 2 || n >= 0 && lop && r.filter(Boolean).length > 1) { const te = f(/^ten$/); C = { n, n2: te > n ? te : !t[n + 1] ? n + 1 : -1, ma, l: lo, ns, g: f(/^(gioi tinh|gioi|phai|nu)$/), no: f(/^noi sinh$/), s: f(/^(sbd|so bao danh)$/), mon: f(/^mon( thi)?$/), cot: t.map((x, j) => [j, x.length < 22 && j > n ? monTu(x) : null]).filter(x => x[1]) }; if (l) lop = l[1]; continue; }
      if (l && r.filter(Boolean).length < 4) { lop = l[1]; continue; } if (!C) continue;
      const ho = r[C.n] || '', te = C.n2 > 0 ? r[C.n2] || '' : '', ten = sach(ho + ' ' + te), L = (C.l >= 0 && r[C.l] || lop).replace(/\s/g, '').toUpperCase(); if (!/\p{L}{1,}\s+\p{L}/u.test(ten) || /\d/.test(ten) || !/^1[012]/.test(L)) continue;
      const [h, tt] = te && !/\s/.test(te) ? [ho, te] : tach({ n: ten }), x = { n: ten, h, t: tt, l: L }, m = C.ma >= 0 ? r[C.ma].replace(/\.0$/, '').replace(/\D/g, '') : ''; if (m) x.ma = m; if (C.ns >= 0 && nx(r[C.ns])) x.ns = nx(r[C.ns]); if (C.g >= 0 && r[C.g]) x.g = /^(nữ|nu|x|f)/i.test(r[C.g]) ? 'Nữ' : 'Nam'; if (C.no >= 0 && r[C.no]) x.no = r[C.no];
      const M = C.mon >= 0 && r[C.mon] ? docCa(r[C.mon]).L.flat() : C.cot.filter(([j]) => /^(x|có|1|v)$/i.test(r[j] || '')).map(c => c[1]); if (M.length) x.mon = [...new Set(M)]; O.push(x);
    }
    const da = new Set(); return O.filter(x => { const k = x.ma || x.n + '|' + x.l + '|' + (x.ns || ''); return !da.has(k) && da.add(k); });
  }
  const diemSo = v => { if (typeof v === 'number') return v; const s = sach(v).replace(',', '.'); return /^\d{1,2}(\.\d{1,3})?$/.test(s) ? +s : null; };
  // đọc bảng điểm: cột Mã phách, STT, Điểm (lặp nhiều cụm trên một hàng cũng được); mã phách có thể chỉ ghi một lần ở đầu bảng
  const maPh = v => { const m = sach(v).toUpperCase().replace(/^(MÃ )?PHÁCH\s*:?\s*/, '').match(/^([A-Z]{1,2})\s*[-.]?\s*(\d{1,3})$/); return m ? m[1] + +m[2] : ''; };
  function docPhach(B) {
    const O = []; let C = null, chung = '', tieu = '', truoc = [];
    B.forEach((r, i) => {
      const t = r.map(khongDau), l = r.map(sach).join(' '), cap = [], m0 = khongDau(l).match(/ma phach\s*:?\s*([a-z]{1,2})\s*[-.]?\s*(\d{1,3})(?!\d)/); if (m0) { chung = m0[1].toUpperCase() + +m0[2]; truoc = []; }
      t.forEach((c, j) => { if (c.length > 25 || !/^(stt|tt|so tt|so thu tu|thu tu)\b/.test(c)) return; let k = -1; for (let q = j + 1; q < t.length && !/^(stt|tt|so tt|so thu tu|thu tu)\b|phach/.test(t[q]); q++) if (/diem/.test(t[q])) { k = q; break; } let a = -1; for (let q = j - 1; q >= 0 && !/diem/.test(t[q]); q--) if (/phach/.test(t[q])) { a = q; break; } if (a < 0) for (let q = j + 1; q < k; q++) if (/phach/.test(t[q])) a = q; if (k > 0) cap.push([a, j, k]); });
      if (cap.length) { C = cap; truoc = []; return; }
      if (!C) { // không có hàng tiêu đề: nhận hàng "A5 | 1 | 7,5"
        const x = r.map(sach).filter(v => v !== ''), k = maPh(x[0]); if (k && x.length >= 2 && x.length <= 4 && /^\d{1,2}$/.test(x[1])) { O.push({ p: k, i: +x[1], d: x[2] || '', v: diemSo(x[2] ?? ''), dong: i + 1 }); return; } tieu += ' ' + l; return; }
      C.forEach(([a, b, c], j) => { const p = a >= 0 ? maPh(r[a]) : '', q = sach(r[b]).replace(/\.0+$/, ''); if (p) truoc[j] = p; const ma = p || (a >= 0 && sach(r[a]) ? '' : truoc[j] || chung); if (!/^\d{1,3}$/.test(q)) return; const d = sach(r[c]); if (ma || d) O.push({ p: ma, i: +q, d, v: diemSo(r[c]), dong: i + 1 }); });
    });
    return { co: !!C || O.length > 0, L: O, tieu: sach(tieu) };
  }
  // đọc điểm thi nói: tìm học sinh theo SBD, mã học sinh, hoặc họ tên và lớp; có cột Tổng thì lấy cột Tổng, có nhiều phần thì cộng lại
  function docNoi(B, lopMd = '') {
    const O = []; let C = null, lop = lopMd; const LP = /\b(1[012]\s?[A-ZĐ]\s?\d{1,2})\b/i;
    B.forEach((r0, i) => { const r = r0.map(sach), t = r.map(khongDau), f = re => t.findIndex(x => re.test(x)), l = r.filter(Boolean);
      const s = f(/^(sbd|so bao danh|so bd)/), ma = f(/^ma (hs|hoc sinh)/), n = f(/^(ho va ten|ho ten|ho, ten|ten hoc sinh|ten thi sinh|thi sinh|ho dem|ho lot|ho$|ho va$|ho va dem|full name|name)/), lo = f(/^(lop|class)/), sau = Math.max(s, ma, n);
      if ((s >= 0 || ma >= 0 || n >= 0) && l.length > 1) { const P = t.map((x, j) => [x, j]).filter(([x, j]) => j > sau && x), tim = re => P.filter(x => re.test(x[0])).map(x => x[1]); let D = tim(/^(tong|total)/).slice(-1); if (!D.length) D = tim(/noi|speaking/).slice(-1); if (!D.length) D = tim(/^(part|phan|p)\s*\d|fluen|pronun|vocab|gramm|content|coheren|phat am|tu vung|ngu phap|luu loat|noi dung/); if (!D.length) D = tim(/diem|score|mark/).slice(-1); if (D.length) { const te = f(/^ten$/); C = { s, ma, n, n2: te > n ? te : n >= 0 && n + 1 < t.length && !t[n + 1] ? n + 1 : -1, lo, D }; const m = l.join(' ').match(LP); if (m) lop = m[1].replace(/\s/g, '').toUpperCase(); return; } }
      if (l.length < 4 && l.length) { const m = l.join(' ').match(/(?:lớp|class)\s*:?\s*(1[012]\s?[A-ZĐ]\s?\d{1,2})/i); if (m) { lop = m[1].replace(/\s/g, '').toUpperCase(); return; } } if (!C) return;
      const x = { s: C.s >= 0 ? r[C.s] : '', ma: C.ma >= 0 ? r[C.ma].replace(/\.0$/, '').replace(/\D/g, '') : '', n: C.n >= 0 ? sach(r[C.n] + ' ' + (C.n2 >= 0 ? r[C.n2] : '')) : '', l: (C.lo >= 0 && r[C.lo] || lop).replace(/\s/g, '').toUpperCase(), dong: i + 1 }; if (!(/\d/.test(x.s) || x.ma.length > 5 || /\p{L}+\s+\p{L}/u.test(x.n))) return;
      const V = C.D.map(j => r[j]).filter(v => v !== ''); if (!V.length) return; x.d = V.join(' + '); if (V.some(v => /^(v|vang|vắng)$/i.test(v))) x.vang = 1; const q = C.D.map(j => diemSo(r0[j])).filter(v => v !== null); x.v = q.length === V.length ? +q.reduce((a, b) => a + b, 0).toFixed(3) : null; O.push(x); });
    return { co: !!C, L: O };
  }
  // ---- file điểm ----
  const cotDich = (kq, r1, r2, ky) => { // hàng tiêu đề và hàng phụ
    const a = r1.map(khongDau), b = r2.map(khongDau); let i = -1;
    if (/^gk/.test(ky)) i = a.findIndex(x => /dd?ggk/.test(x)); else if (/^ck/.test(ky)) i = a.findIndex(x => /dd?gck/.test(x));
    if (i < 0) i = a.findIndex(x => /^diem( thi)?$/.test(x)); if (i < 0 && kq) i = b.findIndex(x => x === (/^gk/.test(ky) ? 'gk1' : 'ck1')); return i; };
  // tra: hàm (khối, môn, học sinh) -> điểm hoặc null. Chỉ ghi đúng cột điểm thi, các ô khác giữ nguyên.
  function dienSo(X, w, tenTep, DS, tra, ky) {
    const R = []; for (const ten of w.SheetNames) {
      const s = w.Sheets[ten]; if (!s || !s['!ref']) continue; const g = X.utils.decode_range(s['!ref']), o = (r, c) => { const x = s[X.utils.encode_cell({ r, c })]; return x ? sach(x.w ?? x.v) : ''; }; let h = -1, cMa = -1, cS = -1, cT = -1, cN = -1, tieu = '';
      for (let r = 0; r <= Math.min(g.e.r, 25); r++) { const L = []; for (let c = 0; c <= g.e.c; c++) L.push(o(r, c)); const k = L.map(khongDau), a = k.findIndex(x => /^ma (hoc sinh|hs)$/.test(x)), b = k.findIndex(x => /^(so bao danh|sbd)$/.test(x)); if ((a >= 0 || b >= 0) && k.some(x => /ho va ten|ho ten/.test(x))) { h = r; cMa = a; cS = b; cT = k.findIndex(x => /ho va ten|ho ten/.test(x)); cN = k.findIndex(x => /ngay sinh/.test(x)); break; } tieu += ' ' + L.filter(Boolean).join(' '); }
      if (h < 0) continue; const hang = r => { const L = []; for (let c = 0; c <= g.e.c; c++) L.push(o(r, c)); return L; }, dich = cotDich(1, hang(h), hang(h + 1), ky);
      const mon = monTu(tieu) || monTu(ten) || monTu(tenTep), lop = (tieu.match(/Lớp\s*:?\s*(1[012][A-ZĐ]\d{1,2})/i) || (ten + ' ' + tenTep).replace(/_/g, ' ').match(/\b(1[012][a-zđ]\d{1,2})\b/i) || [])[1]?.toUpperCase(), khoi = lop?.slice(0, 2) || (tieu.match(/(?:khối|K)\s*(1[012])/i) || [])[1];
      const q = { tep: tenTep, sheet: ten, mon, lop, khoi, n: 0, dien: 0, trong: [], la: [], doi: [], ghi: [] }; R.push(q); if (!mon) { q.loi = 'không thấy tên môn'; continue; } if (dich < 0) { q.loi = 'không thấy cột điểm ' + (/^gk/.test(ky) ? 'giữa kì' : 'cuối kì'); continue; }
      const KH = khoi ? [khoi] : ['10', '11', '12'], tat = KH.flatMap(k => DS[k].map(x => [k, x]));
      for (let r = h + 1; r <= g.e.r; r++) {
        const ma = cMa >= 0 ? o(r, cMa).replace(/\D/g, '') : '', sb = cS >= 0 ? o(r, cS).replace(/\D/g, '') : '', ht = sach(o(r, cT) + ' ' + (cT + 1 !== cN && cT + 1 !== dich && !/\d/.test(o(r, cT + 1)) ? o(r, cT + 1) : '')); if (!(ma.length >= 6 || sb) || !ht) continue; q.n++;
        const ns = cN >= 0 ? o(r, cN) : '', kn = khongDau(ht); let T = ma.length >= 6 ? tat.filter(x => String(x[1].ma || '') === ma) : []; if (!T.length) { T = tat.filter(x => khongDau(x[1].n) === kn && (!lop || x[1].l === lop)); if (T.length > 1 && ns) T = T.filter(x => x[1].ns === ns); if (T.length === 1 && T[0][1].ma && ma.length >= 6 && String(T[0][1].ma) !== ma) T = []; }
        if (T.length !== 1) { q.la.push(ht); continue; } if (T[0][1].p && !T[0][1].p[mon]) { q.n--; q.ngoai = (q.ngoai || 0) + 1; continue; } const v = tra(T[0][0], mon, T[0][1]); if (v === null || v === undefined || v === '') { q.trong.push(ht); continue; }
        const dc = X.utils.encode_cell({ r, c: dich }), cu = s[dc], c0 = cu && cu.v !== '' && cu.v !== undefined ? diemSo(cu.v) : null; if (c0 !== null && Math.abs(c0 - v) > 1e-6) q.doi.push(`${ht}: ${c0} thành ${v}`); const m = { t: 'n', v }; if (cu?.s) m.s = cu.s; s[dc] = m; q.ghi.push([r, dich, v]); q.dien++; if (dich > g.e.c) { g.e.c = dich; s['!ref'] = X.utils.encode_range(g); } }
    } return R;
  }
  // file điểm thi của một kỳ: mỗi hàng một số báo danh, một cột Điểm hoặc mỗi môn một cột
  function dienThi(X, w, k, m, DS, tra) {
    const ten = w.SheetNames[0], s = w.Sheets[ten], g = X.utils.decode_range(s['!ref']), o = (r, c) => { const x = s[X.utils.encode_cell({ r, c })]; return x ? sach(x.v) : ''; }; let h = -1, cS = -1; for (let r = 0; r <= 12 && h < 0; r++) for (let c = 0; c <= g.e.c; c++) if (khongDau(o(r, c)) === 'so bao danh') { h = r; cS = c; }
    const q = { sheet: ten, khoi: k, dien: 0, n: 0, thieu: [], ghi: [], mon: {} }; if (h < 0) return q; const C = []; for (let c = cS + 1; c <= g.e.c; c++) { const t = o(h, c), x = khongDau(t) === 'diem' ? m : THUTU.includes(t) ? t : t === 'GDCD' ? 'KTPL' : ''; if (x) C.push([c, x]); }
    const A = new Map(DS[k].map(x => [+String(x.s).replace(/\D/g, ''), x])); for (let r = h + 1; r <= g.e.r; r++) { const x = A.get(+o(r, cS)); if (!o(r, cS)) continue; for (const [c, mm] of C) { if (!x) { q.thieu.push(o(r, cS)); break; } if (!x.p[mm]) continue; q.n++; const v = tra(k, mm, x); if (v === null || v === undefined) continue; q.ghi.push([r, c, v]); q.dien++; q.mon[mm] = (q.mon[mm] || 0) + 1; } }
    return q;
  }
  const slug = t => khongDau(t).replace(/[^a-z0-9]+/g, '_');
  // ghi điểm thẳng vào file .xls gốc: chỉ thay đúng các ô điểm, mọi thứ khác (định dạng, công thức, trang tính) giữ nguyên từng byte
  function ghiXls(X, buf, G) { // G: {tên trang tính: [[hàng, cột, điểm]]}
    const cfb = X.CFB.read(new Uint8Array(buf), { type: 'array' }), e = X.CFB.find(cfb, 'Workbook') || X.CFB.find(cfb, 'Book'); if (!e) return null; const u = Uint8Array.from(e.content), d = new DataView(u.buffer), RA = [], BS = []; let dai = 0, p = 0, ten = '', trong = 0; const them = a => { RA.push(a); dai += a.length; }, vt = new Map(), daGhi = {};
    const so8 = (r, c, x, v) => { const a = new Uint8Array(18), z = new DataView(a.buffer); z.setUint16(0, 0x203, true); z.setUint16(2, 14, true); z.setUint16(4, r, true); z.setUint16(6, c, true); z.setUint16(8, x, true); z.setFloat64(10, v, true); return a; }, o8 = (r, c, x, v) => { if (v !== null) return so8(r, c, x, v); const a = new Uint8Array(10), z = new DataView(a.buffer); z.setUint16(0, 0x201, true); z.setUint16(2, 6, true); z.setUint16(4, r, true); z.setUint16(6, c, true); z.setUint16(8, x, true); return a; }, O = {}; for (const t in G) { O[t] = new Map(G[t].map(([r, c, v]) => [r * 256 + c, v])); daGhi[t] = 0; }
    while (p + 4 <= u.length) { const t = d.getUint16(p, true), n = d.getUint16(p + 2, true); if (!t && !n) break; const k = u.subarray(p, p + 4 + n);
      if (t === 0x85) { const L = u[p + 10], r = u[p + 11] & 1; let s = ''; for (let i = 0; i < L; i++) s += String.fromCharCode(r ? d.getUint16(p + 12 + i * 2, true) : u[p + 12 + i]); BS.push({ s, cu: d.getUint32(p + 4, true), o: dai + 4 }); }
      if (t === 0x809) { const b = BS.find(b => b.cu === p); if (b) { b.moi = dai; ten = b.s; } }
      if (t === 0x20b || t === 0xd7) { p += 4 + n; continue; } // chỉ mục hàng, không bắt buộc, sai chỗ khi ô đổi độ dài
      const M = O[ten];
      if (M && [0x201, 0x203, 0x27e, 0xfd, 0x204, 6].includes(t)) { const r = d.getUint16(p + 4, true), c = d.getUint16(p + 6, true), v = M.get(r * 256 + c); if (v !== undefined) { them(o8(r, c, d.getUint16(p + 8, true), v)); daGhi[ten]++; p += 4 + n; if (t === 6 && d.getUint16(p, true) === 0x207) p += 4 + d.getUint16(p + 2, true); /* bỏ luôn chuỗi kết quả của công thức */ continue; } }
      if (M && (t === 0xbe || t === 0xbd)) { const r = d.getUint16(p + 4, true), c0 = d.getUint16(p + 6, true), w = t === 0xbe ? 2 : 6, m = (n - 6) / w; if ([...Array(m).keys()].some(i => M.has(r * 256 + c0 + i))) { for (let i = 0; i < m; i++) { const q = p + 8 + i * w, x = d.getUint16(q, true), v = M.get(r * 256 + c0 + i); if (v !== undefined) { them(o8(r, c0 + i, x, v)); daGhi[ten]++; } else { const a = new Uint8Array(t === 0xbe ? 10 : 14), z = new DataView(a.buffer); z.setUint16(0, t === 0xbe ? 0x201 : 0x27e, true); z.setUint16(2, a.length - 4, true); z.setUint16(4, r, true); z.setUint16(6, c0 + i, true); a.set(u.subarray(q, q + w), 8); them(a); } } p += 4 + n; continue; } }
      them(k.slice()); p += 4 + n; }
    if (Object.keys(G).some(t => daGhi[t] !== G[t].length) || BS.some(b => b.moi === undefined)) return null; const o = new Uint8Array(dai); let q = 0; for (const a of RA) { o.set(a, q); q += a.length; } const z = new DataView(o.buffer); BS.forEach(b => z.setUint32(b.o, b.moi, true));
    e.content = o; e.size = o.length; return new Uint8Array(X.CFB.write(cfb, { type: 'array', fileType: 'cfb' }));
  }
  // chưa có file mẫu của học kỳ: dựng file cả khối một môn cùng bố cục, mỗi lớp một trang tính
  function dungSo(X, k, m, DS, tra, ky, nam) {
    const hk = /2$/.test(ky) ? 2 : 1, gk = /^gk/.test(ky), w = X.utils.book_new(), M = (r, c, r2, c2) => ({ s: { r, c }, e: { r: r2, c: c2 } }); let n = 0;
    for (const l of [...new Set(DS.map(h => h.l))].sort(soLop)) {
      const A = [...(root.KT.truong || ['SỞ GIÁO DỤC VÀ ĐÀO TẠO TP. ĐỒNG NAI', 'TRƯỜNG THPT HOÀNG DIỆU']).map(t => [t]), [`BẢNG ĐIỂM CHI TIẾT - MÔN ${VN[m].toUpperCase()} - HỌC KỲ ${hk} - NĂM HỌC ${nam}`], [`Khối ${k} - Lớp ${l}`], [], ['STT', 'Mã học sinh', 'Họ và tên', '', 'Ngày sinh', 'ĐĐGtx', '', '', '', 'ĐĐGgk', 'ĐĐGck', 'ĐTB \nmhk', 'Nhận xét', 'HKI', 'HKII', 'CN'], ['', '', '', '', '', 'TX1', 'TX2', 'TX3', 'TX4', 'GK' + hk, 'CK' + hk]];
      DS.filter(h => h.l === l).forEach((h, i) => { const [ho, t] = tach(h), v = tra(k, m, h), r = [i + 1, h.ma ? +h.ma : '', ho, t, h.ns || '', '', '', '', '', '', '']; if (v !== null && v !== undefined) { r[gk ? 9 : 10] = v; n++; } A.push(r); });
      const s = X.utils.aoa_to_sheet(A); s['!merges'] = [M(0, 0, 0, 11), M(1, 0, 1, 11), M(2, 0, 2, 11), M(3, 0, 3, 9), M(5, 0, 6, 0), M(5, 1, 6, 1), M(5, 2, 6, 3), M(5, 4, 6, 4), M(5, 5, 5, 8), ...[11, 12, 13, 14, 15].map(c => M(5, c, 6, c))]; s['!cols'] = [5, 13, 20, 8, 11, 6, 6, 6, 6, 7, 7, 7, 22, 6, 6, 6].map(wch => ({ wch })); X.utils.book_append_sheet(w, s, (slug(VN[m]) + '_' + l.toLowerCase()).slice(-31)); }
    return { w, n };
  }
  const tenSo = (k, m) => `so_diem_khoi_${k}_mon_${slug(VN[m])}.xls`;

  // ---- Excel có kẻ khung, chữ Times New Roman, ngắt trang để in luôn ----
  const x = s => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';'), cot = n => { let s = ''; for (n++; n; n = (n - 1) / 26 | 0) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };
  const KD = ['', 'td', 'dam', 'giua', 'dau', 'o', 'og', 'nho', 'ph', 'nhap', 'ghi']; // tên kiểu theo thứ tự cellXfs
  const STY = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="5"><font><sz val="12"/><name val="Times New Roman"/></font><font><b/><sz val="14"/><name val="Times New Roman"/></font><font><b/><sz val="12"/><name val="Times New Roman"/></font><font><i/><sz val="11"/><name val="Times New Roman"/></font><font><b/><sz val="13"/><name val="Times New Roman"/></font></fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE9E4F7"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFF7D1"/></patternFill></fill></fills><borders count="2"><border/><border><left style="thin"/><right style="thin"/><top style="thin"/><bottom style="thin"/></border></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="11">${[[0, 0, 0, 'left'], [1, 0, 0, 'center'], [2, 0, 0, 'left'], [0, 0, 0, 'center'], [2, 2, 1, 'center'], [0, 0, 1, 'left'], [0, 0, 1, 'center'], [3, 0, 0, 'center'], [4, 0, 1, 'center'], [4, 3, 1, 'center'], [3, 0, 0, 'left']].map(([f, l, b, h]) => `<xf fontId="${f}" fillId="${l}" borderId="${b}" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="${h}" vertical="center"${l === 2 || b ? ' wrapText="1"' : ''}/></xf>`).join('')}</cellXfs></styleSheet>`;
  // sheet: {ten, cot:[rộng], hang:[[ô|{v,s}]|{cao,o:[..]}], gop:['A1:B1'], ngat:[hàng], ngang}
  async function excel(S) {
    const z = new JSZip(), da = new Set(), ten = S.map(s => { let t = s.ten.replace(/[\\\/?*\[\]:]/g, ' ').slice(0, 31), i = 2; while (da.has(t.toLowerCase())) t = t.slice(0, 27) + ' ' + i++; da.add(t.toLowerCase()); return t; });
    z.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${S.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`);
    z.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
    z.file('xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${ten.map((t, i) => `<sheet name="${x(t)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`);
    z.file('xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${S.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${S.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`); z.file('xl/styles.xml', STY);
    S.forEach((s, i) => { const H = s.hang.map((h, r) => { const o = Array.isArray(h) ? h : h.o; return `<row r="${r + 1}"${h.cao || o.some(c => c?.s === 'dau') ? ` ht="${h.cao || 33}" customHeight="1"` : ''}>${o.map((c, j) => { if (c === null || c === undefined) return ''; const v = typeof c === 'object' ? c.v : c, k = typeof c === 'object' ? Math.max(0, KD.indexOf(c.s)) : 0, a = `r="${cot(j)}${r + 1}" s="${k}"`; return v === '' || v === undefined || v === null ? `<c ${a}/>` : typeof v === 'number' ? `<c ${a}><v>${v}</v></c>` : `<c ${a} t="inlineStr"><is><t xml:space="preserve">${x(v)}</t></is></c>`; }).join('')}</row>`; }).join('');
      z.file(`xl/worksheets/sheet${i + 1}.xml`, `<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0" showGridLines="0">${s.dong ? `<pane ySplit="${s.dong}" topLeftCell="A${s.dong + 1}" activePane="bottomLeft" state="frozen"/>` : ''}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="${s.cao || 19}" customHeight="1"/><cols>${s.cot.map((w, j) => `<col min="${j + 1}" max="${j + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${H}</sheetData>${s.gop?.length ? `<mergeCells count="${s.gop.length}">${s.gop.map(g => `<mergeCell ref="${g}"/>`).join('')}</mergeCells>` : ''}<pageMargins left="0.45" right="0.4" top="0.45" bottom="0.4" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="${s.ngang ? 'landscape' : 'portrait'}" fitToWidth="1" fitToHeight="0"/>${s.ngat?.length ? `<rowBreaks count="${s.ngat.length}" manualBreakCount="${s.ngat.length}">${s.ngat.map(b => `<brk id="${b}" max="16383" man="1"/>`).join('')}</rowBreaks>` : ''}</worksheet>`); });
    return z.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
  }
  root.KT = { CHU, dienThi, docNoi, maPh, ghiXls, tenSo, THUTU, VN, MAU, monTu, tach, xepTen, soLop, docCa, chiaPhong, soBd, xep, docHs, taoPhach, docPhach, diemSo, dienSo, dungSo, excel, khongDau, slug };
})(typeof window === 'undefined' ? globalThis : window);
