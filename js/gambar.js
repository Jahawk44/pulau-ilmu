/* Gambar: ikon, Pipo, hadiah, pulau, huruf berwarna, alat bantu hitung */
'use strict';
const svg = (vb, isi, x = '') => `<svg viewBox="${vb}" ${x} aria-hidden="true">${isi}</svg>`;
const garis = d => svg('0 0 24 24', `<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${d}</g>`);
const IKON = {
  buku: garis('<path d="M12 6.500C10 5 7 4.500 3.500 5v13c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500v13"/>'),
  tutup: garis('<path d="M6 6l12 12M18 6L6 18"/>'), kembali: garis('<path d="M15 5l-7 7 7 7"/>'), lanjut: garis('<path d="M9 5l7 7-7 7"/>'),
  suara: garis('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 010 6M18 6.5a8 8 0 010 11"/>'),
  ok: garis('<path d="M5 12.5l4.5 4.5L19 7.5"/>'), hapus: garis('<path d="M9 6h11v12H9l-6-6zM12.5 10l4 4M16.5 10l-4 4"/>'),
  lampu: garis('<path d="M9 17h6M10 20.5h4M12 3a6 6 0 00-3.6 10.8c.6.5.9 1.1.9 1.9V17h5.4v-1.300c0-.8.3-1.400.9-1.900A6 6 0 0012 3z"/>'),
  kunci: garis('<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 018 0v3"/>'),
  orang: garis('<circle cx="9" cy="8" r="3.200"/><path d="M3.500 19c0-3 2.500-5 5.500-5s5.500 2 5.500 5"/><circle cx="17" cy="10" r="2.300"/><path d="M16.500 14.500c2.500 0 4 1.600 4 4"/>'),
  ulang: garis('<path d="M5 12a7 7 0 107-7H8M11 2L8 5l3 3"/>'), rekam: garis('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0013 0M12 18v3"/>'),
};
const PIPO = svg('0 0 120 104', `<ellipse cx="62" cy="97" rx="42" ry="5" fill="#3d384614"/><path d="M96 66q16 0 17 9-10 4-20-2z" fill="#A7C3A0"/><path d="M38 82q-3 13 8 14 9 0 9-12zM74 84q0 13 10 12 10-1 7-15z" fill="#A7C3A0"/><path d="M28 80c0-30 18-46 38-46s36 18 36 44c0 8-74 10-74 2z" fill="#D9A98F"/><path d="M52 42l14-4 14 5 2 16-15 8-17-8zM50 59L33 66M82 59l15 6M67 67v17" fill="#E6C0A6" stroke="#C48F74" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"/><path d="M26 80q40 9 78-1l-2 7q-36 8-73 1z" fill="#F3DDBB"/><path d="M36 78C30 66 34 58 30 50" stroke="#A7C3A0" stroke-width="18" stroke-linecap="round" fill="none"/><circle cx="27" cy="39" r="21" fill="#B7D0B0"/><ellipse cx="13" cy="46" rx="4.500" ry="3" fill="#EBB9AC"/><ellipse cx="38" cy="47" rx="4.500" ry="3" fill="#EBB9AC"/><g fill="#3D3846"><ellipse cx="18" cy="37" rx="3" ry="4"/><ellipse cx="33" cy="37" rx="3" ry="4"/></g><circle cx="19" cy="35.500" r="1.200" fill="#fff"/><circle cx="34" cy="35.500" r="1.200" fill="#fff"/><path d="M20 47q5.500 5 11 0" stroke="#3D3846" stroke-width="2.400" fill="none" stroke-linecap="round"/>`, 'class="pipo"');

/* hadiah: digambar di kotak 60x60, alas di y=56 */
const HADIAH = {
  kelapa: ['Pohon kelapa', '<path d="M29 56c2-14 1-24 5-34" stroke="#B98B66" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#8FB58B"><path d="M34 22C24 10 12 14 8 24c9-5 18-5 26-2zM34 22c2-14 14-17 22-10-10 0-17 4-22 10zM34 22c12-5 21 2 22 13-6-8-13-12-22-13zM34 22C22 20 14 28 15 38c5-9 11-14 19-16z"/></g><circle cx="31" cy="26" r="3.500" fill="#96694A"/><circle cx="37" cy="27" r="3.500" fill="#96694A"/>'],
  bunga: ['Bunga', '<path d="M30 56V32M30 48q-10 0-11-9 10 0 11 9M30 44q9 0 11-8-10 0-11 8" stroke="#7FA37C" stroke-width="3" fill="#A6C6A0"/><g fill="#E9B4B0"><circle cx="30" cy="13" r="7"/><circle cx="39" cy="20" r="7"/><circle cx="36" cy="30" r="7"/><circle cx="24" cy="30" r="7"/><circle cx="21" cy="20" r="7"/></g><circle cx="30" cy="22" r="6" fill="#F2CF8B"/>'],
  kucing: ['Kucing', '<path d="M44 50q12-4 8-18" stroke="#E2B58C" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M16 56c0-18 6-24 14-24s15 6 15 24z" fill="#EBC59F"/><path d="M14 10l7 5q8-3 16 0l8-5 1 16c0 8-7 12-16 12s-17-4-17-12z" fill="#EBC59F"/><g fill="#3D3846"><circle cx="23" cy="24" r="2.200"/><circle cx="36" cy="24" r="2.200"/></g><path d="M27 29q2.500 2.500 5 0" stroke="#3D3846" stroke-width="1.800" fill="none" stroke-linecap="round"/>'],
  lentera: ['Lentera', '<path d="M30 4v7" stroke="#8C7A66" stroke-width="3"/><path d="M19 18l11-8 11 8z" fill="#C9A26B"/><rect x="18" y="18" width="24" height="28" rx="5" fill="#F7E0A8"/><path d="M30 25q6 7 0 14-6-7 0-14z" fill="#EDB073"/><path d="M26 18v28M34 18v28" stroke="#C9A26B" stroke-width="2"/><path d="M16 46h28l-4 9H20z" fill="#C9A26B"/>'],
  perahu: ['Perahu', '<path d="M30 40V8" stroke="#96694A" stroke-width="3"/><path d="M32 9l17 26H32z" fill="#F6E7CC"/><path d="M28 14L14 35h14z" fill="#E9C0B6"/><path d="M6 40h48l-8 15H14z" fill="#C4906F"/>'],
  rumah: ['Rumah', '<path d="M11 28h38v28H11z" fill="#F6E3C4"/><path d="M5 30L30 9l25 21z" fill="#D9A193"/><rect x="25" y="38" width="11" height="18" rx="5" fill="#A97F63"/><rect x="15" y="35" width="7" height="8" rx="2" fill="#B0D0CC"/><rect x="39" y="35" width="7" height="8" rx="2" fill="#B0D0CC"/>'],
  layang: ['Layang-layang', '<path d="M30 40q-8 7 0 16" stroke="#8C7A66" stroke-width="2" fill="none"/><path d="M30 4l16 17-16 21-16-21z" fill="#C6BADC"/><path d="M30 4v38L14 21z" fill="#E9BDB3"/><path d="M14 21h32" stroke="#fffbf3" stroke-width="2"/><path d="M22 49l7-2-3 7zM38 52l-8-2 5 7z" fill="#F0C98F"/>'],
  kerang: ['Kerang', '<path d="M30 54C12 50 6 36 9 24c4-9 38-9 42 0 3 12-3 26-21 30z" fill="#EFC5BA"/><path d="M30 52V19M30 52L18 21M30 52l12-31M30 52L10 29M30 52l20-23" stroke="#DA9F92" stroke-width="2.200"/><path d="M22 50h16l3 6H19z" fill="#DA9F92"/>'],
  masjid: ['Masjid', '<rect x="13" y="32" width="34" height="24" fill="#F8EBD2"/><path d="M16 32c0-9 9-10 14-18 5 8 14 9 14 18z" fill="#92BBB2"/><path d="M30 14V7" stroke="#C9A26B" stroke-width="2.500"/><circle cx="30" cy="6" r="2.500" fill="#C9A26B"/><path d="M25 56V45q5-8 10 0v11z" fill="#B98B66"/><rect x="4" y="22" width="7" height="34" fill="#F1DFC0"/><path d="M3 22l4.500-9 4.500 9z" fill="#92BBB2"/><rect x="49" y="22" width="7" height="34" fill="#F1DFC0"/><path d="M48 22l4.500-9 4.500 9z" fill="#92BBB2"/>'],
  kelinci: ['Kelinci', '<path d="M22 24C16 10 19 3 23 4s5 10 4 18zM36 24c6-14 3-21-1-20s-5 10-4 18z" fill="#F4E9DC" stroke="#DCC9B2" stroke-width="1.500"/><ellipse cx="29" cy="47" rx="15" ry="10" fill="#F4E9DC" stroke="#DCC9B2" stroke-width="1.500"/><circle cx="29" cy="29" r="12" fill="#F4E9DC" stroke="#DCC9B2" stroke-width="1.500"/><g fill="#3D3846"><circle cx="24.500" cy="28" r="2"/><circle cx="33.500" cy="28" r="2"/></g><path d="M27 33q2 2 4 0" stroke="#C98D80" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="45" cy="46" r="5" fill="#fff"/>'],
  jamur: ['Jamur', '<path d="M23 34h14l3 22H20z" fill="#F8EBD2"/><path d="M6 35C6 18 18 10 30 10s24 8 24 25q-24 7-48 0z" fill="#DFA79B"/><g fill="#FBEFE0"><circle cx="20" cy="23" r="4"/><circle cx="35" cy="18" r="4"/><circle cx="43" cy="29" r="3.500"/><circle cx="29" cy="31" r="3"/></g>'],
  buku: ['Buku', '<rect x="9" y="44" width="42" height="11" rx="3" fill="#92BBB2"/><rect x="13" y="33" width="38" height="11" rx="3" fill="#E9BDB3"/><rect x="9" y="22" width="36" height="11" rx="3" fill="#C6BADC"/><path d="M15 27h24M19 38h26M15 49h30" stroke="#fffbf3" stroke-width="2.500"/>'],
};
const TEMPAT = [[176, 96], [96, 112], [262, 108], [138, 142], [222, 146], [58, 138], [306, 140], [180, 176], [104, 176], [256, 182], [146, 104], [222, 100]];
const gambarHadiah = (id, x = '') => svg('0 0 60 60', HADIAH[id][1], x);
function gambarPulau(hadiah, hal) {
  const isi = hadiah.slice(hal * 12, hal * 12 + 12).map((id, i) => ({ id, p: TEMPAT[i] })).filter(o => HADIAH[o.id]).sort((a, b) => a.p[1] - b.p[1])
    .map(o => `<g transform="translate(${o.p[0] - 27} ${o.p[1] - 50}) scale(.9)">${HADIAH[o.id][1]}</g>`).join('');
  return svg('0 0 360 216', `<rect width="360" height="216" fill="#CFE3DD"/><rect y="84" width="360" height="132" fill="#B0D0CC"/><circle cx="306" cy="38" r="19" fill="#F6DDA6"/><g fill="#F7F3E8"><path d="M44 46q4-14 18-10 12-10 21 2 14 0 12 10z"/><path d="M196 34q3-10 14-7 9-8 16 1 11 0 9 8z"/></g><path d="M20 150c0-46 78-62 160-62s162 16 162 62c0 38-74 52-162 52S20 188 20 150z" fill="#F0DDB4"/><path d="M38 144c0-38 68-50 142-50s144 12 144 50c0 30-66 42-144 42S38 174 38 144z" fill="#BFD4AE"/><g stroke="#E3EFEA" stroke-width="3" fill="none" stroke-linecap="round"><path d="M14 112q8-5 16 0M326 106q8-5 16 0M8 200q9-5 18 0M330 200q8-5 16 0"/></g>${isi}`, 'class="latar"');
}

/* ---- huruf berwarna: badan, titik, dan harakat dipisah dari piksel ---- */
const WARNA = { badan: [61, 56, 70], titik: [184, 92, 68], har: [63, 119, 128] };
const TAMPUNG = document.createElement('canvas');
function piksel(teks, px, w, h) {
  TAMPUNG.width = w; TAMPUNG.height = h; const c = TAMPUNG.getContext('2d', { willReadFrequently: true });
  c.clearRect(0, 0, w, h); c.font = `${px}px Naskh`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.direction = 'rtl'; c.fillStyle = '#000'; c.fillText(teks, w / 2, h * .6);
  return c.getImageData(0, 0, w, h).data;
}
function bagian(d, w, h) {                     // potongan terpisah: [0] = badan (terbesar), sisanya titik
  const lab = new Int32Array(w * h), out = [], st = [];
  for (let s = 0; s < w * h; s++) {
    if (lab[s] || d[s * 4 + 3] < 40) continue;
    const id = out.length + 1, p = []; lab[s] = id; st.push(s);
    while (st.length) { const q = st.pop(), x = q % w; p.push(q); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const nx = x + dx, r = q + dx + dy * w; if (nx < 0 || nx >= w || r < 0 || r >= w * h || lab[r] || d[r * 4 + 3] < 40) continue; lab[r] = id; st.push(r); } }
    if (p.length > 12) out.push(p);
  }
  return out.sort((a, b) => b.length - a.length);
}
const kotakP = (p, w) => { let a = 1e9, b = 1e9, c = -1, d = -1; for (const q of p) { const x = q % w, y = q / w | 0; if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; } return [a, b, c, d]; };
/* kembalikan canvas; css = ukuran sisi, polos = tanpa warna bantu */
function huruf(teks, har, css, warna, tinggi = css) {
  const r = 2, w = Math.round(css * 1.7) * r, px = css * r * .84, W = css * r, T = tinggi * r, cv = document.createElement('canvas'); cv.width = W; cv.height = T; cv.style.width = css + 'px'; cv.style.height = tinggi + 'px';
  const dasar = piksel(teks, px, w, w), penuh = har ? piksel(teks.replace(/([^\u200D])(\u200D?)$/, `$1${har}$2`), px, w, w) : dasar;
  const c = cv.getContext('2d'), im = c.createImageData(w, w), o = im.data, titik = new Set();
  if (warna) bagian(dasar, w, w).slice(1).forEach(p => { const [x0, y0, x1, y1] = kotakP(p, w); for (let y = y0 - 2; y <= y1 + 2; y++) for (let x = x0 - 2; x <= x1 + 2; x++) titik.add(y * w + x); });
  let y0 = w, y1 = 0, x0 = w, x1 = 0;
  for (let i = 0; i < w * w; i++) { const a = penuh[i * 4 + 3]; if (!a) continue; const y = i / w | 0, x = i % w; if (y < y0) y0 = y; if (y > y1) y1 = y; if (x < x0) x0 = x; if (x > x1) x1 = x; const k = har && dasar[i * 4 + 3] < 20 ? WARNA.har : titik.has(i) ? WARNA.titik : WARNA.badan; o[i * 4] = k[0]; o[i * 4 + 1] = k[1]; o[i * 4 + 2] = k[2]; o[i * 4 + 3] = a; }
  const t = document.createElement('canvas'); t.width = t.height = w; t.getContext('2d').putImageData(im, 0, 0);
  const k = Math.min(1, W * .94 / (x1 - x0 + 1), T * .94 / (y1 - y0 + 1)); c.imageSmoothingQuality = 'high';
  c.drawImage(t, W / 2 - k * (x0 + x1) / 2, T / 2 - k * (y0 + y1) / 2, w * k, w * k); cv.setAttribute('role', 'img'); return cv;
}

/* ---- alat bantu hitung ---- */
const W1 = '#8FB08B', W2 = '#E2A873', W0 = '#E8DAC2';
function bantu(k, jenis) {
  const m = /^(\d+)([+\-x:])(\d+)$/.exec(k); if (!m) return ''; const a = +m[1], b = +m[3], r = hasil(k); let s = '';
  if (m[2] === '+') {                         // dua bingkai sepuluh
    for (let i = 0; i < (r > 10 ? 20 : 10); i++) { const x = 18 + (i % 5) * 27 + (i > 9 ? 152 : 0), y = 20 + ((i % 10) / 5 | 0) * 30; s += `<rect x="${x - 12}" y="${y - 13}" width="25" height="27" rx="7" fill="#FFFBF3" stroke="${W0}" stroke-width="2"/>`; if (i < r) s += `<circle cx="${x}" cy="${y}" r="9" fill="${i < a ? W1 : W2}"/>`; }
    return svg(r > 10 ? '0 0 296 72' : '0 0 148 72', s, 'class="gambar"');
  }
  if (m[2] === '-') {                         // garis bilangan mundur
    const mulai = Math.max(0, r - 1), n = a - mulai + 1, l = 290 / n;
    for (let i = 0; i <= n; i++) { const v = mulai + i; if (v > a) break; const x = 16 + i * l; s += `<circle cx="${x}" cy="58" r="${v === a ? 8 : 5}" fill="${v === a ? W1 : v === 10 ? W2 : '#BFB19A'}"/><text x="${x}" y="84" font-size="15" text-anchor="middle" fill="#3D3846">${v === r ? '?' : v}</text>`; if (v < a && v >= r) s += `<path d="M${x + l - 3} 48Q${x + l / 2} 18 ${x + 3} 48" fill="none" stroke="${W2}" stroke-width="3" stroke-linecap="round"/>`; }
    return svg('0 0 320 92', `<path d="M10 58h300" stroke="${W0}" stroke-width="4" stroke-linecap="round"/>` + s, 'class="gambar"');
  }
  let br, kl, pecahB = 99, pecahK = 99;
  if (m[2] === ':') { br = b; kl = r; } else { br = Math.min(a, b); kl = Math.max(a, b); if (br === 9 || (kl === 9 && br !== 1 && br !== 2)) pecahK = 9; else if (br === 3 || br === 4) pecahB = 2; else if (br > 5 && br < 9) pecahB = 5; else if (kl === 10) pecahK = 99; }
  const kol = pecahK === 9 ? 10 : kl, u = 20;
  for (let y = 0; y < br; y++) for (let x = 0; x < kol; x++) s += `<circle cx="${12 + x * u + (kol > 5 && x > 4 ? 6 : 0)}" cy="${12 + y * u + (y >= pecahB ? 6 : 0)}" r="8" ${pecahK === 9 && x === 9 ? `fill="none" stroke="${W2}" stroke-width="2" stroke-dasharray="3 3"` : `fill="${y >= pecahB ? W2 : W1}"`}/>`;
  return svg(`0 0 ${kol * u + 14} ${br * u + 12}`, s, 'class="gambar"');
}
