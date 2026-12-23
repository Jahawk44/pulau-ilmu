/* Layar dan permainan */
'use strict';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const APP = $('#app'), aman = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const pesan = t => { const p = $('#pesan'); p.textContent = t; p.classList.add('on'); clearTimeout(pesan.t); pesan.t = setTimeout(() => p.classList.remove('on'), 2600); };
const ikon = (n, label, x = '') => `<button class="ikon" aria-label="${label}" ${x}>${IKON[n]}</button>`;
const nadaH = (id, har = 'f') => `h:${id}-${har}`;
const nadaKata = w => { const p = pecah(w); if (Suara.punya('w:' + w)) return ['h:w:' + w]; return p && p.every(x => Suara.punya(`${x.id}-${x.har}`)) ? p.map(x => nadaH(x.id, x.har)) : null; };
const tintu = k => !!S.set.warna && (S.item[k]?.b || 0) < 3;      // warna bantu memudar setelah lancar
const puji = () => pilih(['benar1', 'benar2', 'benar3', 'benar4']);
const besar = n => Math.round(n * (S.set.besar ? 1.18 : 1) * Math.min(1.25, Math.max(.86, innerHeight / 780)));

/* ---- navigasi: tombol kembali HP selalu pulang satu langkah ---- */
let kini = null;
const LAYAR = {};
function ke(nama, arg, ganti) {
  Suara.diam(); kini = { nama, arg };
  history[ganti ? 'replaceState' : 'pushState']({ nama: nama === 'main' ? 'beranda' : nama, arg: nama === 'main' ? null : arg }, '');
  gambar();
}
function gambar() { APP.className = kini.nama; APP.innerHTML = ''; scrollTo(0, 0); LAYAR[kini.nama](kini.arg); }
addEventListener('popstate', e => { Suara.diam(); kini = e.state || { nama: 'beranda' }; if (kini.nama === 'main') kini = { nama: 'beranda' }; gambar(); });
const lebarOps = () => Math.min(besar(112), Math.floor((APP.clientWidth - 32 - 24) / 3) - 12);   // tiga pilihan selalu muat
const pulang = () => ke('beranda', null, true);

/* ================= BERANDA ================= */
let sudahSapa = false, halPulau = null;
LAYAR.beranda = () => {
  const hal = Math.max(0, Math.ceil(S.hadiah.length / 12) - 1); if (halPulau === null || halPulau > hal) halPulau = hal;
  APP.innerHTML = `<div class="bar"><h1>${S.nama ? 'Pulau ' + aman(S.nama) : 'Pulau Ilmu'}</h1>${ikon('orang', 'Area orang tua', 'id="ortu"')}</div>
    <div class="pulau" id="pl">${gambarPulau(S.hadiah, halPulau)}</div>
    <div class="sapa">${PIPO}<button class="balon" id="bl">${S.hadiah.length ? UCAP.pilihPulau : UCAP.halo}</button></div>
    <button class="kartu c2" id="ngaji"><span class="g ar">بَ</span><span><b>Pulau Ngaji</b><span>Baca huruf Al-Qur’an</span></span></button>
    <button class="kartu c1" id="angka"><span class="g">7×8</span><span><b>Pulau Angka</b><span>Tambah, kali, bagi</span></span></button>`;
  $('.kartu.c1 .g').style.fontSize = '22px';
  $('#bl').onclick = () => Suara.ucap(S.hadiah.length ? 'pilihPulau' : ['halo', 'pilihPulau']);
  if (hal > 0) { $('#pl').onclick = () => { halPulau = (halPulau + 1) % (hal + 1); gambar(); }; }
  $('#ngaji').onclick = () => S.cek.ngaji ? ke('jalan', 'ngaji') : ke('main', { cek: 'ngaji' });
  $('#angka').onclick = () => ke('angka'); $('#ortu').onclick = () => ke('gerbang');
  if (!sudahSapa && navigator.userActivation?.hasBeenActive) { sudahSapa = true; Suara.ucap(S.hadiah.length ? 'pilihPulau' : ['halo', 'pilihPulau']); }
};
LAYAR.angka = () => {
  APP.innerHTML = `<div class="bar">${ikon('kembali', 'Kembali', 'id="k"')}<h1>Pulau Angka</h1></div><div class="jalan"></div>`;
  [['tambah', '8+5', 'c1'], ['kali', '7×8', 'c2'], ['bagi', '56:7', 'c3']].forEach(([j, g, c]) => {
    const u = MTK[j].units, n = u.filter(unitSelesai).length; const b = document.createElement('button'); b.className = 'kartu ' + c; b.id = j;
    b.innerHTML = `<span class="g" style="font-size:22px">${g}</span><span><b>${MTK[j].nama}</b><span>${n} dari ${u.length} selesai</span></span>`;
    b.onclick = () => ke('jalan', j); $('.jalan').append(b);
  });
  $('#k').onclick = () => history.back();
};
LAYAR.jalan = jalur => {
  const D = daftar(jalur), i0 = unitKini(jalur);
  APP.innerHTML = `<div class="bar">${ikon('kembali', 'Kembali', 'id="k"')}<h1>${jalur === 'ngaji' ? 'Pulau Ngaji' : MTK[jalur].nama}</h1></div>${jalur === 'ngaji' ? '' : `<button class="kartu c1" id="mulai"><span class="g">${IKON.lampu}</span><span><b>${S.jurus[D[i0].id] ? 'Latihan' : 'Belajar jurus'}</b><span>${D[i0].judul}</span></span></button>`}<div class="alat"></div><div class="jalan"></div>`; if ($('#mulai')) $('#mulai').onclick = () => ke('satu', { jalur, ui: i0 });
  const al = (ic, t, f, id) => { const b = buat('button', '', ic + `<span>${t}</span>`); b.id = id; b.onclick = f; $('.alat').append(b); }, mode = m => () => ke('main', { jalur, mode: m }), nk = jalur === 'ngaji' ? Object.keys(S.item).filter(k => k.startsWith('h_') && kenal(k)).length : soalJalur(jalur).length;
  al(IKON.lampu, jalur === 'ngaji' ? 'Buku Huruf' : 'Buku Jurus', () => ke('buku', jalur), 'abuku'); if (jalur === 'ngaji') al(IKON.buku, 'Baca Surah', () => ke('surahs'), 'asurah'); else al(svg('0 0 80 64', JAJANAN.donat), 'Kantin', nk >= 3 ? mode('kantin') : () => pesan('Belajar satu jurus dulu, ya.'), 'akantin');
  al(IKON.ulang, 'Ulangan', nk >= 6 ? mode('campur') : () => pesan('Belajar dulu beberapa, ya.'), 'acampur'); if (jalur !== 'ngaji' && bandel(jalur).length) al(MAKHLUK(false), 'Bandel', mode('bandel'), 'abandel');
  D.forEach((u, i) => {
    const g = (MTK[jalur]?.grup || { n1: 'Kenal huruf', n14: 'Tanda i dan u', n16: 'Tanda lainnya' })[u.id]; if (g) $('.jalan').append(buat('h2', 'grp', g));
    const b = document.createElement('button'), buka = terbuka(jalur, i), beres = unitSelesai(u); b.className = 'unit' + (i === i0 ? ' kini' : beres ? ' beres' : buka ? '' : ' tutup');
    b.innerHTML = `<span class="no">${beres ? IKON.ok : buka ? i + 1 : IKON.kunci}</span><span style="flex:1"><b>${u.judul}</b>${u.huruf ? `<span class="ar">${u.huruf.map(h => H[h].h + FATHA).join(' ')}</span>` : u.tanda ? `<span class="ar">${'بنر'.split('').map(x => x + HAR[u.tanda]).join(' ')}</span>` : u.kata ? `<span class="ar">${u.kata[0]}</span>` : `<span class="jk">${u.jurus}</span>`}</span>${i === i0 ? IKON.lanjut.replace('<svg', '<svg width="28"') : ''}`;
    b.onclick = () => buka ? jalur === 'ngaji' ? ke('main', { jalur, ui: i }) : ke('satu', { jalur, ui: i }) : pesan('Selesaikan yang sebelumnya dulu, ya.'); $('.jalan').append(b);
  });
  $('#k').onclick = () => history.back(); if (i0 > 3 && jalur === 'ngaji') $$('.unit')[i0].scrollIntoView({ block: 'center' });
};

/* ================= SESI ================= */
let M = null;                                 // sesi aktif
LAYAR.main = a => {
  M = { a, L: [], i: -1, benar: 0, ulang: new Set(), mulai: Date.now(), cek: null };
  if (a.cek) { M.cek = { tahap: soalCek(a.cek), t: 0, salah: 0, lulus: -1 }; M.L = [{ t: 'sapa' }, ...M.cek.tahap[0].soal]; }
  else M.L = a.buku ? [a.buku] : a.mode === 'campur' ? sesiCampur(a.jalur) : a.mode === 'bandel' ? sesiBandel(a.jalur) : a.mode === 'kantin' ? sesiKantin(a.jalur) : a.jalur === 'ngaji' ? sesiNgaji(a.ui) : sesiMtk(a.jalur, a.ui);
  APP.innerHTML = `<div class="bar">${ikon('tutup', 'Berhenti', 'id="x"')}<div class="maju"></div>${ikon('suara', 'Dengar lagi', 'id="lagi"')}</div><div class="isi"></div><div class="kaki"></div>`;
  $('#x').onclick = () => history.back(); $('#lagi').onclick = () => M.ucap && M.ucap(); lanjut();
};
function lanjut() {
  if (!M || kini.nama !== 'main') return; M.i++; Suara.diam(); M.ucap = null;
  if (M.cek && M.i >= M.L.length) return cekBerikut();
  if (M.a.buku && M.i >= 1) return history.back();
  $('.maju').innerHTML = M.cek || M.a.buku ? '' : M.L.map((_, i) => `<i class="${i < M.i ? 'ok' : ''}"></i>`).join('');
  if (M.i >= M.L.length) return tamat();
  let s = M.L[M.i];
  if ((s.t === 'dengar' || s.t === 'tanda') && !Suara.punya(`${s.id}-${s.har}`)) s = { ...s, bisu: 1 };   // belum ada suara: bunyinya ditulis latin
  const I2 = document.createElement('div'), K2 = document.createElement('div'); I2.className = 'isi muncul'; K2.className = 'kaki'; $('.isi').replaceWith(I2); $('.kaki').replaceWith(K2);   // wadah baru: tanda "sudah dijawab" tidak terbawa
  TUGAS[s.t]($('.isi'), $('.kaki'), s); M.t0 = Date.now();
}
const nanti = ms => { const m = M, i = M.i; setTimeout(() => { if (M === m && m.i === i) lanjut(); }, ms); };
const bicara = (...x) => { M.ucap = () => Suara.ucap(x); return M.ucap(); };
const tombol = (kaki, teks, f, u = 1, id = 'ok') => { const b = document.createElement('button'); b.className = 'tbl w' + (u ? ' u' : ''); b.id = id; b.innerHTML = teks; b.onclick = f; kaki.append(b); return b; };
const ulangNanti = s => { if (M.cek || M.ulang.has(s.k || s.id + s.har)) return; M.ulang.add(s.k || s.id + s.har); M.L.splice(Math.min(M.L.length, M.i + 4), 0, { ...s, baru: 0 }); };
const kunciT = new WeakSet();
const sekali = (el, f) => { if (kunciT.has(el)) return; kunciT.add(el); f(); };

function cekBerikut() {
  const c = M.cek; if (c.salah === 0) { c.lulus = c.t; hasilCek(M.a.cek, c.tahap[c.t].ui, true); }
  c.t++; if (c.salah === 0 && c.t < c.tahap.length) { M.L.push(...c.tahap[c.t].soal); M.i--; return lanjut(); }
  S.cek[M.a.cek] = 1; Simpan.simpan(); const j = M.a.cek; ke('main', { jalur: j, ui: unitKini(j) }, true);
}
function tamat() {
  const j = M.a.jalur; S.sesi.push({ d: hari(), j, m: Math.max(1, Math.round((Date.now() - M.mulai) / 6e4)), n: M.L.length, b: M.benar }); if (S.sesi.length > 400) S.sesi.shift(); Simpan.simpan();
  const punya = new Set(S.hadiah), sisa = Object.keys(HADIAH).filter(h => !punya.has(h)); const tiga = acak(sisa.length >= 3 ? sisa : Object.keys(HADIAH)).slice(0, 3);
  $('.maju').innerHTML = ''; $('#x').style.visibility = 'hidden'; $('.kaki').innerHTML = '';
  $('.isi').innerHTML = `<div style="width:120px">${PIPO}</div><h1>Selesai!</h1><p>Pilih satu hadiah untuk pulaumu.</p><div class="hadiah">${tiga.map(h => `<button data-h="${h}" aria-label="${HADIAH[h][0]}">${gambarHadiah(h)}<span>${HADIAH[h][0]}</span></button>`).join('')}</div>`; bicara('selesai');
  $$('.hadiah button').forEach(b => b.onclick = () => sekali($('.hadiah'), () => {
    S.hadiah.push(b.dataset.h); Simpan.simpan(); halPulau = null;
    $('.isi').innerHTML = `<div class="pulau muncul">${gambarPulau(S.hadiah, Math.ceil(S.hadiah.length / 12) - 1)}</div><h1>Pulaumu makin ramai!</h1><p>Cukup untuk hari ini. Sampai besok!</p>`; bicara('taruh', 'cukup');
    tombol($('.kaki'), 'Selesai', pulang); tombol($('.kaki'), 'Main lagi', () => ke('main', { jalur: j, ui: unitKini(j) }, true), 0, 'lagi2');
  }));
}

/* ---- tugas ---- */
const TUGAS = {
  sapa(I, K) { I.innerHTML = `<div style="width:170px">${PIPO}</div><div class="balon" style="flex:none">${UCAP.cek}</div>`; bicara('cek'); tombol(K, 'Belajar dari awal', () => { const j = M.a.cek; S.cek[j] = 1; Simpan.simpan(); ke('main', { jalur: j, ui: 0 }, true); }, 1, 'awal'); tombol(K, 'Aku sudah bisa sebagian', lanjut, 0); },

  kenalan(I, K, { id }) {
    const h = H[id]; I.innerHTML = `<div class="kotak"></div><h1>${h.nama} <span class="lt2">dibaca ${latin(id, 'f')}</span></h1><p>${h.hook}</p><div class="bentuk"></div>`;
    const k = $('.kotak'); k.append(huruf(h.h, FATHA, besar(176), S.set.warna)); k.onclick = () => Suara.ucap(nadaH(id));
    [['awal', 'depan'], ['tengah', 'tengah'], ['akhir', 'belakang']].forEach(([p, t]) => { if (!h.sambung && p !== 'akhir') return; const d = document.createElement('div'); d.append(huruf(bentuk(h, p), '', besar(78), S.set.warna)); d.append(t); $('.bentuk').append(d); });
    if (id === 'hamzah') $('.bentuk').remove();
    bicara('kenalan', nadaH(id), 'hook_' + id, nadaH(id), 'titik_' + id); tombol(K, 'Lanjut', lanjut);
  },

  tulis(I, K, { id }) {
    const h = H[id], css = Math.min(besar(300), APP.clientWidth - 36), r = 2, w = css * r; I.innerHTML = `<p class="ucap">Ikuti dengan jarimu.</p>`;
    const cv = document.createElement('canvas'); cv.className = 'tulis'; cv.width = cv.height = w; cv.style.width = cv.style.height = css + 'px'; I.append(cv);
    const data = piksel(h.h, w * .72, w, w), bg = bagian(data, w, w), [bx0, by0, bx1, by1] = kotakP(bg.flat(), w), dx = Math.round(w / 2 - (bx0 + bx1) / 2), dy = Math.round(w / 2 - (by0 + by1) / 2);
    const [x0, y0, x1, y1] = kotakP(bg[0], w), sisa = new Set(), R = w * .062, langkah = Math.max(4, w / 90 | 0);
    bg[0].forEach(q => { const x = q % w, y = q / w | 0; if (x % langkah === 0 && y % langkah === 0) sisa.add(y * w + x); }); const total = sisa.size;
    const titik = bg.slice(1).map(p => { const [a, b, c, d] = kotakP(p, w); return { p, x: (a + c) / 2 + dx, y: (b + d) / 2 + dy, ok: 0 }; });
    const c = cv.getContext('2d'), lap = warna => { const t = document.createElement('canvas'); t.width = t.height = w; const g = t.getContext('2d'), im = g.createImageData(w, w); warna(im.data); g.putImageData(im, 0, 0); return t; };
    const isi = (o, p, [r0, g0, b0]) => p.forEach(q => { o[q * 4] = r0; o[q * 4 + 1] = g0; o[q * 4 + 2] = b0; o[q * 4 + 3] = 255; });
    const pucat = lap(o => { isi(o, bg[0], [232, 218, 194]); bg.slice(1).forEach(p => isi(o, p, [235, 200, 188])); }); const tinta = document.createElement('canvas'); tinta.width = tinta.height = w; const tg = tinta.getContext('2d'); tg.lineCap = tg.lineJoin = 'round'; tg.lineWidth = R * 1.5; tg.strokeStyle = tg.fillStyle = '#7FA37C';
    const sx = x0 + dx + h.mulai[0] * (x1 - x0), sy = y0 + dy + h.mulai[1] * (y1 - y0); let tahap = 0, akhir = null, denyut = 0, hidup = true, mulai = false;
    const lukis = () => {
      c.clearRect(0, 0, w, w); c.drawImage(pucat, dx, dy); c.drawImage(tinta, 0, 0);
      titik.forEach(t => { if (t.ok) { c.fillStyle = '#B85C44'; c.beginPath(); c.arc(t.x, t.y, R * .8, 0, 7); c.fill(); } else if (tahap === 1) { c.strokeStyle = '#B85C44'; c.lineWidth = 5; c.beginPath(); c.arc(t.x, t.y, R * (1.15 + .15 * Math.sin(denyut)), 0, 7); c.stroke(); } });
      if (!mulai) { c.fillStyle = '#3F7780'; c.beginPath(); c.arc(sx, sy, R * (.75 + .12 * Math.sin(denyut)), 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.stroke(); }
    };
    const putar = () => { if (!hidup || !cv.isConnected) return; denyut += .07; if (tahap < 2) lukis(); requestAnimationFrame(putar); }; putar();
    const pos = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * w / b.width, (e.clientY - b.top) * w / b.height]; };
    const kena = (x, y) => { for (const q of sisa) { const u = q % w + dx - x, v = (q / w | 0) + dy - y; if (u * u + v * v < R * R * 1.7) sisa.delete(q); } };
    const selesai = () => { if (tahap === 2) return; tahap = 2; hidup = false; c.clearRect(0, 0, w, w); c.drawImage(lap(o => { isi(o, bg[0], WARNA.badan); bg.slice(1).forEach(p => isi(o, p, WARNA.titik)); }), dx, dy); K.innerHTML = ''; Suara.ucap([puji(), nadaH(id)]); tombol(K, 'Lanjut', lanjut); };
    const periksa = () => { if (tahap === 0 && sisa.size <= total * .1) { if (!titik.length) return selesai(); tahap = 1; akhir = null; $('.ucap', I).textContent = 'Sentuh titiknya.'; Suara.ucap('titikin'); } };
    cv.onpointerdown = e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { } const [x, y] = pos(e); if (tahap === 1) { const t = titik.filter(t => !t.ok).map(t => [Math.hypot(t.x - x, t.y - y), t]).sort((a, b) => a[0] - b[0])[0]; if (t && t[0] < R * 3) { t[1].ok = 1; lukis(); if (titik.every(t => t.ok)) setTimeout(selesai, 350); } return; } if (tahap === 0) { mulai = true; akhir = [x, y]; tg.beginPath(); tg.arc(x, y, R * .75, 0, 7); tg.fill(); kena(x, y); periksa(); } };
    cv.onpointermove = e => { if (!akhir || tahap !== 0) return; const [x, y] = pos(e); tg.beginPath(); tg.moveTo(...akhir); tg.lineTo(x, y); tg.stroke(); const n = Math.ceil(Math.hypot(x - akhir[0], y - akhir[1]) / R); for (let i = 1; i <= n; i++) kena(akhir[0] + (x - akhir[0]) * i / n, akhir[1] + (y - akhir[1]) * i / n); akhir = [x, y]; periksa(); };
    cv.onpointerup = cv.onpointercancel = () => { akhir = null; };
    bicara('tulis'); const d = document.createElement('div'); d.className = 'baris'; K.append(d); tombol(d, IKON.ulang + 'Ulangi', () => { M.i--; lanjut(); }, 0, 'ul'); tombol(d, 'Lewati', lanjut, 0, 'lw');
  },

  dengar(I, K, s) {
    const h = H[s.id], n = s.n || 3, ops = acak([s.id, ...pengecoh(s.id, n - 1)]), k = kHuruf(s.id, s.har); let salah = false;
    I.innerHTML = `${s.bisu ? `<p class="kt">Cari huruf ini.</p><div class="lat">${latin(s.id, s.har)}</div><p class="redup">huruf ${h.nama}</p>` : `<p>Mana hurufnya?</p><button class="putar" aria-label="Dengar">${IKON.suara}</button>`}<div class="pilihan"></div><div class="beda"></div>`;
    const bunyi = () => { const b = $('.putar'); if (!b) return Suara.ucap('cariH'); b.classList.add('main'); return Suara.ucap([nadaH(s.id, s.har)]).then(() => b.classList.remove('main')); }; if (!s.bisu) $('.putar').onclick = bunyi; M.ucap = bunyi;
    if (M.dengarTahu || s.bisu) bunyi(); else { M.dengarTahu = 1; bicara('dengarPilih', nadaH(s.id, s.har)); M.ucap = bunyi; }
    ops.forEach(id => {
      const b = document.createElement('button'); b.className = 'ops'; b.dataset.id = id; b.setAttribute('aria-label', 'Pilihan huruf'); b.append(huruf(H[id].h, HAR[s.har], lebarOps(), tintu(k))); $('.pilihan').append(b);
      b.onclick = () => {
        if (I.dataset.beres || b.classList.contains('bukan')) return;
        if (id === s.id) { I.dataset.beres = 1; b.classList.add('ya'); if (!salah) { catat(k, true, Date.now() - M.t0); M.benar++; } Suara.ucap([puji(), nadaH(s.id, s.har)]); if (s.cek && !salah) return nanti(1100); tombol(K, 'Lanjut', lanjut); return; }
        b.classList.add('bukan'); if (salah) return; salah = true;
        if (s.cek) { M.cek.salah++; I.dataset.beres = 1; Suara.ucap('nanti'); return nanti(1700); }
        catat(k, false, 0, kHuruf(id, s.har)); ulangNanti(s); perbandingan($('.beda'), s.id, id, s.har);
      };
    });
  },

  sama(I, K, { id }) {
    const h = H[id], k = kHuruf(id), sal = pengecoh(id, 2), P = x => H[x].sambung ? pilih(['awal', 'tengah', 'akhir']) : 'akhir'; let salah = false;
    I.innerHTML = `<p>Cari huruf yang sama.</p><div class="kotak"></div><div class="pilihan"></div><div class="beda"></div>`; $('.kotak').append(huruf(h.h, '', besar(132), tintu(k)));
    bicara('samaMana', nadaH(id));
    acak([id, ...sal]).forEach(x => {
      const b = document.createElement('button'); b.className = 'ops'; b.dataset.id = x; b.setAttribute('aria-label', 'Pilihan huruf'); b.append(huruf(bentuk(H[x], P(x)), '', lebarOps(), tintu(k))); $('.pilihan').append(b);
      b.onclick = () => {
        if (I.dataset.beres || b.classList.contains('bukan')) return;
        if (x === id) { I.dataset.beres = 1; b.classList.add('ya'); if (!salah) { catat(k, true, 0); M.benar++; } Suara.ucap([puji(), nadaH(id)]); return tombol(K, 'Lanjut', lanjut); }
        b.classList.add('bukan'); if (salah) return; salah = true; catat(k, false, 0, kHuruf(x)); ulangNanti({ t: 'sama', id }); perbandingan($('.beda'), id, x, 'f');
      };
    });
  },

  tandaBaru(I, K, { tanda, id }) {
    const t = tanda === 'k' ? 'kasrahBaru' : 'dhammahBaru'; I.innerHTML = `<div class="kotak"></div><h2>${tanda === 'k' ? 'Kasrah: bunyi i' : 'Dhammah: bunyi u'}</h2><p>${UCAP[t]}</p><div class="beda"></div>`;
    $('.kotak').append(huruf(H[id].h, HAR[tanda], besar(200), 0)); $('.kotak').onclick = () => Suara.ucap(nadaH(id, tanda));
    ['f', tanda].forEach(x => { const b = document.createElement('button'); b.append(huruf(H[id].h, HAR[x], besar(96), 0)); b.append({ f: 'a', k: 'i', d: 'u' }[x]); b.onclick = () => Suara.ucap(nadaH(id, x)); $('.beda').append(b); });
    bicara(t, nadaH(id, tanda)); tombol(K, 'Lanjut', lanjut);
  },
  tanda(I, K, s) {
    const k = kHuruf(s.id, s.har); let salah = false; I.innerHTML = `${s.bisu ? `<p class="kt">Mana yang dibaca ini?</p><div class="lat">${latin(s.id, s.har)}</div>` : `<p>Mana yang bunyinya sama?</p><button class="putar" aria-label="Dengar">${IKON.suara}</button>`}<div class="pilihan"></div><p class="redup" id="ktr"></p>`;
    const bunyi = () => Suara.ucap(s.bisu ? 'cariH' : [nadaH(s.id, s.har)]); if (!s.bisu) $('.putar').onclick = bunyi; if (s.bisu) bunyi(); else bicara('pilihTanda', nadaH(s.id, s.har)); M.ucap = bunyi;
    acak(['f', 'k', 'd']).forEach(x => {
      const b = document.createElement('button'); b.className = 'ops'; b.dataset.id = x; b.setAttribute('aria-label', 'Pilihan tanda'); b.append(huruf(H[s.id].h, HAR[x], lebarOps(), 0)); $('.pilihan').append(b);
      b.onclick = () => {
        if (I.dataset.beres || b.classList.contains('bukan')) return;
        if (x === s.har) { I.dataset.beres = 1; b.classList.add('ya'); if (!salah) { catat(k, true, Date.now() - M.t0); M.benar++; } Suara.ucap([puji(), nadaH(s.id, s.har)]); return tombol(K, 'Lanjut', lanjut); }
        b.classList.add('bukan'); $('#ktr').textContent = 'Garis di atas: a. Garis di bawah: i. Wau kecil: u.'; Suara.ucap(['coba', nadaH(s.id, x), 250, nadaH(s.id, s.har)]); if (!salah) { salah = true; catat(k, false, 0, kHuruf(s.id, x)); ulangNanti(s); }
      };
    });
  },

  kata(I, K, { w }) {
    const p = pecah(w), n = nadaKata(w); I.innerHTML = `<p class="kt">${n ? 'Baca dulu. Lalu tekan hurufnya.' : 'Baca pelan-pelan dari kanan.'}</p><div class="ar kataB">${w}</div><div class="suku"></div>`; if (S.set.besar) $('.kataB').style.fontSize = '100px';
    const main = i => $$('.suku button').forEach((b, j) => b.classList.toggle('main', j === i));
    p.forEach((x, i) => { const b = document.createElement('button'); b.setAttribute('aria-label', H[x.id].nama); const kiri = byChar[x.c] && H[x.id].sambung && x.c !== 'أ' && i < p.length - 1, kanan = i > 0 && H[p[i - 1].id].sambung && x.c !== 'ء'; b.append(huruf((kanan ? ZWJ : '') + x.c + (kiri ? ZWJ : ''), HAR[x.har], besar(60), tintu(kHuruf(x.id)))); b.onclick = async () => { main(i); if (!n) b.dataset.l = latin(x.id, x.har); else { await Suara.ucap(nadaH(x.id, x.har)); main(-1); } }; $('.suku').append(b); });
    bicara(n ? 'bacaDulu' : 'bacaPelan');
    if (n) tombol(K, IKON.suara + 'Dengar semua', () => { let i = 0; Suara.ucap(n, x => { main(x && n.length > 1 ? i++ : -1); }); }, 0, 'dgr');
    else { const b = tombol(K, 'Cek bacaanku', () => { b.innerHTML = `<b style="font-size:24px">${bacaLatin(w)[0]}</b>`; }, 0, 'cekb'); }
    tombol(K, 'Lanjut', lanjut);
  },

  ciri(I, K, { u }) { const U = NGAJI[u]; I.innerHTML = `<h1>${U.judul}</h1><div class="kotak" style="padding:0 28px"><div class="ar kataB">${U.kata[0]}</div></div><p style="font-size:20px">${U.ciri}</p>`; bicara('ciri_' + U.id); tombol(K, 'Lanjut', lanjut); },

  bareng(I, K, { w, ids, cek }) {
    const n = nadaKata(w); I.innerHTML = `<h2>Baca Bareng</h2><div class="kotak" style="padding:0 30px;min-width:70%"><div class="ar kataB">${w}</div></div><p>Baca keras-keras ke Kakak, Ayah, atau Ibu.</p>`; bicara('bareng');
    if (n) { const b = tombol(I, IKON.suara + 'Dengar contoh', () => Suara.ucap(n), 0, 'dgr'); b.classList.remove('w'); } else { const b = tombol(I, 'Lihat bacaannya', () => { b.textContent = bacaLatin(w)[0]; }, 0, 'cekb'); b.classList.remove('w'); }
    const beri = (v) => { if (cek) { if (v !== 2) M.cek.salah++; return lanjut(); } if (v === 2) { ids.forEach(k => { catat(k, true, 0); item(k).br++; }); M.benar++; Simpan.simpan(); Suara.ucap(puji()).then(() => 0); return nanti(900); } if (v === 1) ids.forEach(k => { const t = item(k); t.n++; t.due = hari(); }); Simpan.simpan(); lanjut(); };
    K.innerHTML = '<p class="redup" style="text-align:center">Yang mendengarkan, pilih:</p>'; const d = document.createElement('div'); d.className = 'baris'; K.append(d);
    tombol(d, 'Hampir', () => sekali(K, () => beri(1)), 0, 'hampir'); tombol(d, 'Sudah benar', () => sekali(K, () => beri(2)), 1, 'benar'); tombol(K, cek ? 'Belum bisa' : 'Lagi sendiri, nanti saja', () => sekali(K, () => cek ? beri(0) : lanjut()), 0, 'nanti').classList.add('redup');
  },

  hitung(I, K, s) { return s.k[0] === 's' ? bersusun(I, K, s) : /^(kpk|fpb)/.test(s.k) && !kenal(s.k) ? TUGAS.chip(I, K, s) : hitungBiasa(I, K, s); },
};

function perbandingan(el, benar, salah, har) {
  el.innerHTML = ''; [benar, salah].forEach(x => { const b = document.createElement('button'); b.append(huruf(H[x].h, HAR[har], besar(84), 1)); b.append(kalimatTitik(H[x])); b.onclick = () => Suara.ucap([nadaH(x, har), 'titik_' + x]); el.append(b); });
  Suara.ucap(['coba', nadaH(benar, har), 'titik_' + benar, 250, nadaH(salah, har), 'titik_' + salah, 250, nadaH(benar, har)]);
}

/* ---- matematika ---- */
const ucapSoal = k => { if (!/^(\d|kpk|fpb)/.test(k)) return ['t:' + (biasa(k) ? tampil(k) + ' ?' : tampil(k))]; let m = /^(kpk|fpb)(\d+),(\d+)$/.exec(k); if (m) return [m[1], 'n' + m[2], 'n' + m[3]]; m = /^(\d+)([+\-x:])(\d+)$/.exec(k); return ['n' + m[1], { '+': 'tambahW', '-': 'kurangW', x: 'kaliW', ':': 'bagiW' }[m[2]], 'n' + m[3], 'berapa']; };
function papan(K, isian, kirim) {
  let v = ''; const el = document.createElement('div'); el.className = 'num'; el.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-n="${n}">${n}</button>`).join('') + `<button data-n="x" aria-label="Hapus">${IKON.hapus}</button><button data-n="0">0</button><button data-n="ok" class="ok" aria-label="Kirim">${IKON.ok}</button>`;
  const tulis = () => { isian().textContent = v; };
  const tekan = n => { if (el.dataset.mati) return; if (n === 'x') v = v.slice(0, -1); else if (n === 'ok') { if (v === '') return; const j = +v; v = ''; return kirim(j); } else if (v.length < 3) v = v === '0' ? n : v + n; tulis(); };
  el.onclick = e => { const b = e.target.closest('button'); if (b) tekan(b.dataset.n); }; K.append(el); papan.tekan = tekan; return el;
}
addEventListener('keydown', e => { if (!$('.num')) return; if (/^\d$/.test(e.key)) papan.tekan(e.key); else if (e.key === 'Backspace') papan.tekan('x'); else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') papan.tekan('ok'); });

function hitungBiasa(I, K, s) {
  const k = s.k, r = jawab(k), kf = /^[kf]p/.test(k), jrs = Object.values(MTK).flatMap(p => p.units).find(u => u.soal.includes(k))?.jurus;   // jurusnya tetap terlihat sampai soalnya lancar
  I.innerHTML = `${s.makhluk ? MAKHLUK(false) : ''}<div class="soal${/^\d|^r/.test(k) ? '' : ' kecil'}"><span>${tampil(k)}</span><span>=</span><span class="isian"></span></div>${!s.cek && (S.item[k]?.b || 0) < 2 && jrs ? `<p class="ing">${jrs}</p>` : ''}<div id="bt"></div>`;
  /* bantuan bukan jawaban: soalnya dipecah menurut jurusnya */
  const pecahkan = teks => { K.innerHTML = ''; Suara.diam(); if (kf) TUGAS.chip(I, K, { k, bantu: 1 }); else TUGAS.langkah(I, K, { k, bantu: 1, makhluk: s.makhluk }); if (teks) Suara.ucap(teks); };
  if (!s.cek) { const b = tombol($('#bt', I), IKON.lampu + 'Pakai jurus', () => { const t = item(k); t.n++; t.b = Math.max(1, t.b); t.due = hari(); Simpan.simpan(); ulangNanti(s); pecahkan(); }, 0, 'bantu'); b.classList.remove('w'); }
  bicara(...ucapSoal(k));
  const el = papan(K, () => $('.isian', I), j => {
    el.dataset.mati = 1; if (j === r) { const i = $('.isian', I); i.textContent = r; i.classList.add('ya'); if (s.makhluk) $('.makhluk', I).outerHTML = MAKHLUK(true); catat(k, true, Date.now() - M.t0); M.benar++; Suara.ucap(s.makhluk ? 'jinak' : puji()); return nanti(s.cek ? 700 : 1200); }
    if (s.cek) { M.cek.salah++; Suara.ucap('nanti'); return nanti(1700); }
    catat(k, false, 0); ulangNanti(s); pecahkan('pakaiJurus');
  });
}

function bersusun(I, K, s) {
  const [a, b] = s.k.match(/\d+/g).map(Number), L = susun(a, b), q = []; let n = 0, salah = 0, salahKini = 0;
  I.innerHTML = '<div id="ss"></div><div class="petunjuk" id="kt"></div>';
  const gb = () => { $('#ss').innerHTML = gambarKerja(s.k, n); $('#kt').textContent = n < L.length ? `${L[n].cur} dibagi ${b}, dapat berapa?` : `${a} : ${b} = ${a / b}`; };
  gb(); bicara('bagiBerapa');
  const el = papan(K, () => $('.isian2', I) || document.createElement('i'), j => {
    if (j !== L[n].q) { salah++; salahKini++; gb(); const c = L[n].cur; $('#kt').textContent = salahKini > 1 ? `${b} × ${L[n].q} = ${L[n].kali}. Jadi tulis ${L[n].q}.` : `Cari ${b} × berapa yang paling dekat dengan ${c}, tapi tidak lebih.`; if (salah === 1) { catat(s.k, false, 0); ulangNanti(s); } if (salahKini === 1) Suara.ucap('cobaHitung'); return; }
    q[n] = j; n++; salahKini = 0; gb(); if (n < L.length) return;
    el.dataset.mati = 1; if (!salah) { catat(s.k, true, Date.now() - M.t0); M.benar++; } Suara.ucap(puji()); if (s.cek) { if (salah) M.cek.salah++; return nanti(900); } K.innerHTML = ''; tombol(K, 'Lanjut', lanjut);
  });
}

/* ================= AREA ORANG TUA ================= */
LAYAR.gerbang = () => {
  APP.innerHTML = `<div class="bar">${ikon('kembali', 'Kembali', 'id="k"')}<h1>Area orang tua</h1></div><div class="isi"><p>Untuk Kakak, Ayah, dan Ibu.</p><button class="tbl tahan" id="th"><span>Tahan tombol ini 2 detik</span></button></div>`; $('#k').onclick = () => history.back();
  let t; const b = $('#th'), mulai = () => { b.classList.add('jalan-tahan'); t = setTimeout(() => ke('ortu', null, true), 1500); }, stop = () => { clearTimeout(t); b.classList.remove('jalan-tahan'); };
  b.onpointerdown = mulai; b.onpointerup = b.onpointerleave = b.onpointercancel = stop; b.oncontextmenu = e => e.preventDefault(); b.onkeydown = e => { if (e.key === 'Enter') ke('ortu', null, true); };
};
LAYAR.ortu = () => {
  const st = id => Math.min(...['f', 'k', 'd'].map(x => status(kHuruf(id, x))).filter((v, i) => i === 0 || v > 0)); const tk = Object.entries(S.tukar).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const nm = k => { const [, id, har] = k.split('_'); return H[id] ? `<span class="ar" style="font-size:26px">${H[id].h}${HAR[har]}</span>` : aman(k); }; const w7 = S.sesi.filter(x => x.d > hari() - 7), hr = new Set(w7.map(x => x.d)).size;
  const lambat = MTK.kali.units.flatMap(u => u.soal).filter(k => S.item[k]?.ms > 6000).sort((a, b) => S.item[b].ms - S.item[a].ms).slice(0, 5);
  APP.innerHTML = `<div class="bar">${ikon('kembali', 'Kembali', 'id="k"')}<h1>Area orang tua</h1></div>
  <div class="panel"><h2>7 hari terakhir</h2><p>Main ${hr} hari, ${w7.reduce((a, x) => a + x.m, 0)} menit, ${w7.length} sesi.</p><p class="redup" style="margin-top:8px">Paling membantu: temani di bagian “Baca Bareng”. Game ini tidak bisa menilai makhraj, jadi telinga guru atau keluarga tetap perlu.</p></div>
  <div class="panel"><h2>Peta huruf</h2><div class="grid7">${HURUF.map(h => `<div class="ar s${st(h.id)}">${h.h}</div>`).join('')}</div><div class="ket"><span><i></i>Belum</span><span><i class="s1"></i>Belajar</span><span><i class="s2"></i>Benar di 3 hari</span><span><i class="s3"></i>Juga sudah dibaca keras</span></div></div>
  <div class="panel"><h2>Sering tertukar</h2>${tk.length ? tk.map(([p, n]) => { const [a, b] = p.split('|'); return `<p>${nm(a)} dan ${nm(b)}: ${n} kali</p>`; }).join('') : '<p>Belum ada catatan.</p>'}</div>
  <div class="panel"><h2>Peta perkalian</h2><div class="peta"><span>×</span>${range(1, 10).map(n => `<span>${n}</span>`).join('')}${range(1, 10).map(a => `<span>${a}</span>` + range(1, 10).map(b => `<i class="s${Math.min(2, status(F(Math.min(a, b), 'x', Math.max(a, b))))}"></i>`).join('')).join('')}</div><p>${lambat.length ? 'Masih perlu waktu: ' + lambat.map(k => `${tampil(k)} (${Math.round(S.item[k].ms / 1000)} detik)`).join(', ') : 'Hijau artinya benar di 3 hari berbeda.'}</p><p style="margin-top:6px">${['tambah', 'bagi'].map(j => `${MTK[j].nama}: ${MTK[j].units.filter(unitSelesai).length} dari ${MTK[j].units.length} bagian`).join('<br>')}</p></div>
  <div class="panel"><h2>Pengaturan</h2><p style="margin-bottom:6px">Nama panggilan (hanya disimpan di HP ini)</p><input type="text" id="nm" maxlength="14" autocomplete="off" aria-label="Nama panggilan" value="${aman(S.nama)}">
    ${[['suara', 'Suara petunjuk'], ['besar', 'Huruf lebih besar'], ['warna', 'Warna bantu pada titik']].map(([k, t]) => `<button class="set" role="switch" aria-checked="${!!S.set[k]}" data-s="${k}"><span>${t}</span><span class="sak"></span></button>`).join('')}
    <button class="set" id="bk"><span>Buka semua pelajaran</span>${IKON.kunci.replace('<svg', '<svg width="26"')}</button></div>
  <div class="panel"><h2>Suara huruf</h2><p style="margin-bottom:10px">Dengarkan contohnya, atau ganti dengan suara guru ngajinya.</p><button class="tbl w" id="rk">${IKON.rekam}Buka suara huruf</button></div>
  <div class="panel"><h2>Cadangan</h2><p style="margin-bottom:10px">Kemajuan hanya ada di HP ini. Simpan cadangan sebelum ganti HP.</p><div class="baris"><button class="tbl" id="ex">Simpan</button><button class="tbl" id="im">Muat</button></div><input type="file" id="fl" accept=".json,application/json" hidden><button class="tbl w" id="rs" style="margin-top:10px">Mulai dari nol</button></div>
  <div class="panel"><h2>Sumber</h2><p>Font: Lexend dan Scheherazade New (SIL OFL). <span id="srcA"></span>Tidak ada iklan dan tidak ada data yang dikirim.</p></div>`;
  $('#k').onclick = () => history.back(); $('#rk').onclick = () => ke('rekam'); $('#nm').oninput = e => { S.nama = e.target.value.trim(); Simpan.simpan(); };
  $$('[data-s]').forEach(b => b.onclick = () => { const k = b.dataset.s; S.set[k] = S.set[k] ? 0 : 1; b.setAttribute('aria-checked', !!S.set[k]); Simpan.simpan(); });
  $('#bk').onclick = () => { [NGAJI, ...Object.values(MTK).map(p => p.units)].flat().forEach(u => S.buka[u.id] = 1); ['ngaji', ...Object.keys(MTK)].forEach(j => S.cek[j] = 1); Simpan.simpan(); pesan('Semua pelajaran terbuka.'); };
  $('#ex').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'cadangan-pulau-ilmu.json'; a.click(); pesan('Cadangan disimpan.'); };
  $('#im').onclick = () => $('#fl').click(); $('#fl').onchange = async e => { try { Simpan.impor(await e.target.files[0].text()); pesan('Cadangan dimuat.'); gambar(); } catch (x) { pesan('Berkas ini bukan cadangan Pulau Ilmu.'); } };
  let yakin = 0; $('#rs').onclick = e => { if (!yakin) { yakin = 1; e.currentTarget.textContent = 'Yakin? Tekan sekali lagi'; return; } S = kosong(); Simpan.simpan(); halPulau = null; pesan('Sudah dimulai dari nol.'); gambar(); };
  fetch('audio/h/sumber.txt').then(r => r.ok ? r.text() : '').then(t => { if (t && $('#srcA')) $('#srcA').textContent = t.trim() + ' '; }).catch(() => { });
};
LAYAR.rekam = () => {
  const kt = NGAJI.filter(u => u.bareng).flatMap(u => u.kata).filter((x, i, a) => a.indexOf(x) === i); let p = null, merekam = false;
  APP.innerHTML = `<div class="bar">${ikon('kembali', 'Kembali', 'id="k"')}<h1>Suara huruf</h1></div><p class="redup">Ketuk untuk mendengar. Garis putus: belum ada suaranya. Ungu: rekaman sendiri.</p><div class="rek" style="margin-top:12px"></div><div class="lekat"><div class="baris"><button class="tbl" id="hp" disabled>Hapus</button><button class="tbl u" id="rc" disabled>${IKON.rekam}Rekam</button></div></div>`;
  const G = $('.rek'); const warnai = b => { b.classList.toggle('kosong', !Suara.punya(b.dataset.n)); b.classList.toggle('sendiri', Suara.sendiri(b.dataset.n)); };
  const buat = (n, t) => { const b = document.createElement('button'); b.className = 'ar'; b.dataset.n = n; b.textContent = t; warnai(b); b.onclick = () => { if (merekam) return; $$('.pilih', G).forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); p = b; $('#rc').disabled = false; $('#hp').disabled = !Suara.sendiri(n); if (Suara.punya(n)) Suara.ucap('h:' + n); }; G.append(b); };
  HURUF.forEach(h => ['f', 'k', 'd'].forEach(x => buat(`${h.id}-${x}`, h.h + HAR[x]))); kt.forEach(w => buat('w:' + w, w));
  $('#k').onclick = () => history.back(); $('#hp').onclick = async () => { await Suara.hapus(p.dataset.n); warnai(p); $('#hp').disabled = true; };
  $('#rc').onclick = async () => { const b = $('#rc'); if (!merekam) { try { Suara.diam(); await Suara.rekamMulai(); merekam = true; b.innerHTML = 'Selesai'; } catch (e) { pesan('Izinkan mikrofon dulu, ya.'); } return; } merekam = false; await Suara.rekamStop(p.dataset.n); b.innerHTML = IKON.rekam + 'Rekam'; warnai(p); $('#hp').disabled = false; Suara.ucap('h:' + p.dataset.n); };
};

/* ================= MULAI ================= */
addEventListener('pointerdown', () => Suara.bukaKunci(), { capture: true, once: true });
addEventListener('contextmenu', e => { if (e.target.closest('canvas,button')) e.preventDefault(); });
(async () => {
  Simpan.muat(); await Promise.all([document.fonts.load('80px Naskh', 'بَ'), document.fonts.load('600 20px Lexend', 'A'), Suara.siap]).catch(() => { });
  ke('beranda', null, true); if (navigator.storage?.persist) navigator.storage.persist().catch(() => { });
  if ('serviceWorker' in navigator && location.protocol === 'https:') { const lama = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (lama && kini.nama === 'beranda') location.reload(); }); navigator.serviceWorker.register('sw.js').catch(() => { }); }
})();
