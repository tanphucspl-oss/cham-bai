// Đọc danh sách học sinh từ Excel: danh sách niêm yết theo phòng, theo môn, hay danh sách lớp thường
(function (root) {
  const sach = v => String(v ?? '').replace(/\s+/g, ' ').trim(), so = s => Number(String(s).replace(/\D/g, '')) || 0;
  const MONS = [[/^to[áa]n/i, 'Toán'], [/^v[ăa]n|ngữ văn/i, 'Ngữ văn'], [/ng\.?\s*ngữ|ngoại ngữ|tiếng anh|^anh$/i, 'Tiếng Anh'], [/^l[íý]$|vật l/i, 'Vật lí'], [/^h[óo][áa]?/i, 'Hóa học'], [/^sinh/i, 'Sinh học'], [/^s[ửu]$|lịch sử/i, 'Lịch sử'], [/^đ[ịi]a/i, 'Địa lí'], [/ktpl|gdkt|kinh tế/i, 'KTPL'], [/^tin/i, 'Tin học'], [/công nghệ|^cn/i, 'Công nghệ']];
  const chuanMon = m => { m = sach(m); return (MONS.find(x => x[0].test(m)) || [])[1] || m; };
  function docDs(bang) { // bang: [[ô,...],...] -> {hs:[{s,n,l,k,p}], loi}
    const H = new Map(); let C = null, ph = '', mon = '', tuSo = 0; const boSo = new Map();
    for (const r0 of bang) {
      const r = r0.map(sach), l = r.join(' '), t = r.map(c => c.toLowerCase());
      const a = l.match(/Phòng(?:\s+thi)?(?:\s+số)?\s*:?\s*([\wÀ-ỹ]+)/i), b = l.match(/Môn(?:\s+thi)?\s*:?\s*([^-–|:]+?)\s*(?:[-–|]|$)/i);
      const c = { s: t.findIndex(x => /^(sbd|số báo danh|số bd|mã hs|mã học sinh)/.test(x)), n: t.findIndex(x => /^(họ|họ và tên|họ tên|họ, tên|tên học sinh|tên hs|thí sinh|họ đệm)/.test(x)), t: t.findIndex(x => /^tên$/.test(x)), l: t.findIndex(x => /^(lớp|tên lớp)/.test(x)), p: t.findIndex(x => /^phòng/.test(x)), g: t.findIndex(x => /^môn/.test(x)) };
      if (c.n >= 0 && (c.s >= 0 || c.l >= 0) && r.filter(Boolean).length > 2) { c.n2 = c.t < 0 && !t[c.n + 1] ? c.n + 1 : c.t !== c.n ? c.t : -1; C = c; continue; }
      if (!C) { if (a) ph = a[1]; if (b) mon = chuanMon(b[1]); continue; }
      if (r.filter(Boolean).length < 4 && (a || b) || /Phòng.+Môn/i.test(l)) { if (a) ph = a[1]; if (b) mon = chuanMon(b[1]); continue; }
      const n = sach(r[C.n] + ' ' + (C.n2 > 0 ? r[C.n2] : '')), lop = C.l >= 0 ? r[C.l].replace(/\s/g, '') : ''; let s = C.s >= 0 ? r[C.s] : '';
      if (!/\p{L}{2,}.*\s.*\p{L}/u.test(n) || /\d/.test(n) || C.s >= 0 && !/\d/.test(s) || C.l >= 0 && !lop) continue;
      const k = (lop.match(/^\D{0,2}(\d{1,2})/) || [])[1] || 'Khác'; if (C.s < 0) s = String(++tuSo).padStart(8, '0'); const id = k + '|' + s, x = H.get(id) || { s, n, l: lop, k, p: {} }; H.set(id, x);
      const phong = C.p >= 0 ? r[C.p] : ph, M = C.g >= 0 && !mon ? r[C.g].split(/[,;+]/).map(chuanMon).filter(Boolean) : mon ? [mon] : []; M.forEach(m => x.p[m] = phong); if (!M.length && phong) x.ph = phong;
    }
    const D = {}, trung = new Set(); for (const x of H.values()) { (D[x.k] ??= []).push(x); const q = x.k + '|' + so(x.s); if (boSo.has(q)) trung.add(x.s); boSo.set(q, 1); }
    return { D, n: H.size, tuSo, trung: [...trung] };
  }

  root.UT = { docDs };
})(window);
