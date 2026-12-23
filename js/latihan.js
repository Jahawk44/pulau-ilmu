/* Latihan baru: pelajaran jurus, langkah, pasangan, pancing, kantin, dan latihan ngaji tanpa suara */
'use strict';
const unitId = id => { for (const j in MTK) { const u = MTK[j].units.find(u => u.id === id); if (u) return { ...u, jalur: j }; } const n = NGAJI.find(u => u.id === id); return { ...n, ajar: AJAR_N[id], jalur: 'ngaji' }; };
const bicaraT = (...x) => bicara(...x.map(t => 't:' + t));
const selesaiUji = (K, f = lanjut) => tombol(K, 'Lanjut', f);
const ubahNama = h => `${h.nama}`;

/* papan angka + kolom isian di I; kirim(j) */
function tanyaAngka(I, K, isian, benar, bila) {
  let salah = 0; const el = papan(K, isian, j => {
    if (j === benar) { isian().textContent = benar; isian().classList.add('ya'); el.dataset.mati = 1; Suara.ucap(puji()); return bila(salah); }
    salah++; isian().textContent = ''; if (salah === 1) { Suara.ucap('cobaHitung'); $('.cb', I) && ($('.cb', I).textContent = 'Belum pas. Coba lagi, ya.'); } else { isian().textContent = benar; isian().classList.add('ya'); el.dataset.mati = 1; Suara.ucap('nanti'); bila(salah); }
  }); return el;
}

Object.assign(TUGAS, {
  /* pelajaran jurus: tiap langkah disentuh atau diisi sendiri */
  pelajaran(I, K, { id }) {
    const u = unitId(id), A = u.ajar; let n = 0;
    const tampilkan = () => {
      const s = A[n]; Suara.diam(); I.innerHTML = `<h2>${u.judul}</h2><span class="fase f${fase(s.vis)[0]}">${fase(s.vis)}</span><div class="ttk">${A.map((_, i) => `<i class="${i <= n ? 'ok' : ''}"></i>`).join('')}</div><p class="kt">${s.say}</p><div class="pgg muncul"></div>`; K.innerHTML = ''; bicaraT(s.say);
      const maju = () => { if (n < A.length - 1) { n++; tampilkan(); } else { S.jurus[id] = S.jurus[id] || hari(); Simpan.simpan(); lanjut(); } };
      if (s.vis.t === 'tanya') {
        const [kiri, kanan] = s.vis.q.includes('?') ? s.vis.q.split('?') : [s.vis.q, '']; $('.pgg', I).innerHTML = `${s.vis.a >= 0 && s.vis.q.startsWith('9 ×') && id === 'x9' ? gambarJari(s.vis.a / 9) : ''}<div class="soal kecil"><span>${kiri}</span><span class="isian"></span>${kanan ? `<span>${kanan}</span>` : ''}</div><p class="cb redup"></p>`;
        tanyaAngka(I, K, () => $('.isian', I), s.vis.a, () => { K.innerHTML = ''; tombol(K, 'Lanjut', maju); }); return;
      }
      const d = document.createElement('div'); d.className = 'baris'; K.append(d); if (n) { const b = tombol(d, 'Kembali', () => { n--; tampilkan(); }, 0, 'mundur'); b.style.flex = '.7'; }
      const b = tombol(d, 'Lanjut', maju); b.disabled = true; $('.pgg', I).append(ALAT[s.vis.t](s.vis, () => { b.disabled = false; }));
    }; tampilkan();
  },
  /* pengingat singkat kalau jurusnya sudah pernah dipelajari */
  ingat(I, K, { id, k }) {
    const u = unitId(id), U = k && biasa(k) ? uraian(k) : null; I.innerHTML = `<h2>Ingat jurusnya</h2><h1>${u.judul}</h1><p class="kt">${u.jurus}</p>${U ? `<div class="eqs"><div>${tampil(k)}</div>${U.l.map(x => `<div class="kc">${barisJadi(x)}</div>`).join('')}</div>` : ''}`; bicaraT(u.jurus);
    tombol(K, 'Ingat! Lanjut', lanjut); tombol(K, 'Lihat pelajarannya lagi', () => { M.L[M.i] = { t: 'pelajaran', id }; M.i--; lanjut(); }, 0, 'lihat');
  },
  /* satu soal dikerjakan selangkah demi selangkah memakai jurusnya. latih: hanya latihan; bantu: lanjutan dari soal yang salah */
  langkah(I, K, s) {
    const k = s.k, U = uraian(k); let n = 0, salah = 0; const t0 = Date.now();
    const gb = () => {
      const x = U.l[n]; I.innerHTML = `${s.makhluk ? MAKHLUK(n >= U.l.length) : ''}<div class="soal kecil"><span>${tampil(k)}</span></div>${U.jari ? gambarJari(U.jari, n === 0 ? 'kiri' : n === 1 ? 'kanan' : '') : U.kerja ? gambarKerja(k, n) : ''}<div class="lk">${U.l.slice(0, n).map(y => `<div class="sdh">${IKON.ok}<span>${barisJadi(y)}</span></div>`).join('')}${x ? `<div class="skr"><span>${x.q}</span><span class="isian"></span></div>` : ''}</div>${x ? '<p class="cb redup"></p>' : `<div class="eqs"><div>${U.akhir || `${tampil(k)} = ${jawab(k)}`}</div></div>`}`; K.innerHTML = '';
      if (x) { bicaraT(x.q); tanyaAngka(I, K, () => $('.isian', I), x.a, w => { salah += w ? 1 : 0; setTimeout(() => { if (I.isConnected) { n++; gb(); } }, w > 1 ? 1500 : 650); }); return; }
      if (!s.latih && !s.bantu) { catat(k, !salah, Date.now() - t0); if (salah) ulangNanti(s); else M.benar++; } Suara.ucap(s.makhluk ? 'jinak' : puji()); tombol(K, 'Lanjut', lanjut);
    }; gb();
  },
  jurusApa(I, K, s) {
    I.innerHTML = `<p class="kt">Pakai jurus apa?</p><div class="soal">${tampil(s.k)}</div><div class="kolom"></div>`; bicara('jurusApa'); let salah = 0;
    s.ops.forEach(o => { const u = unitId(o), b = tbl(u.judul, () => { if (I.dataset.beres) return; if (o !== s.u) { b.classList.add('bukan'); salah++; return Suara.ucap('cobaHitung'); } I.dataset.beres = 1; b.classList.add('ya'); $('.kolom', I).insertAdjacentHTML('beforeend', `<div class="petunjuk">${u.jurus}</div>`); if (!salah) M.benar++; bicara(puji(), 't:' + u.jurus); selesaiUji(K); }, 'w'); b.dataset.u = o; $('.kolom', I).append(b); });
  },
  /* pasangkan: s = soal, h = huruf, w = kata */
  pasangkan(I, K, s) {
    const P = s.s ? s.s.map(k => ({ id: k, a: tampil(k), b: String(jawab(k)) })) : s.h ? s.h.map(id => ({ id, h: id, b: latin(id, s.har) })) : s.w.map(w => ({ id: w, ar: w, b: LATIN[w][0] })); let pil = null, sisa = P.length, salah = new Set();
    I.innerHTML = '<p class="kt">Cari pasangannya. Ketuk satu di kiri, lalu satu di kanan.</p><div class="psg"><div></div><div></div></div>'; bicara('pasangkan'); const [A, B] = $$('.psg>div', I);
    const klik = (b, sisi) => { if (b.classList.contains('ya')) return; if (!pil || pil.sisi === sisi) { $$('.pilih', I).forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); pil = { b, sisi }; return; } const a = pil.b; pil = null; a.classList.remove('pilih'); if (a.dataset.id === b.dataset.id) { [a, b].forEach(x => x.classList.add('ya')); if (!--sisa) { P.forEach(p => { if (s.h) catat(kHuruf(p.id, s.har), !salah.has(p.id), 0); }); if (!salah.size) M.benar++; Suara.ucap(puji()); selesaiUji(K); } } else { [a, b].forEach(x => { salah.add(x.dataset.id); x.classList.remove('goyang'); void x.offsetWidth; x.classList.add('goyang'); }); } };
    const tb = (p, isi, sisi, D) => { const b = buat('button', 'ps'); b.dataset.id = p.id; b.dataset.s = sisi; if (isi instanceof Node) { b.append(isi); b.setAttribute('aria-label', 'Huruf'); } else b.innerHTML = isi; b.onclick = () => klik(b, sisi); D.append(b); };
    acak(P).forEach(p => tb(p, p.h ? huruf(H[p.h].h, HAR[s.har], 62, S.set.warna) : p.ar ? `<span class="ar">${p.ar}</span>` : p.a, 0, A)); acak(P).forEach(p => tb(p, p.b, 1, B));
  },
  /* pancing: tiga ikan, satu benar */
  pancing(I, K, s) {
    let ops, benar, tanya_, isi; if (s.k) { const p = biasa(s.k), r = p.r, d = p.op === 'x' ? [r + p.a, r - p.b, r + p.b, r + 1] : [r + 1, r - 1, r + 2, r + 10]; benar = r; ops = acak([r, ...acak([...new Set(d.filter(x => x > 0 && x !== r))]).slice(0, 2)]); tanya_ = `<div class="soal">${tampil(s.k)}</div>`; isi = x => String(x); }
    else { benar = s.id; const lt = latin(s.id, s.har); ops = acak([s.id, ...pengecoh(s.id, 9).filter((x, i, a) => latin(x, s.har) !== lt).slice(0, 2)]); tanya_ = `<div class="soal">${lt}</div>`; isi = x => huruf(H[x].h, HAR[s.har], 74, 0, 64); }
    I.innerHTML = `<p class="kt">Tangkap ikan yang benar!</p>${tanya_}<div class="kolam"></div>`; bicara('pancing'); let salah = 0;
    ops.forEach((x, i) => { const b = buat('button', 'ikan i' + i, svg('0 0 120 84', `<path d="M92 42l26-22q-6 22 0 44z" fill="${['#E9BDB3', '#F0C98F', '#C6BADC'][i]}"/><ellipse cx="54" cy="42" rx="48" ry="36" fill="${['#EBC4BA', '#F3D4A9', '#D2C9E3'][i]}"/><circle cx="20" cy="33" r="4" fill="#3D3846"/><path d="M12 50q6 5 12 1" stroke="#3D3846" stroke-width="3" fill="none" stroke-linecap="round"/>`)); b.dataset.id = x; b.setAttribute('aria-label', 'Ikan'); const v = isi(x), w = buat('span', 'isiikan'); w.append(v); b.append(w);
      b.onclick = () => { if (I.dataset.beres || b.classList.contains('bukan')) return; if (x !== benar) { b.classList.add('bukan'); if (!salah++) { if (s.id) catat(kHuruf(s.id, s.har), false, 0, kHuruf(x, s.har)); ulangNanti(s.k ? { t: 'hitung', k: s.k } : { t: 'baca', id: s.id, har: s.har }); } return Suara.ucap('cobaHitung'); } I.dataset.beres = 1; b.classList.add('ya'); if (!salah) { M.benar++; if (s.id) catat(kHuruf(s.id, s.har), true, 0); } Suara.ucap(puji()); selesaiUji(K); }; $('.kolam', I).append(b); });
  },
  peta(I, K, { id }) { const u = Object.keys(S.jurus), n = petaKali(u).sisa; I.innerHTML = `<h2>Peta perkalian</h2>${gambarPeta(u, id)}<h1>${n ? `Tinggal ${n} dari 100` : 'Semua beres!'}</h1><p class="redup">Hijau: sudah ada jurusnya.</p>`; bicara('petaKali'); selesaiUji(K); },

  prima(I, K, s) {
    const [n] = angka2(s.k), b1 = jawab(s.k); I.innerHTML = `<p class="kt">Prima atau bukan?</p><div class="soal">${n}</div><div class="kolom"></div>`; bicara('primaQ');
    [['Prima', 1], ['Bukan prima', 0]].forEach(([t, v]) => { const b = tbl(t, () => { if (I.dataset.beres) return; I.dataset.beres = 1; b.classList.add(v === b1 ? 'ya' : 'bukan'); catat(s.k, v === b1, Date.now() - M.t0); if (v === b1) M.benar++; else ulangNanti(s); Suara.ucap(v === b1 ? puji() : 'nanti'); const f = faktorTerkecil(n); $('.kolom', I).insertAdjacentHTML('beforeend', `<div class="petunjuk">${n === 1 ? '1 bukan prima. Faktornya cuma satu.' : b1 ? `${n} cuma bisa dibagi 1 dan ${n}. Jadi prima.` : `${n} = ${f} × ${n / f}. Jadi bukan prima.`}</div>`); selesaiUji(K); }, 'w'); b.dataset.v = v; $('.kolom', I).append(b); });
  },
  /* KPK / FPB: ketuk angka yang sama di dua baris */
  chip(I, K, s) {
    const j = s.k.slice(0, 3), [a, b] = angka2(s.k), r = jawab(s.k), B = barisChip(j, a, b); let salah = 0; I.innerHTML = `<div class="soal kecil">${tampil(s.k)}</div><p class="kt">${j === 'kpk' ? 'Ketuk angka <b>pertama</b> yang ada di dua baris.' : 'Ketuk angka <b>terbesar</b> yang ada di dua baris.'}</p>${B.map((l, i) => `<div class="chipb"><b>${j === 'kpk' ? 'Lompat' : 'Faktor'} ${[a, b][i]}</b><div>${l.map(x => `<button data-n="${x}">${x}</button>`).join('')}</div></div>`).join('')}<p class="cb redup"></p>`; bicara(j === 'kpk' ? 'chipKpk' : 'chipFpb');
    $$('.chipb button', I).forEach(c => c.onclick = () => { if (I.dataset.beres) return; const x = +c.dataset.n; if (x === r) { I.dataset.beres = 1; $$(`.chipb button[data-n="${r}"]`, I).forEach(e => e.classList.add('ya')); $('.cb', I).textContent = `${tampil(s.k)} = ${r}`; if (!s.bantu) { catat(s.k, !salah, Date.now() - M.t0); if (!salah) M.benar++; else ulangNanti(s); } Suara.ucap(puji()); return selesaiUji(K); } salah++; const dua = B.every(l => l.includes(x)); c.classList.add('bukan'); $('.cb', I).textContent = dua ? (j === 'kpk' ? `${x} ada di dua baris, tapi ada yang lebih kecil.` : `${x} ada di dua baris, tapi ada yang lebih besar.`) : `${x} cuma ada di satu baris.`; });
  },
  cerita(I, K, s) {
    const c = CERITA.find(c => c.id === s.k); I.innerHTML = `<div class="crt">${c.x.replace(/\n/g, '<br>')}</div><p class="kt">Pakai KPK atau FPB?</p><div class="baris penuh" id="kf"></div><p class="cb redup"></p>`; M.ucap = () => Suara.ucap(['t:' + c.x]); M.ucap(); let salah = 0;
    ['kpk', 'fpb'].forEach(j => { const b = tbl(j.toUpperCase(), () => { if (I.dataset.beres) return; if (j !== c.j) { salah++; b.classList.add('bukan'); $('.cb', I).textContent = c.j === 'kpk' ? 'Ditanya kapan bersamaan lagi. Itu KPK.' : 'Dibagi sama banyak. Itu FPB.'; return; } I.dataset.beres = 1; b.classList.add('ya'); catat(s.k, !salah, 0); if (salah) ulangNanti(s); else M.benar++; Suara.ucap(puji()); tombol(K, 'Hitung', () => { I.dataset.beres = ''; K.innerHTML = ''; TUGAS.chip(I, K, { k: `${c.j}${c.a},${c.b}`, bantu: 1 }); }); }); b.dataset.j = j; $('#kf', I).append(b); });
  },
  kantin(I, K, { c }) {
    I.innerHTML = `<div class="jj">${svg('0 0 80 64', JAJANAN[c.gambar])}</div><div class="crt">${c.x.replace(/\n/g, '<br>')}</div><div class="soal kecil">${c.uang ? '<span>Rp</span>' : ''}<span class="isian"></span><span>${c.uang ? '.000' : 'buah'}</span></div><p class="cb redup"></p>`; M.ucap = () => Suara.ucap(['t:' + c.x]); M.ucap();
    let salah = 0; const el = papan(K, () => $('.isian', I), j => { if (j === c.a) { $('.isian', I).textContent = j; $('.isian', I).classList.add('ya'); el.dataset.mati = 1; if (!salah) M.benar++; Suara.ucap(puji()); $('.cb', I).textContent = c.h; K.innerHTML = ''; return selesaiUji(K); } salah++; $('.isian', I).textContent = ''; $('.cb', I).innerHTML = salah === 1 ? 'Belum pas. Baca pelan-pelan, lalu coba lagi.' : 'Hitungnya: ' + c.h.replace(/= \d+$/, '= ?'); Suara.ucap('cobaHitung'); });
  },

  /* ---- ngaji tanpa suara: bunyi ditulis latin ---- */
  baca(I, K, s) {
    const k = kHuruf(s.id, s.har), lt = latin(s.id, s.har), lain = pengecoh(s.id, 12).map(x => latin(x, s.har)).filter((x, i, a) => x !== lt && a.indexOf(x) === i).slice(0, 2); let salah = false; I.innerHTML = '<p class="kt">Huruf ini dibaca apa?</p><div class="kotak"></div><div class="pilihan"></div><p class="cb redup"></p>'; $('.kotak', I).append(huruf(H[s.id].h, HAR[s.har], besar(170), tintu(k))); bicara('bacaH');
    acak([lt, ...lain]).forEach(x => { const b = buat('button', 'ops pendek lt', x); b.dataset.id = x === lt ? s.id : 'x'; b.onclick = () => { if (I.dataset.beres || b.classList.contains('bukan')) return; if (x === lt) { I.dataset.beres = 1; b.classList.add('ya'); if (!salah) { catat(k, true, Date.now() - M.t0); M.benar++; } $('.cb', I).textContent = `${H[s.id].nama}: ${lt}`; Suara.ucap(puji()); return selesaiUji(K); } b.classList.add('bukan'); $('.cb', I).textContent = kalimatTitik(H[s.id]) + (s.har === 'k' ? ' Garis di bawah: i.' : s.har === 'd' ? ' Wau kecil: u.' : ''); Suara.ucap('titik_' + s.id); if (!salah) { salah = true; catat(k, false, 0); ulangNanti(s); } }; $('.pilihan', I).append(b); });
  },
  /* pasang titik yang hilang */
  titik(I, K, { id }) {
    const h = H[id], css = besar(S.set.besar ? 128 : 150); let n = 0, l = '', salah = 0; I.innerHTML = `<p class="kt">Titiknya hilang! Jadikan <b>${h.nama}</b>.</p><div class="kotak"></div><p class="lbl">Berapa titik?</p><div class="baris penuh" id="jm"></div><p class="lbl">Di mana?</p><div class="baris penuh" id="lt"></div><p class="cb redup"></p>`; $('.kotak', I).append(hurufTanpaTitik(h.h, css)); bicara('pasangTitik');
    const cek = () => { if (!n || !l || I.dataset.beres) return; if (n === h.titik[0] && l === h.titik[1]) { I.dataset.beres = 1; $('.kotak', I).innerHTML = ''; $('.kotak', I).append(huruf(h.h, '', css, 1)); $('.cb', I).textContent = kalimatTitik(h); if (!salah) M.benar++; Suara.ucap([puji(), 'titik_' + id]); return selesaiUji(K); } salah++; $('.cb', I).textContent = kalimatTitik(h); Suara.ucap('titik_' + id); $$('.pilih', I).forEach(b => b.classList.remove('pilih')); n = 0; l = ''; };
    const tb = (t, v, D, f) => { const b = tbl(t, () => { if (I.dataset.beres) return; $$('button', D).forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); f(v); cek(); }); b.dataset.v = v; D.append(b); }; [1, 2, 3].forEach(v => tb('<i class="ttk1"></i>'.repeat(v), v, $('#jm', I), x => n = x)); ['atas', 'bawah'].forEach(v => tb(v === 'atas' ? 'Atas' : h.id === 'jim' ? 'Bawah, di perut' : 'Bawah', v, $('#lt', I), x => l = x));
  },
  /* pecah kata sambung jadi hurufnya */
  rangkai(I, K, { w }) {
    const p = pecah(w), id = p.map(x => x.id), lebih = pengecoh(id[0], 9).filter(x => !id.includes(x)).slice(0, Math.max(1, 5 - new Set(id).size)); let n = 0; I.innerHTML = '<p class="kt">Kata ini dari huruf apa saja? Ketuk dari <b>kanan</b>.</p><div class="ar kataB"></div><div class="slot"></div><div class="suku"></div>'; $('.kataB', I).textContent = w; bicara('rangkai');
    const slot = () => { $('.slot', I).innerHTML = ''; p.forEach((x, i) => { const d = buat('div', i < n ? 'ada' : i === n ? 'kini' : ''); if (i < n) d.append(huruf(x.c, HAR[x.har], 58, 1)); $('.slot', I).append(d); }); }; slot(); let salah = 0;
    acak([...new Set(id), ...lebih]).slice(0, 5).forEach(x => { const b = buat('button', ''); b.dataset.id = x; b.setAttribute('aria-label', H[x].nama); b.append(huruf(H[x].h, '', besar(54), tintu(kHuruf(x)))); b.onclick = () => { if (I.dataset.beres) return; if (x !== p[n].id) { salah++; b.classList.remove('goyang'); void b.offsetWidth; b.classList.add('goyang'); return Suara.ucap('titik_' + p[n].id); } n++; slot(); if (n === p.length) { I.dataset.beres = 1; if (!salah) M.benar++; $('.suku', I).innerHTML = `<h1>${bacaLatin(w)[0]}</h1>`; Suara.ucap(puji()); selesaiUji(K); } }; $('.suku', I).append(b); });
  },
  bacaKata(I, K, { w }) {
    const o = bacaLatin(w), k = 'w_' + w; let salah = false; I.innerHTML = `<p class="kt">Kata ini dibaca apa?</p><div class="kotak" style="padding:0 30px"><div class="ar kataB">${w}</div></div><div class="kolom"></div>`; bicara('bacaanApa');
    acak(o).forEach(x => { const b = tbl(x, () => { if (I.dataset.beres || b.classList.contains('bukan')) return; if (x === o[0]) { I.dataset.beres = 1; b.classList.add('ya'); if (!salah) { catat(k, true, 0); M.benar++; } Suara.ucap(puji()); return selesaiUji(K); } b.classList.add('bukan'); Suara.ucap('cobaHitung'); if (!salah) { salah = true; catat(k, false, 0); ulangNanti({ t: 'bacaKata', w, id: w }); } }, 'w lt'); b.dataset.id = x === o[0] ? 'benar' : 'salah'; $('.kolom', I).append(b); });
  },
});

/* huruf tanpa titik: hanya potongan terbesar */
function hurufTanpaTitik(teks, css) {
  const w = css * 2, d = piksel(teks, w * .84 / 1, Math.round(w * 1.7), Math.round(w * 1.7)), W = Math.round(w * 1.7), p = bagian(d, W, W)[0], [x0, y0, x1, y1] = kotakP(p, W), cv = document.createElement('canvas'); cv.width = cv.height = w; cv.style.width = cv.style.height = css + 'px'; cv.setAttribute('role', 'img');
  const t = document.createElement('canvas'); t.width = t.height = W; const g = t.getContext('2d'), im = g.createImageData(W, W); p.forEach(q => { im.data[q * 4] = 61; im.data[q * 4 + 1] = 56; im.data[q * 4 + 2] = 70; im.data[q * 4 + 3] = d[q * 4 + 3]; }); g.putImageData(im, 0, 0); const k = Math.min(1, w * .9 / (x1 - x0), w * .9 / (y1 - y0)), c = cv.getContext('2d'); c.drawImage(t, w / 2 - k * (x0 + x1) / 2, w / 2 - k * (y0 + y1) / 2, W * k, W * k); return cv;
}

/* ================= LAYAR TAMBAHAN ================= */
/* satu jurus: belajar dulu, baru latihan */
LAYAR.satu = ({ jalur, ui }) => {
  const u = MTK[jalur].units[ui], tahu = !!S.jurus[u.id], c = u.ajar[0].vis.t === 'contoh' ? u.ajar[0].vis.k : '';
  APP.innerHTML = `<div class="bar">${ikon('kembali', 'Kembali', 'id="k"')}<h2>${u.judul}</h2></div><div class="isi"><div style="width:96px">${PIPO}</div><p class="kt">${tahu ? 'Kamu sudah belajar jurus ini. Sekarang latihan!' : 'Ada jurus rahasianya. Belajar dulu, yuk!'}</p>${tahu ? `<div class="jrs">${IKON.lampu}<b>${u.jurus}</b></div>` : c ? `<div class="soal">${tampil(c)} = ?</div>` : ''}</div><div class="kaki"></div>`;
  $('#k').onclick = () => history.back(); const K = $('.kaki'), bl = () => ke('main', { jalur, buku: { t: 'pelajaran', id: u.id } }), lt = () => ke('main', { jalur, ui });
  if (tahu) { tombol(K, 'Latihan', lt, 1, 'latih'); tombol(K, IKON.lampu + 'Belajar jurusnya lagi', bl, 0, 'belajar'); } else tombol(K, IKON.lampu + 'Belajar jurusnya', bl, 1, 'belajar');
};
LAYAR.buku = jalur => {
  APP.innerHTML = `<div class="bar">${ikon('kembali', 'Kembali', 'id="k"')}<h1>${jalur === 'ngaji' ? 'Buku Huruf' : 'Buku Jurus'}</h1></div><p class="redup">${jalur === 'ngaji' ? 'Ketuk huruf untuk melihat kartunya.' : 'Ketuk jurus untuk belajar lagi. Boleh kapan saja.'}</p><div class="${jalur === 'ngaji' ? 'grid4' : 'jalan'}"></div>`; $('#k').onclick = () => history.back();
  if (jalur === 'ngaji') { HURUF.forEach(h => { const b = buat('button', 'hk s' + status(kHuruf(h.id)), `<span class="ar">${h.h}</span><span>${h.nama}</span>`); b.onclick = () => ke('main', { jalur, buku: { t: 'kenalan', id: h.id } }); $('.grid4').append(b); }); return; }
  MTK[jalur].units.forEach(u => { const b = buat('button', 'unit' + (S.jurus[u.id] ? ' beres' : ''), `<span class="no">${S.jurus[u.id] ? IKON.ok : IKON.lampu}</span><span style="flex:1"><b>${u.judul}</b><span class="jk">${u.jurus}</span></span>`); b.onclick = () => ke('main', { jalur, buku: { t: 'pelajaran', id: u.id } }); $('.jalan').append(b); });
  if (jalur === 'kali') $('.jalan').insertAdjacentHTML('afterbegin', `<div class="panel tengah">${gambarPeta(Object.keys(S.jurus))}<p>Tinggal ${petaKali(Object.keys(S.jurus)).sisa} dari 100</p></div>`);
};
LAYAR.surahs = () => {
  APP.innerHTML = `<div class="bar">${ikon('kembali', 'Kembali', 'id="k"')}<h1>Baca Surah</h1></div><p class="redup">Baca bersama guru atau keluarga.</p><div class="jalan"></div>`; $('#k').onclick = () => history.back();
  SURAH.forEach(s => { const n = (S.surah[s.no] || []).length, b = buat('button', 'unit' + (n === s.ayat.length ? ' beres' : ''), `<span class="no">${n === s.ayat.length ? IKON.ok : s.ayat.length}</span><span style="flex:1"><b>${s.nama}</b><span class="jk">${n} dari ${s.ayat.length} ayat lancar</span></span>`); b.onclick = () => ke('surah', { no: s.no, i: 0 }); $('.jalan').append(b); });
};
LAYAR.surah = ({ no, i }) => {
  const s = SURAH.find(x => x.no === no), ok = S.surah[no] || []; APP.innerHTML = `<div class="bar">${ikon('kembali', 'Kembali', 'id="k"')}<h2>${s.nama}<br><span class="redup">Ayat ${i + 1} dari ${s.ayat.length}</span></h2></div>${i === 0 && no !== 1 ? `<div class="ar bsm">${BASMALAH}</div>` : ''}<div class="ar ayat">${s.ayat[i].split(' ').map(w => `<button>${w}</button>`).join(' ')}</div><p class="redup" style="text-align:center">Ketuk kata yang sedang dibaca.</p><div class="kaki"></div>`;
  $('#k').onclick = () => history.back(); $$('.ayat button').forEach(b => b.onclick = () => { $$('.ayat .main').forEach(x => x.classList.remove('main')); b.classList.add('main'); }); const K = $('.kaki'), pindah = d => ke('surah', { no, i: i + d }, true);
  tombol(K, ok.includes(i) ? IKON.ok + 'Sudah lancar' : 'Tandai sudah lancar', () => { S.surah[no] = ok.includes(i) ? ok.filter(x => x !== i) : [...ok, i]; Simpan.simpan(); gambar(); }, ok.includes(i), 'lc'); const d = buat('div', 'baris'); K.append(d); tombol(d, 'Sebelumnya', () => pindah(-1), 0, 'sb').disabled = i === 0; tombol(d, i === s.ayat.length - 1 ? 'Selesai' : 'Berikutnya', () => i === s.ayat.length - 1 ? history.back() : pindah(1), 1, 'br');
};
