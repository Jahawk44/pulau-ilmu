/* Penyimpanan, jadwal ulang, dan penyusun sesi. Tanpa DOM supaya bisa diuji. */
'use strict';
if (typeof require !== 'undefined' && typeof HURUF === 'undefined') Object.assign(globalThis, require('./data.js'));

const KUNCI = 'pulau-ilmu-1', JEDA = [0, 1, 2, 4, 8, 16];
const kosong = () => ({ v: 1, nama: '', item: {}, tukar: {}, cek: {}, hadiah: [], sesi: [], buka: {}, set: { suara: 1, besar: 0, warna: 1, menit: 10 } });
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
const unitSelesai = u => { const k = kunciUnit(u); return k.filter(x => kenal(x) && S.item[x].b >= 1).length >= Math.ceil(k.length * (u.tanda ? .5 : .8)); };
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
function sesiNgaji(ui) {
  const u = NGAJI[ui], L = [];
  const lama = jatuhTempo(k => k.startsWith('h_') && !(u.huruf || []).includes(k.split('_')[1])).slice(0, 3);
  lama.forEach(k => { const [, id, har] = k.split('_'); L.push({ t: 'dengar', id, har }); });
  if (u.huruf) {
    const baru = u.huruf.filter(h => !kenal(kHuruf(h))).slice(0, 2), fokus = baru.length ? baru : u.huruf;
    baru.forEach(id => L.push({ t: 'kenalan', id }, { t: 'tulis', id }, { t: 'dengar', id, har: 'f', n: 2 }));
    if (!baru.length) fokus.forEach(id => L.push({ t: 'tulis', id }));
    acak(fokus).forEach(id => L.push({ t: 'sama', id }));
    acak(fokus).forEach(id => L.push({ t: 'dengar', id, har: 'f', n: 3 }));
    const siap = u.kata.filter(w => pecah(w).every(x => kenal(kHuruf(x.id)) || fokus.includes(x.id)));
    const kata = acak(siap.length ? siap : u.kata);
    kata.slice(0, 2).forEach(w => L.push({ t: 'kata', w }));
    L.push({ t: 'bareng', w: kata[0], ids: fokus.map(h => kHuruf(h)) });
  } else if (u.tanda) {
    const K = hurufKenal().map(h => h.id), sumber = K.length >= 4 ? K : HURUF.slice(0, 8).map(h => h.id);
    const urut = acak(sumber).sort((a, b) => (S.item[kHuruf(a, u.tanda)]?.n || 0) - (S.item[kHuruf(b, u.tanda)]?.n || 0));
    if (!sumber.some(id => kenal(kHuruf(id, u.tanda)))) L.push({ t: 'tandaBaru', tanda: u.tanda, id: urut[0] });
    urut.slice(0, 4).forEach(id => L.push({ t: 'tanda', id, har: u.tanda }));
    L.push({ t: 'tanda', id: urut[0], har: 'f' });
    const w = acak(u.kata); L.push({ t: 'kata', w: w[0] }, { t: 'kata', w: w[1] }, { t: 'bareng', w: w[0], ids: urut.slice(0, 4).map(h => kHuruf(h, u.tanda)) });
  } else {
    L.push({ t: 'ciri', u: ui });
    acak(u.kata).sort((a, b) => (S.item['w_' + a]?.b || 0) - (S.item['w_' + b]?.b || 0)).slice(0, 4).forEach(w => L.push({ t: 'bareng', w, ids: ['w_' + w] }));
  }
  return L;
}

/* ---- susun sesi matematika: fakta baru diselipkan di antara yang lama ---- */
function sesiMtk(jalur, ui) {
  const u = MTK[jalur].units[ui], semua = MTK[jalur].units.flatMap(x => x.soal), L = [];
  const berat = u.tipe === 'susun' || u.tipe === 'kpk' || u.tipe === 'fpb';
  const tempo = jatuhTempo(k => semua.includes(k) && !u.soal.includes(k)).slice(0, berat ? 2 : 3);
  const baru = u.soal.filter(k => !kenal(k)).slice(0, berat ? 2 : 3);
  const lama = acak(u.soal.filter(k => kenal(k))).sort((a, b) => S.item[a].b - S.item[b].b || S.item[a].due - S.item[b].due).slice(0, baru.length ? (berat ? 1 : 4) : (berat ? 3 : 7));
  tempo.forEach(k => L.push({ t: 'hitung', k }));
  if (baru.length || !lama.length) L.push({ t: 'jurus', jalur, ui, k: baru[0] || u.soal[0] });
  const antri = lama.map(k => ({ t: 'hitung', k }));
  baru.forEach((k, i) => {
    L.push({ t: 'hitung', k, baru: 1 });
    if (antri.length) L.push(antri.shift());
    if (i > 0 && !berat) L.push({ t: 'hitung', k: baru[i - 1] });
  });
  if (baru.length && !berat) L.push({ t: 'hitung', k: baru[baru.length - 1] });
  return L.concat(antri);
}

/* ---- cek awal: berhenti begitu sudah kelihatan batasnya ---- */
function soalCek(jalur) {
  if (jalur === 'ngaji') return NGAJI.filter(u => u.huruf).map((u, i) => ({ ui: i, soal: acak(u.huruf).slice(0, 2).map(id => ({ t: 'dengar', id, har: 'f', n: 3, cek: 1 })) }));
  return MTK[jalur].units.map((u, i) => ({ ui: i, soal: acak(u.soal).slice(0, 2).map(k => ({ t: 'hitung', k, cek: 1 })) }));
}
function hasilCek(jalur, ui, lulus) {          // unit yang lulus dianggap dikenal, tetap diulang besok
  if (!lulus) return;
  kunciUnit(daftar(jalur)[ui]).forEach((k, i) => { const t = item(k); if (!t.n) { t.b = 1; t.due = hari() + 1 + i % 3; } });
  Simpan.simpan();
}

if (typeof module !== 'undefined') module.exports = { get S() { return S; }, reset() { S = kosong(); }, setHari(d) { hariUji = d; }, Simpan, catat, kenal, lancar, emas, status, item, kHuruf, kunciUnit, unitSelesai, unitKini, terbuka, pengecoh, sesiNgaji, sesiMtk, soalCek, hasilCek, JEDA };
