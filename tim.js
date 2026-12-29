// tìm phiếu trong khung hình camera: dò 4 ô vuông đen ở mọi cỡ, rồi nắn riêng tờ phiếu về ảnh đứng 1240 điểm
(function (root) {
  const TL = 1.44;
  function o4(g, w, h) { // các ô đen đặc, nằm trên nền giấy sáng
    const T = 24, tw = Math.ceil(w / T), th = Math.ceil(h / T), A = new Float32Array(tw * th), hs = new Uint32Array(64);
    for (let ty = 0; ty < th; ty++) for (let tx = 0; tx < tw; tx++) { hs.fill(0); let n = 0; for (let y = ty * T; y < Math.min(h, ty * T + T); y += 2) for (let x = tx * T; x < Math.min(w, tx * T + T); x += 2) { hs[g[y * w + x] >> 2]++; n++; } let c = 0, v = 63; while (v > 0 && (c += hs[v]) < n * .25) v--; A[ty * tw + tx] = v * 4 + 2; }
    const N = new Float32Array(tw * th); for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) { let m = 40; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) if (y + j >= 0 && y + j < th && x + i >= 0 && x + i < tw) m = Math.max(m, A[(y + j) * tw + x + i]); N[y * tw + x] = m; }
    const B = new Uint8Array(w * h); for (let y = 0; y < h; y++) { const r = (y / T | 0) * tw; for (let x = 0; x < w; x++) if (g[y * w + x] < .58 * N[r + (x / T | 0)]) B[y * w + x] = 1; }
    const S = Math.min(w, h), L = [], st = new Int32Array(w * h), mx = (.05 * S) | 0, mn = Math.max(5, .006 * S);
    for (let i0 = 0; i0 < w * h; i0++) if (B[i0] === 1) {
      let sp = 0, n = 0, a = w, b = 0, c = h, d = 0, sx = 0, sy = 0; st[sp++] = i0; B[i0] = 2;
      while (sp) { const i = st[--sp], x = i % w, y = (i / w) | 0; n++; sx += x; sy += y; if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y; if (x > 0 && B[i - 1] === 1) { B[i - 1] = 2; st[sp++] = i - 1; } if (x < w - 1 && B[i + 1] === 1) { B[i + 1] = 2; st[sp++] = i + 1; } if (y > 0 && B[i - w] === 1) { B[i - w] = 2; st[sp++] = i - w; } if (y < h - 1 && B[i + w] === 1) { B[i + w] = 2; st[sp++] = i + w; } }
      const bw = b - a + 1, bh = d - c + 1; if (bw < mn || bh < mn || bw > mx || bh > mx || bw / bh < .6 || bw / bh > 1.67 || n < .6 * bw * bh) continue;
      // vành ngoài phải sáng
      const X = sx / n, Y = sy / n, r = Math.max(bw, bh) * .95; let s = 0, k = 0; for (let t = 0; t < 12; t++) { const x = X + r * Math.cos(t * Math.PI / 6) | 0, y = Y + r * Math.sin(t * Math.PI / 6) | 0; if (x < 0 || y < 0 || x >= w || y >= h) continue; k++; s += g[y * w + x] > .62 * N[(y / T | 0) * tw + (x / T | 0)]; } if (k < 8 || s < k * .75) continue;
      L.push([X, Y, Math.sqrt(n)]);
    }
    return L;
  }
  function tim(g, w, h, n = 3) { // trả về vài bộ 4 góc khả dĩ nhất
    const L = o4(g, w, h); if (L.length < 4 || L.length > 900) return [];
    const O = 64, G = new Map(), kh = (x, y) => (y / O | 0) * 1000 + (x / O | 0); L.forEach((p, i) => { const k = kh(p[0], p[1]); (G.get(k) || G.set(k, []).get(k)).push(i); });
    const gan = (x, y, R) => { const r = []; for (let b = Math.floor((y - R) / O); b <= (y + R) / O; b++) for (let a = Math.floor((x - R) / O); a <= (x + R) / O; a++) for (const i of G.get(b * 1000 + a) || []) if (Math.hypot(L[i][0] - x, L[i][1] - y) < R) r.push(i); return r; };
    const Q = []; for (let i = 0; i < L.length; i++) for (let j = 0; j < L.length; j++) { if (i === j) continue; const p = L[i], q = L[j], dx = q[0] - p[0], dy = q[1] - p[1], D = Math.hypot(dx, dy); if (D < .3 * Math.min(w, h)) continue; const c1 = p[2] / D, c2 = q[2] / D; if (c1 < .011 || c1 > .04 || c2 < .011 || c2 > .04 || p[2] / q[2] > 1.6 || q[2] / p[2] > 1.6) continue;
      const nx = -dy * TL, ny = dx * TL; // quay cùng chiều kim đồng hồ trên ảnh: p, q, r, s
      for (const s of gan(p[0] + nx, p[1] + ny, .24 * D)) for (const r of gan(q[0] + nx, q[1] + ny, .24 * D)) { if (r === s) continue; const a = L[s], b = L[r], M = [p[2], q[2], a[2], b[2]], cl = Math.max(...M) / Math.min(...M); if (cl > 1.9) continue; const d2 = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d2 / D > 1.35 || D / d2 > 1.35) continue;
        const l1 = Math.hypot(a[0] - p[0], a[1] - p[1]), l2 = Math.hypot(b[0] - q[0], b[1] - q[1]), tl = (l1 + l2) / (D + d2); if (tl < 1.15 || tl > 1.75 || l1 / l2 > 1.35 || l2 / l1 > 1.35) continue;
        Q.push({ q: [p, q, b, a].map(v => [v[0], v[1]]), d: (cl - 1) + 3 * Math.abs(tl - TL) + 2 * Math.abs(D / d2 - 1) + 2 * Math.abs(l1 / l2 - 1) - 2.2 * (D + d2) / 2 / Math.min(w, h) }); } }
    Q.sort((a, b) => a.d - b.d); const R = []; for (const x of Q) { if (R.length >= n) break; if (R.every(y => [0, 1, 2, 3].some(k => k !== 0 && 0) || !cung(x.q, y.q))) R.push(x); } return R.map(x => x.q);
  }
  const cung = (a, b) => a.every(p => b.some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 6));
  const W = 1240, H = 1754, GO = [[76, 122], [1164, 122], [1164, 1689], [76, 1689]];
  // nắn: s ảnh gốc (k kênh), q 4 góc trên ảnh gốc; trả về ảnh W x H cùng số kênh
  function nan(s, w, h, k, q) { const f = root.OMR.phep(GO, q), o = k === 4 ? new Uint8ClampedArray(W * H * 4) : new Uint8Array(W * H); if (!f) return null; const [a, b] = f(0, 0); let p = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const [u, v] = f(x, y), i = u | 0, j = v | 0; if (u < 0 || v < 0 || i >= w - 1 || j >= h - 1) { if (k === 4) { o[p] = o[p + 1] = o[p + 2] = 230; o[p + 3] = 255; p += 4; } else o[p++] = 230; continue; } const e = u - i, g = v - j, n = (j * w + i) * k, m = n + w * k; if (k === 4) { for (let c = 0; c < 3; c++) o[p++] = (s[n + c] * (1 - e) + s[n + 4 + c] * e) * (1 - g) + (s[m + c] * (1 - e) + s[m + 4 + c] * e) * g; o[p++] = 255; } else o[p++] = (s[n] * (1 - e) + s[n + 1] * e) * (1 - g) + (s[m] * (1 - e) + s[m + 1] * e) * g; }
    return o; }
  const api = { tim, nan, o4, W, H }; if (typeof module !== 'undefined') module.exports = api; root.TIM = api;
})(typeof window === 'undefined' ? globalThis : window);
