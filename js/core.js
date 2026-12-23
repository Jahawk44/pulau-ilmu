/* Penyimpanan, jadwal ulang, dan penyusun sesi. Tanpa DOM supaya bisa diuji. */
'use strict';
if (typeof require !== 'undefined' && typeof uraian === 'undefined') Object.assign(globalThis, require('./data.js'), require('./jurus.js'));

const KUNCI = 'pulau-ilmu-1', JEDA = [0, 1, 2, 4, 8, 16];
const kosong = () => ({ v: 1, nama: '', item: {}, tukar: {}, cek: {}, hadiah: [], sesi: [], buka: {}, jurus: {}, surah: {}, set: { suara: 1, besar: 0, warna: 1, menit: 10 } });
let S = kosong();
const Simpan = {
  muat() { try { const x = JSON.parse(localStorage.getItem(KUNCI)); if (x && x.v === 1) S = Object.assign(kosong(), x, { set: Object.assign(kosong().set, x.set) }); } catch (e) { /* data rusak: mulai baru */ } },
  simpan() { try { localStorage.setItem(KUNCI, JSON.stringify(S)); return true; } catch (e) { return false; } },
  impor(t) {
    const x = JSON.parse(t);
    if (!x || x.v !== 1 || typeof x.item !== 'object' || !Array.isArray(x.hadiah) || !Array.isArray(x.sesi)) throw new Error('Berkas ini bukan cadangan Pulau Ilmu.');
    S = Object.assign(kosong(), x, { set: Object.assign(kosong().set, x.set) }); this.simpan();
  },
};
let hariUji = null;
const hari = () => hariUji ?? Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const acak = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const pilih = a => a[Math.random() * a.length | 0];

/* item: b = tingkat 0..5, due = hari ulang, ok = hari-hari berhasil (maks 3), n/s = jumlah jawab/salah, ms = waktu, br = sudah dibaca bareng */
const item = k => S.item[k] || (S.item[k] = { b: 0, due: hari(), ok: [], n: 0, s: 0, ms: 0, br: 0 });
const kenal = k => !!S.item[k] && (S.item[k].n > 0 || S.item[k].b > 0);
function catat(k, benar, ms, tertukar) {
  const t = item(k), d = hari(); t.n++;
  if (benar) {
    if (!t.ok.includes(d)) { if (t.ok.length < 3) t.ok.push(d); t.b = Math.min(5, t.b + 1); t.due = d + JEDA[t.b]; }
    if (ms > 0 && ms < 60000) t.ms = t.ms ? Math.round(t.ms * .7 + ms * .3) : Math.round(ms);
  } else {
    t.s++; t.b = Math.max(0, t.b - 1); t.due = d;
    if (tertukar) { const p = [k, tertukar].sort().join('|'); S.tukar[p] = (S.tukar[p] || 0) + 1; }
  }
  Simpan.simpan();
}
const lancar = k => !!S.item[k] && S.item[k].ok.length >= 3;
const emas = k => lancar(k) && (!ngajiKey(k) || S.item[k].br > 0);
const ngajiKey = k => /^h_|^w_/.test(k);
/* status untuk laporan: 0 belum, 1 belajar, 2 lancar, 3 emas */
const status = k => !kenal(k) ? 0 : emas(k) ? 3 : lancar(k) ? 2 : 1;

/* ---- kunci item ---- */
const kHuruf = (id, har = 'f') => `h_${id}_${har}`;
const kunciUnit = u => u.soal || (u.huruf ? u.huruf.map(h => kHuruf(h)) : u.tanda ? HURUF.map(h => kHuruf(h.id, u.tanda)) : u.kata.map(w => 'w_' + w));
const perluJurus = u => !!u.soal && !S.jurus[u.id];      // matematika: jurusnya wajib diajarkan dulu, walau soalnya sudah bisa
const unitSelesai = u => { if (perluJurus(u)) return false; const k = kunciUnit(u); return k.filter(x => kenal(x) && S.item[x].b >= 1).length >= Math.ceil(k.length * (u.tanda ? .5 : .8)); };
const daftar = jalur => jalur === 'ngaji' ? NGAJI : MTK[jalur].units;
const terbuka = (jalur, i) => i === 0 || !!S.buka[daftar(jalur)[i].id] || unitSelesai(daftar(jalur)[i - 1]);
const unitKini = jalur => { const d = daftar(jalur); const i = d.findIndex((u, i) => terbuka(jalur, i) && !unitSelesai(u)); return i < 0 ? d.length - 1 : i; };
const hurufKenal = () => HURUF.filter(h => kenal(kHuruf(h.id)));

/* pilihan jawaban: yang mirip dulu; hanya huruf yang sudah dikenal kalau cukup */
function pengecoh(id, n) {
  const boleh = hurufKenal().map(h => h.id); const m = MIRIP[id];
  const urut = [...acak(m.filter(x => boleh.includes(x))), ...acak(boleh.filter(x => x !== id && !m.includes(x))), ...acak(m)];
  const beda = urut.filter((x, i) => x !== id && urut.indexOf(x) === i);
  return beda.slice(0, n);
}

/* ---- susun sesi ngaji ---- */
const jatuhTempo = saring => Object.keys(S.item).filter(k => saring(k) && kenal(k) && S.item[k].due <= hari()).sort((a, b) => S.item[a].b - S.item[b].b || S.item[a].due - S.item[b].due);
const beda = (a, f) => a.filter((x, i) => a.findIndex(y => f(y) === f(x)) === i);
/* 4 huruf dengan bunyi latin berbeda, dimulai dari fokus */
function empatHuruf(fokus, har) {
  const semua = [...fokus, ...acak(fokus.flatMap(id => MIRIP[id]).filter(id => kenal(kHuruf(id)))), ...acak(hurufKenal().map(h => h.id)), ...fokus.flatMap(id => MIRIP[id]), 'ba', 'mim', 'lam', 'ra'];
  return beda(semua, id => latin(id, har)).slice(0, 4);
}
function sesiNgaji(ui) {
  const u = NGAJI[ui], L = [];
  jatuhTempo(k => k.startsWith('h_') && !(u.huruf || []).includes(k.split('_')[1])).slice(0, 3).forEach((k, i) => { const [, id, har] = k.split('_'); L.push({ t: i % 2 ? 'baca' : 'dengar', id, har }); });
  if (u.huruf) {
    const baru = u.huruf.filter(h => !kenal(kHuruf(h))).slice(0, 2), fokus = baru.length ? baru : u.huruf;
    baru.forEach(id => { L.push({ t: 'kenalan', id }, { t: 'tulis', id }); if (H[id].titik[0]) L.push({ t: 'titik', id }); L.push({ t: 'dengar', id, har: 'f', n: 2 }); });
    if (!baru.length) fokus.forEach(id => L.push({ t: 'tulis', id }));
    acak(fokus).forEach(id => L.push({ t: 'sama', id }, { t: 'baca', id, har: 'f' }));
    L.push(pilih([{ t: 'pasangkan', h: empatHuruf(fokus, 'f'), har: 'f' }, { t: 'pancing', id: pilih(fokus), har: 'f' }]));
    const siap = u.kata.filter(w => pecah(w).every(x => kenal(kHuruf(x.id)) || fokus.includes(x.id))), kata = acak(siap.length ? siap : u.kata);
    L.push({ t: 'rangkai', w: kata[0] }, { t: 'kata', w: kata[1 % kata.length] }, { t: 'bacaKata', w: kata[1 % kata.length] }, { t: 'bareng', w: kata[0], ids: fokus.map(h => kHuruf(h)) });
  } else if (u.tanda) {
    const K = hurufKenal().map(h => h.id), sumber = K.length >= 4 ? K : HURUF.slice(8, 16).map(h => h.id);
    const urut = acak(sumber).sort((a, b) => (S.item[kHuruf(a, u.tanda)]?.n || 0) - (S.item[kHuruf(b, u.tanda)]?.n || 0));
    if (!S.jurus[u.id]) L.push({ t: 'pelajaran', id: u.id });
    urut.slice(0, 4).forEach((id, i) => L.push({ t: i % 2 ? 'baca' : 'tanda', id, har: u.tanda }));
    L.push({ t: 'tanda', id: urut[0], har: 'f' }, { t: 'pasangkan', h: empatHuruf(urut.slice(0, 2), u.tanda), har: u.tanda }, { t: 'pancing', id: urut[1], har: u.tanda });
    const w = acak(u.kata); L.push({ t: 'rangkai', w: w[2] }, { t: 'kata', w: w[0] }, { t: 'bacaKata', w: w[0] }, { t: 'bacaKata', w: w[1] }, { t: 'bareng', w: w[1], ids: urut.slice(0, 4).map(h => kHuruf(h, u.tanda)) });
  } else {
    L.push(S.jurus[u.id] ? { t: 'ciri', u: ui } : { t: 'pelajaran', id: u.id });
    const w = acak(u.kata).sort((a, b) => (S.item['w_' + a]?.b || 0) - (S.item['w_' + b]?.b || 0));
    w.slice(0, 4).forEach(x => L.push({ t: 'bacaKata', w: x })); L.push({ t: 'pasangkan', w: w.slice(0, 4) }); w.slice(0, 3).forEach(x => L.push({ t: 'bareng', w: x, ids: ['w_' + x] }));
  }
  return L;
}

/* ---- susun sesi matematika ---- */
const tugasSoal = (k, x) => ({ t: bentukSoal(k), k, ...x });
const unitDari = (jalur, k) => MTK[jalur].units.find(u => u.soal.includes(k));
/* pilihan jurus: satu cocok, dua jelas tidak cocok */
function soalJurus(jalur, k) {
  const p = biasa(k), u = unitDari(jalur, k); if (!p || !u || !u.fam) return null;
  const salah = acak(MTK[jalur].units.filter(x => x.fam && x !== u && !x.fam(p.a, p.b, p.op))).sort((a, b) => !!S.jurus[b.id] - !!S.jurus[a.id]).slice(0, 2);
  return salah.length === 2 ? { t: 'jurusApa', k, u: u.id, ops: acak([u.id, ...salah.map(x => x.id)]), jalur } : null;
}
const empatSoal = ks => beda(ks.filter(biasa), jawab).slice(0, 4);
function sesiMtk(jalur, ui) {
  const u = MTK[jalur].units[ui], semua = MTK[jalur].units.flatMap(x => x.soal), L = [];
  const baru = u.soal.filter(k => !kenal(k)).slice(0, u.baru || (u.khusus ? 2 : 3)), lama = acak(u.soal.filter(kenal)).sort((a, b) => S.item[a].b - S.item[b].b || S.item[a].due - S.item[b].due);
  if (!S.jurus[u.id]) L.push({ t: 'pelajaran', id: u.id }); else L.push({ t: 'ingat', id: u.id, jalur, k: baru[2] || baru[0] || u.soal[Math.min(2, u.soal.length - 1)] });
  const ulang = jatuhTempo(k => semua.includes(k) && !u.soal.includes(k)).slice(0, u.khusus ? 2 : 3).map(k => tugasSoal(k));   // ulangan lama di akhir, bukan sebelum belajar
  if (u.khusus) { baru.forEach(k => L.push(tugasSoal(k))); lama.slice(0, baru.length ? 2 : 4).forEach(k => L.push(tugasSoal(k))); }
  else {
    const antri = lama.slice(0, baru.length ? 3 : 6);
    baru.forEach((k, i) => { if (i < 2) L.push({ t: 'langkah', k, latih: 1 }); L.push(tugasSoal(k)); if (antri.length) L.push(tugasSoal(antri.shift())); });
    antri.forEach(k => L.push(tugasSoal(k)));
    const pk = [...baru, ...lama], j = pk.map(k => soalJurus(jalur, k)).find(Boolean), e = empatSoal([...pk, ...acak(u.soal), ...acak(semua.filter(kenal)), ...acak(semua)]);
    if (j) L.push(j); if (e.length === 4) L.push({ t: 'pasangkan', s: e }); if (biasa(pk[pk.length - 1])) L.push({ t: 'pancing', k: pk[pk.length - 1] });
    acak(baru).slice(0, 2).forEach(k => L.push(tugasSoal(k)));
  }
  L.push(...ulang);
  if (jalur === 'kali' && (baru.length || !S.jurus[u.id])) L.push({ t: 'peta', id: u.id });
  return L;
}
const soalJalur = jalur => MTK[jalur].units.flatMap(u => u.soal).filter(kenal);
function sesiCampur(jalur) {                     // ulangan: yang paling lemah dulu
  if (jalur === 'ngaji') {
    const K = acak(Object.keys(S.item).filter(k => k.startsWith('h_') && kenal(k))).sort((a, b) => S.item[a].b - S.item[b].b).slice(0, 8);
    return K.map((k, i) => { const [, id, har] = k.split('_'); return i % 4 === 3 ? { t: 'pancing', id, har } : i % 4 === 2 ? { t: 'pasangkan', h: empatHuruf([id], har), har } : { t: i % 2 ? 'baca' : 'dengar', id, har }; });
  }
  const K = acak(soalJalur(jalur)).sort((a, b) => S.item[a].b - S.item[b].b).slice(0, 8), L = K.map(k => tugasSoal(k)), e = empatSoal([...K, ...acak(soalJalur(jalur))]), j = K.map(k => soalJurus(jalur, k)).find(Boolean);
  if (e.length === 4) L.splice(3, 0, { t: 'pasangkan', s: e }); if (j) L.splice(5, 0, j); return L;
}
const bandel = jalur => soalJalur(jalur).filter(k => biasa(k) && S.item[k].s > 0 && S.item[k].b < 4).sort((a, b) => S.item[b].s - S.item[a].s);
const sesiBandel = jalur => bandel(jalur).slice(0, 4).flatMap(k => [{ t: 'langkah', k, latih: 1, makhluk: 1 }, tugasSoal(k, { makhluk: 2 })]);
function sesiKantin(jalur) {
  const K = acak(soalJalur(jalur).filter(k => /^\d/.test(k) && Math.min(...angka2(k)) > 1)), cad = { kali: ['2x3', '2x5', '3x10'], tambah: ['4+2', '7+3', '5+2'], bagi: ['20:10', '12:2', '15:5'] }[jalur];
  return [1, 1, 2, 2, 3].map((tk, i) => ({ t: 'kantin', c: kantin(jalur, K[i] || pilih(cad), tk) }));
}

/* ---- cek awal: berhenti begitu sudah kelihatan batasnya ---- */
function soalCek(jalur) {
  if (jalur === 'ngaji') return NGAJI.filter(u => u.huruf).map((u, i) => ({ ui: i, soal: acak(u.huruf).slice(0, 2).map(id => ({ t: 'dengar', id, har: 'f', n: 3, cek: 1 })) }));
  return [];                                     // matematika tidak dites dulu: langsung belajar
}
function hasilCek(jalur, ui, lulus) {          // unit yang lulus dianggap dikenal, tetap diulang besok
  if (!lulus) return;
  kunciUnit(daftar(jalur)[ui]).forEach((k, i) => { const t = item(k); if (!t.n) { t.b = 1; t.due = hari() + 1 + i % 3; } });
  Simpan.simpan();
}

if (typeof module !== 'undefined') module.exports = { get S() { return S; }, reset() { S = kosong(); }, setHari(d) { hariUji = d; }, Simpan, catat, kenal, lancar, emas, status, item, kHuruf, kunciUnit, unitSelesai, unitKini, terbuka, pengecoh, sesiNgaji, sesiMtk, sesiCampur, sesiBandel, sesiKantin, soalJurus, empatHuruf, soalCek, hasilCek, JEDA };
