/* Alat peraga yang bisa disentuh. alat(vis, siap) -> elemen; siap() dipanggil kalau sudah selesai dimainkan. */
'use strict';
const buat = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };
const tbl = (teks, f, cls = '') => { const b = buat('button', 'tbl ' + cls, teks); b.onclick = f; return b; };
/* satu langkah jurus yang sudah terjawab: "8 × 10 = 80", "Dobel 7 → 14" */
const barisJadi = x => /berapa =/.test(x.q) ? x.q.replace('berapa', `<b>${x.a}</b>`).replace(/[?].*$|, dekat.*$/, '') : `${x.q.replace(/\?$/, '')} ${/^[\d\s×+−:]+$|^(Sisa|Hasil|Pinjam)/.test(x.q) ? '=' : '→'} <b>${x.a}</b>`;

/* tabel bersusun, porogapit, pohon: n = jumlah langkah yang sudah selesai */
function gambarKerja(k, n) {
  const [a, b] = angka2(k);
  if (k.startsWith('ph')) { let s = `<div class="phn"><b>${a}</b></div>`, x = a, i = 0; while (!prima(x)) { const p = faktorTerkecil(x); s += `<div class="phn"><u>${p}</u><b>${i < n ? x / p : '?'}</b></div>`; x /= p; i++; if (i > n) break; } return `<div class="pohon">${s}</div>`; }
  const sel = (v, w, c = '') => { const t = String(v).padStart(w, ' ').split(''); return `<tr class="${c}">${t.map(x => `<td>${x === ' ' ? '' : x}</td>`).join('')}</tr>`; };
  if (k[0] === 's') {
    const L = susun(a, b), dg = String(a).split(''), W = dg.length;
    const br = (v, akhir, c = '') => { const t = String(v).padStart(akhir + 1, ' '); return `<tr><td></td>${dg.map((_, i) => `<td class="${c && i <= akhir && i > akhir - String(v).length ? c : ''}">${i <= akhir && t[i] !== ' ' ? t[i] : ''}</td>`).join('')}</tr>`; };
    let h = `<tr><td></td>${dg.map((_, i) => { const x = L.findIndex(y => y.i === i); return `<td class="${x === n ? 'aktif' : ''}">${x >= 0 && x < n ? L[x].q : x === n ? '<span class="isian2">?</span>' : ''}</td>`; }).join('')}</tr><tr><td class="kr">${b}</td>${dg.map(d => `<td class="bg">${d}</td>`).join('')}</tr>`;
    const mulai = Math.max(0, n - (innerHeight < 700 ? 2 : 3));
    for (let i = mulai; i < n; i++) { h += br(L[i].kali, L[i].i, 'gr'); const l = L[i + 1]; h += l ? br(l.cur, l.i) : br(L[i].sisa, L[i].i); } void W;
    return `<table class="susun">${h}</table>`;
  }
  const W = String(a * b).length + 1, u = b % 10, simpan = Math.floor((a % 10) * b / 10);
  if (k[0] === 'p') { const t = String(a * b), hasilP = n >= 3 || n === 2 ? t : n === 1 ? t.slice(-1) : ''; return `<table class="susun">${n >= 1 && simpan ? `<tr class="smp">${sel(String(simpan) + ' ', W).slice(13, -5)}</tr>` : ''}${sel(a, W)}${sel('×' + String(b).padStart(W - 1, ' '), W, 'gb')}${sel(hasilP, W)}</table>`; }
  return `<table class="susun">${sel(a, W)}${sel('×' + String(b).padStart(W - 1, ' '), W, 'gb')}${sel(n >= 1 ? a * u : '', W)}${sel(n >= 2 ? a * (b - u) : '', W, n >= 2 ? 'gb' : '')}${n >= 3 ? sel(a * b, W) : ''}</table>`;
}

function gambarTitik(r, c, bagi = 99, putar = 0) {
  const u = 20; let s = ''; for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) s += `<circle cx="${12 + x * u + (c > 5 && x > 4 ? 6 : 0)}" cy="${12 + y * u + (y >= bagi ? 8 : 0)}" r="8" fill="${y >= bagi ? W2 : W1}"/>`;
  return svg(`0 0 ${c * u + 12} ${r * u + 14}`, s, `class="gambar${putar ? ' putar90' : ''}" style="max-width:${Math.min(330, c * 34)}px"`);
}
function gambarJari(lipat, fokus) {
  const T = [62, 78, 84, 76, 52, 52, 76, 84, 78, 62];
  return `<div class="jari">${range(1, 10).map(i => `<div class="jr${i === lipat ? ' lipat' : ''}${fokus === 'kiri' && i < lipat ? ' kiri' : fokus === 'kanan' && i > lipat ? ' kanan' : ''}" data-j="${i}"><s style="height:${i === lipat ? 20 : T[i - 1]}px"></s><b>${i}</b></div>${i === 5 ? '<span class="sela"></span>' : ''}`).join('')}</div>`;
}
const gambarKel = v => { const h = v.op === '+' ? v.a + v.b : v.a * v.b; return svg('0 0 220 124', `<path d="M110 30L50 94M110 30L170 94" stroke="#E8DAC2" stroke-width="5"/><g font-size="26" font-weight="600" text-anchor="middle" fill="#3D3846"><circle cx="110" cy="30" r="28" fill="#F3D4A9"/><text x="110" y="39">${h}</text><circle cx="50" cy="94" r="26" fill="#B4CDAF"/><text x="50" y="103">${v.tutup === 'a' ? '?' : v.a}</text><circle cx="170" cy="94" r="26" fill="#B0D0CC"/><text x="170" y="103">${v.tutup === 'b' ? '?' : v.b}</text></g><text x="110" y="102" font-size="22" text-anchor="middle" fill="#645D6E">${v.op === '+' ? '+' : '×'}</text>`, 'class="gambar" style="max-width:250px"'); };

const ALAT = {
  /* Pipo mengerjakan satu soal; tiap ketukan memperlihatkan satu langkah */
  contoh(v, ok) {
    const U = uraian(v.k), e = buat('div', 'tengah', `<div class="soal kecil">${tampil(v.k)}</div><div class="jr0"></div><div class="lk ct"></div><div class="eqs"></div>`); let n = 0;
    const gb = () => { if (U.jari) $('.jr0', e).innerHTML = gambarJari(n ? U.jari : 0, n === 1 ? 'kiri' : n === 2 ? 'kanan' : ''); }; gb();
    const b = tbl('Lihat caranya', () => { const x = U.l[n]; if (!x) return; n++; gb(); $('.lk', e).append(buat('div', 'sdh muncul', `<i>${n}</i><span>${barisJadi(x)}</span>`)); Suara.ucap(['t:' + x.q, UCAP['n' + x.a] ? 'n' + x.a : 't:' + x.a]); b.textContent = 'Lalu?'; if (n === U.l.length) { b.remove(); $('.eqs', e).innerHTML = `<div>${tampil(v.k)} = ${jawab(v.k)}</div>`; ok(); } }, 'u'); e.append(b); return e;
  },
  rekap(v, ok) { ok(); return buat('div', 'tengah', `<div class="jrs">${IKON.lampu}<b>${v.j}</b></div>${v.l.length ? `<div class="eqs kecil">${v.l.map(k => `<div>${tampil(k)} = ${jawab(k)}</div>`).join('')}</div>` : ''}`); },
  eq(v, ok) { ok(); return buat('div', 'eqs', v.l.map((x, i) => `<div style="animation-delay:${i * .45}s">${x}</div>`).join('')); },
  dots(v, ok) { ok(); const e = buat('div', 'tengah', gambarTitik(v.r, v.c, v.bagi)); if (v.cap) e.append(buat('div', 'eqs', `<div>${v.cap}</div>`)); return e; },
  putar(v, ok) {
    const e = buat('div', 'tengah'), w = buat('div', 'tengah pt', gambarTitik(v.r, v.c)), c = buat('div', 'eqs', `<div>${v.r} × ${v.c} = ${v.r * v.c}</div>`); let n = 0;
    e.append(w, c, tbl(IKON.ulang + 'Putar', () => { n++; const [r, k] = n % 2 ? [v.c, v.r] : [v.r, v.c]; w.innerHTML = gambarTitik(r, k); w.classList.remove('pt'); void w.offsetWidth; w.classList.add('pt'); c.innerHTML = `<div>${r} × ${k} = ${r * k}</div>`; ok(); })); return e;
  },
  nol(v, ok) {
    const e = buat('div', 'tengah', `<div class="soal kecil"><span>${v.n} × 10 =</span><span class="isian"><em class="sb">${v.n}<i class="lubang">_</i></em></span></div>`), b = buat('button', 'keping', '0'); b.setAttribute('aria-label', 'Tempel nol');
    b.onclick = () => { if (b.classList.contains('pakai')) return; b.classList.add('pakai'); $('.isian', e).innerHTML = `<em class="sb">${v.n}<b class="jatuh">0</b></em>`; $('.isian', e).classList.add('ya'); ok(); }; e.append(b); return e;
  },
  copot(v, ok) {
    const e = buat('div', 'tengah', `<div class="soal"><span class="isian">${v.n / 10}</span></div>`), b = buat('button', 'keping', '0'); b.setAttribute('aria-label', 'Copot nol'); $('.soal', e).append(b);
    b.onclick = () => { if (b.classList.contains('pakai')) return; b.classList.add('pakai'); $('.isian', e).classList.add('ya'); e.append(buat('div', 'eqs', `<div>${v.n} : 10 = ${v.n / 10}</div>`)); ok(); }; return e;
  },
  dobel(v, ok) {
    const e = buat('div', 'tengah', `<div class="rantai"><span>${v.n}</span></div>`); let x = v.n, i = 0;
    const b = tbl('Dobel!', () => { if (i >= v.x) return; i++; const t = x; x *= 2; $('.rantai', e).insertAdjacentHTML('beforeend', `<em>→</em><span class="jatuh">${x}</span>`); $('.kt2', e).textContent = `${t} + ${t} = ${x}`; if (i === v.x) { b.disabled = true; ok(); } }, 'u'); e.append(buat('div', 'kt2 petunjuk', 'Tambah dengan dirinya sendiri'), b); return e;
  },
  belah(v, ok) { const e = buat('div', 'tengah'), b = buat('button', 'balok', String(v.n)); b.onclick = () => { b.replaceWith(buat('div', 'belahan', `<span>${v.n / 2}</span><span>${v.n / 2}</span>`)); ok(); }; e.append(b); return e; },
  jari(v, ok) {
    const e = buat('div', 'tengah'), g = (l, f) => gambarJari(l, f); let sudah = !v.ketuk; const w = buat('div', '', g(sudah ? v.lipat : 0, v.fokus)); e.append(w, buat('div', 'eqs kecil', `<div>${v.cap || (v.ketuk ? `Jari nomor ${v.lipat}` : '&nbsp;')}</div>`)); if (sudah) { ok(); return e; }
    w.onclick = x => { if (sudah) return; const j = $$('.jr', w).map(d => { const r = d.getBoundingClientRect(); return [Math.abs(r.left + r.width / 2 - x.clientX), +d.dataset.j]; }).sort((a, b) => a[0] - b[0])[0][1]; if (j !== v.lipat) { $('.eqs', e).innerHTML = `<div>Itu jari ${j}. Cari jari ${v.lipat}.</div>`; return; } sudah = true; w.innerHTML = g(v.lipat); $('.eqs', e).innerHTML = `<div>Kiri ${j - 1}, kanan ${10 - j}</div>`; ok(); }; return e;
  },
  kotak(v, ok) {
    const e = buat('div', 'tengah'); let a = v.atas, b = v.bawah, n = 0; const butuh = v.pindah || v.ambil || 0, kisi = (isi, warna2, asal) => `<div class="k10">${range(1, 10).map(i => `<i class="${i <= isi ? (warna2 && i > asal ? 'w2' : 'w1') : ''}"></i>`).join('')}</div>`;
    const gb = () => {
      e.innerHTML = ''; const A = buat(v.ambil ? 'button' : 'div', 'kk', kisi(a, 1, v.atas)), B = buat(v.pindah ? 'button' : 'div', 'kk', kisi(b, 1, 0)); e.append(A); if (v.bawah) e.append(B); if (v.cap) e.append(buat('div', 'eqs', `<div>${v.cap}</div>`));
      if (v.pindah) { B.setAttribute('aria-label', 'Pindahkan satu'); B.onclick = () => { if (n >= butuh) return; n++; a++; b--; gb(); if (n === butuh) ok(); }; } if (v.ambil) { A.setAttribute('aria-label', 'Ambil satu'); A.onclick = () => { if (n >= butuh) return; n++; a--; gb(); if (n === butuh) ok(); }; }
    }; gb(); if (!butuh) ok(); return e;
  },
  garis(v, ok) {
    const e = buat('div', 'tengah'), total = v.lompat.reduce((a, b) => a + b, 0), lo = Math.max(0, Math.min(v.dari, v.dari + total) - 1), hi = Math.max(v.dari, v.dari + total) + 1, l = 290 / (hi - lo); let n = 0, w = buat('div', 'penuh');
    const gb = () => { let s = `<path d="M10 62h300" stroke="${W0}" stroke-width="5" stroke-linecap="round"/>`, p = v.dari; for (let x = lo; x <= hi; x++) s += `<circle cx="${15 + (x - lo) * l}" cy="62" r="5" fill="${x === 10 ? W2 : '#BFB19A'}"/><text x="${15 + (x - lo) * l}" y="90" font-size="17" text-anchor="middle" fill="#3D3846">${x}</text>`; for (let i = 0; i < n; i++) { const q = p + v.lompat[i], x0 = 15 + (p - lo) * l, x1 = 15 + (q - lo) * l; s += `<path d="M${x0} 50Q${(x0 + x1) / 2} ${10} ${x1} 50" fill="none" stroke="${W2}" stroke-width="4" stroke-linecap="round"/>`; p = q; } s += `<circle cx="${15 + (p - lo) * l}" cy="62" r="12" fill="${W1}" stroke="#53745A" stroke-width="3"/>`; w.innerHTML = svg('0 0 320 98', s, 'class="gambar"'); }; gb();
    const b = tbl('Lompat', () => { if (n >= v.lompat.length) return; n++; gb(); if (n === v.lompat.length) { b.disabled = true; ok(); } }, 'u'); e.append(w, b); return e;
  },
  kel(v, ok) { ok(); return buat('div', 'tengah', gambarKel(v)); },
  urut(v, ok) { const e = buat('div', 'tengah', '<div class="rantai"><span>5</span><span>6</span><span>7</span><span>8</span></div>'), b = tbl('Baca urut', () => { $('.rantai', e).innerHTML = '<span class="gab">56</span><em>=</em><span>7</span><em>×</em><span>8</span>'; b.disabled = true; ok(); }, 'u'); e.append(b); return e; },
  kerja(v, ok) { ok(); return buat('div', 'tengah', gambarKerja(v.k, v.n)); },
  ar(v, ok) { ok(); return buat('div', 'arb', v.b.map(([a, l]) => `<div><span class="ar">${a}</span><span>${l}</span></div>`).join('')); },
  tanda(v, ok) {
    const e = buat('div', 'tengah'), k = buat('div', 'kotak'), t = buat('h1', ''), d = buat('div', 'pilihan'), lihat = new Set(); const pasang = x => { k.innerHTML = ''; k.append(huruf(H[v.id].h, HAR[x], besar(130), 0)); t.textContent = latin(v.id, x); lihat.add(x); $$('button', d).forEach(b => b.classList.toggle('ya', b.dataset.x === x)); if (lihat.size === 3) ok(); };
    [['f', 'a'], ['k', 'i'], ['d', 'u']].forEach(([x, l]) => { const b = buat('button', 'ops pendek'); b.dataset.x = x; b.setAttribute('aria-label', 'Tanda ' + l); b.append(huruf(H.lam.h, HAR[x], 56, 0)); b.onclick = () => pasang(x); d.append(b); }); e.append(k, t, d); pasang('f'); return e;
  },
  pil(v, ok) { const e = buat('div', 'tengah', `<h1>${v.q}</h1><div class="pilihan"></div>`); acak(v.ops).forEach(o => { const b = buat('button', 'ops', `<span class="ar">${o}</span>`); b.dataset.id = o === v.ops[0] ? 'benar' : 'salah'; b.onclick = () => { if (o === v.ops[0]) { b.classList.add('ya'); ok(); } else b.classList.add('bukan'); }; $('.pilihan', e).append(b); }); return e; },
};

/* peta 10x10 perkalian */
function gambarPeta(ids, baruId) {
  const P = petaKali(ids), L = petaKali(ids.filter(x => x !== baruId));
  return `<div class="peta10"><span>×</span>${range(1, 10).map(n => `<span>${n}</span>`).join('')}${range(1, 10).map(a => `<span>${a}</span>` + range(1, 10).map(b => `<i class="${P.beres(a, b) ? (L.beres(a, b) ? 'beres' : 'beres baru') : ''}"></i>`).join('')).join('')}</div>`;
}
const MAKHLUK = jinak => svg('0 0 100 84', `<ellipse cx="50" cy="78" rx="34" ry="5" fill="#3d384614"/><path d="M14 74c-4-38 12-62 36-62s40 24 36 62q-9-8-18 0-9 8-18 0-9 8-18 0-9-8-18 0z" fill="${jinak ? '#B4CDAF' : '#C6BADC'}"/><path d="M28 18L20 4l16 8M72 18L80 4 64 12" fill="${jinak ? '#9DBB98' : '#AE9FCB'}"/><circle cx="38" cy="40" r="8" fill="#fff"/><circle cx="62" cy="40" r="8" fill="#fff"/><circle cx="39" cy="41" r="4" fill="#3D3846"/><circle cx="61" cy="41" r="4" fill="#3D3846"/>${jinak ? '<path d="M40 56q10 9 20 0" stroke="#3D3846" stroke-width="3" fill="none" stroke-linecap="round"/>' : '<path d="M40 58q5-5 10 0t10 0" stroke="#3D3846" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M29 28l13 5M71 28l-13 5" stroke="#3D3846" stroke-width="3" stroke-linecap="round"/>'}`, 'class="makhluk"');
const JAJANAN = {
  donat: '<circle cx="40" cy="32" r="25" fill="#E2B58C"/><path d="M15 30a25 25 0 0150 0q-5 7-10 1-6 8-13 1-7 8-14 0-7 7-13-2z" fill="#EBC4BA"/><circle cx="40" cy="32" r="8" fill="#FFFBF3"/>',
  'es teh': '<path d="M24 12h32l-5 46H29z" fill="#E3B889"/><path d="M24 12h32l-1 10H25z" fill="#F7EBD5"/><rect x="32" y="26" width="10" height="10" rx="2" fill="#fffbf3aa"/><path d="M44 14L52 1" stroke="#92BBB2" stroke-width="4" stroke-linecap="round"/>',
  roti: '<path d="M10 40c0-20 12-28 30-28s30 8 30 28q0 14-8 14H18q-8 0-8-14z" fill="#DDAE7C"/><path d="M26 22l6 12M39 19l6 13M52 22l5 11" stroke="#F3DDBB" stroke-width="4" stroke-linecap="round"/>',
  'nasi kuning': '<ellipse cx="40" cy="52" rx="34" ry="8" fill="#B0D0CC"/><path d="M18 50C18 24 32 14 40 10c8 4 22 14 22 40z" fill="#F0CF83"/><circle cx="58" cy="46" r="6" fill="#DFA79B"/><path d="M14 47q7-9 13 0" fill="#9DBB98"/>',
  'pisang goreng': '<path d="M10 24q8 28 52 26 9-1 7-8Q34 46 22 20q-8-5-12 4z" fill="#E0AF6B"/><path d="M20 26q12 20 38 19" stroke="#F3DDBB" stroke-width="3" fill="none" stroke-linecap="round"/>',
};
