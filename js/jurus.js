/* Isi semua jurus: pelajaran selangkah-selangkah, dan uraian tiap soal menurut jurusnya. Tanpa DOM. */
'use strict';
if (typeof require !== 'undefined' && typeof HURUF === 'undefined') Object.assign(globalThis, require('./data.js'));

const L_ = (say, vis) => ({ say, vis });
const eq = (...l) => ({ t: 'eq', l }), dots = (r, c, bagi = 99, cap = '') => ({ t: 'dots', r, c, bagi, cap }), tanya = (q, a) => ({ t: 'tanya', q, a });
const nol = n => ({ t: 'nol', n }), copot = n => ({ t: 'copot', n }), dobel = (n, x) => ({ t: 'dobel', n, x }), belah = n => ({ t: 'belah', n });
const jari = (lipat, o = {}) => ({ t: 'jari', lipat, ...o }), kotak = (atas, bawah = 0, o = {}) => ({ t: 'kotak', atas, bawah, ...o }), langkahG = (dari, lompat) => ({ t: 'garis', dari, lompat });
const kel = (a, b, tutup = '') => ({ t: 'kel', a, b, tutup }), kerja = (k, n) => ({ t: 'kerja', k, n });

/* fam(a,b): soal ini memang bisa memakai jurus ini. baru: jumlah soal baru per sesi. */
const punya = n => (a, b) => a === n || b === n, bagiN = (...n) => (a, b) => n.includes(b);
const kaliS = (n, bs) => bs.map(b => `${Math.min(n, b)}x${Math.max(n, b)}`);
MTK.kali.units = [
  { id: 'x10', judul: 'Kali 10: Tempel Nol', jurus: 'Tempel nol di belakang angkanya.', baru: 5, n: 10, fam: punya(10), soal: kaliS(10, range(1, 10)), ajar: [
    L_('Kali 10 itu gampang. Tempel nol di belakang angkanya. Ketuk nolnya!', nol(7)), L_('Berlaku untuk semua angka. Coba 4 kali 10.', nol(4)),
    L_('Ini buktinya. 4 baris, tiap baris isi 10. Semuanya 40.', dots(4, 10, 99, '4 × 10 = 40')), L_('Sekarang kamu. Tempel nol di belakang 9.', tanya('9 × 10 =', 90)), L_('Dibalik juga sama. Tetap tempel nol.', tanya('10 × 6 =', 60))] },
  { id: 'x1', judul: 'Kali 1: Angka Tetap', jurus: 'Kali 1, angkanya tidak berubah.', baru: 5, n: 1, fam: punya(1), soal: kaliS(1, range(1, 9)), ajar: [
    L_('Kali 1 artinya cuma ada satu kelompok.', dots(1, 6, 99, '1 × 6 = 6')), L_('Jadi angkanya tetap. Tidak berubah sama sekali.', eq('8 × 1 = 8', '1 × 3 = 3')), L_('Coba kamu.', tanya('7 × 1 =', 7)), L_('Hati-hati, jangan tertukar dengan tambah 1.', eq('7 × 1 = 7', '7 + 1 = 8')), L_('Satu lagi.', tanya('1 × 9 =', 9))] },
  { id: 'x2', judul: 'Kali 2: Kembar', jurus: 'Dobel. Tambah angka itu dengan dirinya sendiri.', baru: 4, n: 2, fam: punya(2), soal: kaliS(2, range(2, 9)), ajar: [
    L_('Kali 2 artinya kembar. Ada dua baris yang sama.', dots(2, 7, 1)), L_('Tinggal didobel. Ketuk tombol Dobel!', dobel(7, 1)), L_('7 tambah 7 jadi 14. Jadi 7 kali 2 juga 14.', eq('7 + 7 = 14', '7 × 2 = 14')), L_('Coba. Dobel dari 6 berapa?', tanya('6 + 6 =', 12)), L_('Pakai jurus yang sama.', tanya('8 × 2 =', 16))] },
  { id: 'x5', judul: 'Kali 5: Setengah', jurus: 'Kali 10 dulu, lalu ambil setengahnya.', n: 5, fam: punya(5), soal: kaliS(5, range(3, 9)), ajar: [
    L_('Kali 5 itu setengah dari kali 10. Kali 10 dulu. Ketuk nolnya!', nol(6)), L_('Sekarang belah dua. Ketuk 60!', belah(60)), L_('Setengah dari 60 adalah 30. Jadi 6 kali 5 sama dengan 30.', eq('6 × 10 = 60', '6 × 5 = 30')),
    L_('Kalau 70? Belah 60 jadi 30. Belah 10 jadi 5. Gabungkan.', eq('30 + 5 = 35', '7 × 5 = 35')), L_('Coba. Kali 10 dulu.', tanya('8 × 10 =', 80)), L_('Sekarang setengahnya.', tanya('8 × 5 =', 40)), L_('Cek hasilmu. Kali 5 selalu berakhir 0 atau 5.', eq('5, 10, 15, 20, 25', '30, 35, 40, 45, 50'))] },
  { id: 'xb', judul: 'Bolak-balik', jurus: 'Dibalik, hasilnya sama. Hafal satu, dapat dua.', baru: 4, balik: 1, soal: ['r7x2', 'r9x2', 'r6x5', 'r9x5', 'r7x10', 'r8x5', 'r6x2', 'r7x5'], ajar: [
    L_('3 baris isi 7. Semuanya 21. Ketuk Putar!', { t: 'putar', r: 3, c: 7 }), L_('Setelah diputar jadi 7 baris isi 3. Jumlahnya tetap 21.', eq('3 × 7 = 21', '7 × 3 = 21')), L_('Hafal satu, dapat dua!', eq('6 × 5 = 5 × 6', '9 × 2 = 2 × 9')), L_('Ingat 2 kali 8. Lalu balik.', tanya('8 × 2 =', 16))] },
  { id: 'x9', judul: 'Kali 9: Jurus Jari', jurus: 'Tekuk jari sesuai angkanya. Kiri puluhan, kanan satuan.', n: 9, fam: punya(9), soal: kaliS(9, [3, 4, 6, 7, 8, 9]), ajar: [
    L_('Buka semua jarimu. Jari paling kiri nomor 1. Paling kanan nomor 10.', jari(0)), L_('Kita hitung 9 kali 4. Tekuk jari nomor 4. Ketuk juga di layar!', jari(4, { ketuk: 1 })), L_('Jari di sebelah kirinya ada 3. Itu puluhan.', jari(4, { fokus: 'kiri', cap: '3 puluhan' })),
    L_('Jari di sebelah kanannya ada 6. Itu satuan.', jari(4, { fokus: 'kanan', cap: '6 satuan' })), L_('Gabungkan 3 dan 6. Jadi 36!', eq('9 × 4 = 36')), L_('Sekarang 9 kali 7. Tekuk jari nomor 7!', jari(7, { ketuk: 1 })), L_('Berapa jari di kiri, berapa jari di kanan? Gabungkan.', tanya('9 × 7 =', 63, jari(7)))] },
  { id: 'x3', judul: 'Kali 3: Dobel Tambah Satu', jurus: 'Dobel dulu, lalu tambah satu kelompok lagi.', n: 3, fam: punya(3), soal: kaliS(3, [3, 4, 6, 7, 8]), ajar: [
    L_('3 kali 6 artinya 3 baris isi 6.', dots(3, 6, 2)), L_('Dua baris dulu. Dobel 6. Ketuk Dobel!', dobel(6, 1)), L_('Tinggal tambah satu baris lagi.', eq('12 + 6 = 18', '3 × 6 = 18')), L_('Coba 3 kali 7. Dobel 7 dulu.', tanya('7 + 7 =', 14)), L_('Lalu tambah 7 lagi.', tanya('14 + 7 =', 21)), L_('Jadi 3 kali 7 berapa?', tanya('3 × 7 =', 21))] },
  { id: 'x4', judul: 'Kali 4: Dobel-dobel', jurus: 'Dobel, lalu dobel lagi.', n: 4, fam: punya(4), soal: kaliS(4, [4, 6, 7, 8]), ajar: [
    L_('4 baris itu 2 baris, lalu 2 baris lagi.', dots(4, 7, 2)), L_('Jadi dobel dua kali. Ketuk Dobel dua kali!', dobel(7, 2)), L_('7 jadi 14, lalu jadi 28.', eq('7 → 14 → 28', '4 × 7 = 28')), L_('Coba 4 kali 6. Dobel 6 dulu.', tanya('6 + 6 =', 12)), L_('Dobel lagi.', tanya('12 + 12 =', 24)), L_('Jadi 4 kali 6 berapa?', tanya('4 × 6 =', 24))] },
  { id: 'x6', judul: 'Kali 6: Kali 5 Tambah Satu', jurus: 'Kali 5 dulu, lalu tambah satu kelompok lagi.', n: 6, fam: punya(6), soal: kaliS(6, [6, 7, 8]), ajar: [
    L_('6 baris itu 5 baris, tambah 1 baris.', dots(6, 7, 5)), L_('5 baris dulu, pakai jurus Setengah. 5 kali 7 sama dengan 35.', eq('7 × 10 = 70', '7 × 5 = 35')), L_('Tambah satu baris lagi, isinya 7.', eq('35 + 7 = 42', '6 × 7 = 42')), L_('Coba 6 kali 8. Kali 5 dulu.', tanya('5 × 8 =', 40)), L_('Tambah 8 lagi.', tanya('40 + 8 =', 48))] },
  { id: 'x7', judul: 'Kali 7: Pecah dan Urut', jurus: 'Pecah jadi 5 dan 2. Untuk 7 × 8, ingat 5, 6, 7, 8.', n: 7, fam: punya(7), soal: ['7x7', '7x8'], ajar: [
    L_('7 baris kita pecah jadi 5 baris dan 2 baris.', dots(7, 7, 5)), L_('5 kali 7 sama dengan 35. 2 kali 7 sama dengan 14.', eq('5 × 7 = 35', '2 × 7 = 14')), L_('Gabungkan.', tanya('35 + 14 =', 49)), L_('Sekarang soal paling bandel, 7 kali 8. Ada rahasianya. Ketuk Baca urut!', { t: 'urut' }), L_('56 sama dengan 7 kali 8. Jadi berapa?', tanya('7 × 8 =', 56))] },
  { id: 'x8', judul: 'Kali 8: Dobel Tiga Kali', jurus: 'Dobel, dobel, dobel lagi.', n: 8, fam: punya(8), soal: ['8x8', 'r8x3', 'r8x4', 'r8x6'], ajar: [
    L_('8 baris itu dobel tiga kali. Ketuk Dobel tiga kali!', dobel(8, 3)), L_('8 jadi 16, jadi 32, jadi 64.', eq('8 → 16 → 32 → 64', '8 × 8 = 64')), L_('Coba 8 kali 3. Dobel pertama.', tanya('3 + 3 =', 6)), L_('Dobel kedua.', tanya('6 + 6 =', 12)), L_('Dobel ketiga.', tanya('12 + 12 =', 24)), L_('Jadi 8 kali 3 berapa?', tanya('8 × 3 =', 24))] },
];

const plus = p => p.map(([a, b]) => `${a}+${b}`), min_ = p => p.map(([a, b]) => `${a}-${b}`);
MTK.tambah.units = [
  { id: 'p01', judul: 'Tambah 0 dan 1', jurus: 'Tambah 0 tetap. Tambah 1 maju satu.', baru: 5, fam: (a, b, o) => o === '+' && Math.min(a, b) <= 1, soal: plus([[6, 0], [9, 0], [4, 1], [6, 1], [7, 1], [8, 1], [1, 5], [0, 8]]), ajar: [
    L_('Tambah 0 artinya tidak ditambah apa-apa. Tetap 6.', kotak(6, 0, { cap: '6 + 0 = 6' })), L_('Tambah 1 artinya maju satu langkah. Ketuk Lompat!', langkahG(6, [1])), L_('Coba.', tanya('8 + 1 =', 9)), L_('Yang ini?', tanya('7 + 0 =', 7))] },
  { id: 'p2', judul: 'Tambah 2: Lompat Dua', jurus: 'Lompat dua kali dari angka itu.', baru: 4, fam: (a, b, o) => o === '+' && Math.min(a, b) === 2, soal: plus([[4, 2], [5, 2], [6, 2], [7, 2], [3, 2], [9, 2]]), ajar: [
    L_('Tambah 2 artinya lompat dua kali. Ketuk Lompat dua kali!', langkahG(5, [1, 1])), L_('5, lalu 6, lalu 7. Selesai!', eq('5 + 2 = 7')), L_('Coba. Mulai dari 8, lompat dua.', tanya('8 + 2 =', 10))] },
  { id: 'pb', judul: 'Mulai dari yang Besar', jurus: 'Balik soalnya. Mulai dari angka yang besar.', soal: plus([[2, 5], [2, 7], [3, 5], [3, 6], [2, 6], [1, 7]]), ajar: [
    L_('2 tambah 8. Mana yang lebih besar? 8!', eq('2 + 8 = 8 + 2')), L_('Mulai dari 8, lalu lompat 2 kali. Lebih cepat!', langkahG(8, [1, 1])), L_('Coba. Mulai dari 7, lompat 2.', tanya('2 + 7 =', 9)), L_('Mulai dari 6, lompat 3.', tanya('3 + 6 =', 9))] },
  { id: 'p10', judul: 'Teman Sepuluh', jurus: 'Dua angka yang berteman, jumlahnya selalu 10.', fam: (a, b, o) => o === '+' && a + b === 10, soal: plus(range(1, 9).map(a => [a, 10 - a])), ajar: [
    L_('Ini kotak sepuluh. Sudah terisi 7. Isi yang kosong! Ketuk kotak bawah.', kotak(7, 3, { pindah: 3 })), L_('7 dan 3 teman sepuluh.', eq('7 + 3 = 10', '3 + 7 = 10')), L_('Ini semua teman sepuluh.', eq('1 + 9    2 + 8', '3 + 7    4 + 6', '5 + 5')), L_('Siapa teman 6? Isi supaya jadi 10.', tanya('6 + ? = 10', 4)), L_('Siapa teman 8?', tanya('8 + ? = 10', 2))] },
  { id: 'pd', judul: 'Angka Kembar', jurus: 'Angka yang sama, tinggal didobel.', fam: (a, b, o) => o === '+' && a === b, soal: plus(range(2, 9).map(a => [a, a])), ajar: [
    L_('6 di atas, 6 di bawah. Kembar!', kotak(6, 6)), L_('Lihat, ada 5 dan 5. Itu sudah 10. Sisanya 1 dan 1.', eq('5 + 5 = 10', '6 + 6 = 12')), L_('Hafalkan yang kembar.', eq('6 + 6 = 12', '7 + 7 = 14', '8 + 8 = 16', '9 + 9 = 18')), L_('Coba.', tanya('7 + 7 =', 14))] },
  { id: 'pd1', judul: 'Kembar Tambah Satu', jurus: 'Kembarkan yang kecil, lalu tambah 1.', fam: (a, b, o) => o === '+' && Math.abs(a - b) === 1, soal: plus(range(3, 8).map(a => [a, a + 1])), ajar: [
    L_('6 tambah 7. Hampir kembar, beda satu.', kotak(6, 7)), L_('Kembar 6 dulu.', tanya('6 + 6 =', 12)), L_('Lalu tambah 1.', tanya('12 + 1 =', 13)), L_('Jadi 6 tambah 7 sama dengan 13.', eq('6 + 6 = 12', '6 + 7 = 13'))] },
  { id: 'p9', judul: 'Tambah 9: Pinjam Satu', jurus: 'Pinjam 1 supaya 9 jadi 10.', fam: (a, b, o) => o === '+' && (a === 9 || b === 9), soal: plus([[9, 3], [9, 4], [9, 5], [9, 6], [9, 7]]), ajar: [
    L_('9 kurang satu supaya jadi 10. Pinjam satu dari bawah. Ketuk kotak bawah!', kotak(9, 5, { pindah: 1 })), L_('Sekarang 10 dan 4. Gampang!', eq('10 + 4 = 14', '9 + 5 = 14')), L_('Coba 9 tambah 7. Pinjam satu, 7 jadi berapa?', tanya('7 − 1 =', 6)), L_('Jadi 10 tambah 6.', tanya('9 + 7 =', 16))] },
  { id: 'pj', judul: 'Jembatan Sepuluh', jurus: 'Penuhi dulu jadi 10, lalu tambah sisanya.', fam: (a, b, o) => o === '+' && a + b > 10, soal: plus([[8, 3], [8, 4], [8, 5], [8, 6], [7, 4], [7, 5]]), ajar: [
    L_('8 tambah 5. Kotak atas kurang 2 supaya penuh. Ketuk kotak bawah dua kali!', kotak(8, 5, { pindah: 2 })), L_('Atas penuh, jadi 10. Bawah sisa 3.', eq('8 + 2 = 10', '10 + 3 = 13')), L_('Coba 7 tambah 5. 7 butuh berapa lagi supaya jadi 10?', tanya('7 + ? = 10', 3)), L_('5 diambil 3, sisa berapa?', tanya('5 − 3 =', 2)), L_('10 tambah sisanya.', tanya('7 + 5 =', 12))] },
  { id: 'm1', judul: 'Kurang: Mundur', jurus: 'Kurang artinya mundur.', fam: (a, b, o) => o === '-' && b <= 3, soal: min_([[7, 2], [8, 3], [9, 2], [6, 2], [8, 2], [5, 1], [11, 2], [12, 3]]), ajar: [
    L_('Kurang artinya mundur. 7 kurang 2. Ketuk Lompat dua kali!', langkahG(7, [-1, -1])), L_('Dari 7 mundur ke 6, lalu ke 5.', eq('7 − 2 = 5')), L_('Coba.', tanya('9 − 2 =', 7))] },
  { id: 'm10', judul: 'Sepuluh Dikurangi', jurus: 'Ingat teman sepuluhnya.', fam: (a, b, o) => o === '-' && a === 10, soal: min_(range(3, 9).map(b => [10, b])), ajar: [
    L_('Ada 10. Ambil 3. Ketuk kotaknya tiga kali!', kotak(10, 0, { ambil: 3 })), L_('Sisanya 7, karena 3 dan 7 teman sepuluh.', eq('3 + 7 = 10', '10 − 3 = 7')), L_('Siapa teman 6?', tanya('10 − 6 =', 4))] },
  { id: 'mk', judul: 'Keluarga Angka', jurus: 'Kurang itu tambah yang dibalik.', soal: min_([[8, 5], [9, 5], [9, 4], [7, 4], [8, 4], [9, 6], [7, 3]]), ajar: [
    L_('3, 5, dan 8 satu keluarga.', { t: 'kel', a: 3, b: 5, op: '+' }), L_('Kalau tahu satu, tahu semuanya.', eq('3 + 5 = 8', '8 − 5 = 3', '8 − 3 = 5')), L_('Tutup satu. 5 tambah berapa jadi 9?', tanya('5 + ? = 9', 4)), L_('Jadi?', tanya('9 − 5 =', 4))] },
  { id: 'mt', judul: 'Naik Tangga', jurus: 'Jangan mundur. Naik dari yang kecil lewat 10.', fam: (a, b, o) => o === '-' && a > 10 && a - b < 10, soal: min_([[13, 8], [12, 9], [14, 8], [15, 9], [13, 9], [12, 7], [14, 6], [15, 7], [16, 8], [17, 9]]), ajar: [
    L_('13 kurang 8. Jangan mundur! Kita naik dari 8. Ketuk Lompat ke 10!', langkahG(8, [2, 3])), L_('Dari 8 ke 10 ada 2. Dari 10 ke 13 ada 3. Jadi 5.', eq('2 + 3 = 5', '13 − 8 = 5')), L_('Coba 15 kurang 9. Dari 9 ke 10 berapa langkah?', tanya('9 + ? = 10', 1)), L_('Dari 10 ke 15?', tanya('10 + ? = 15', 5)), L_('Jumlahkan 1 dan 5.', tanya('15 − 9 =', 6))] },
];

const bagiS = (b, qs) => qs.map(q => `${b * q}:${b}`);
const CERITA = [
  { id: 'c0', j: 'kpk', a: 4, b: 6, x: 'Lampu merah berkedip tiap 4 detik.\nLampu biru tiap 6 detik.\nBerapa detik lagi berkedip bersamaan?' }, { id: 'c1', j: 'fpb', a: 12, b: 18, x: 'Ada 12 pensil dan 18 buku.\nDibagi sama banyak, tanpa sisa.\nPaling banyak untuk berapa anak?' },
  { id: 'c2', j: 'kpk', a: 3, b: 5, x: 'Dina les tiap 3 hari.\nRani les tiap 5 hari.\nBerapa hari lagi mereka les bersamaan?' }, { id: 'c3', j: 'fpb', a: 20, b: 30, x: 'Ada 20 donat dan 30 roti.\nIsi tiap kantong harus sama.\nPaling banyak jadi berapa kantong?' },
  { id: 'c4', j: 'kpk', a: 6, b: 8, x: 'Bus A datang tiap 6 menit.\nBus B tiap 8 menit.\nBerapa menit lagi datang bersamaan?' }, { id: 'c5', j: 'fpb', a: 16, b: 24, x: 'Pita 16 cm dan 24 cm.\nDipotong sama panjang, tanpa sisa.\nPaling panjang berapa cm?' },
];
MTK.bagi.units = [
  { id: 'd10', judul: 'Bagi 10: Copot Nol', jurus: 'Copot satu nol. Bagi 1, angkanya tetap.', baru: 5, fam: bagiN(1, 10), soal: bagiS(10, range(2, 9)).concat(['6:1', '9:1']), ajar: [
    L_('Bagi 10 itu kebalikan kali 10. Copot nolnya. Ketuk nolnya!', copot(70)), L_('Coba lagi, 40 dibagi 10.', copot(40)), L_('Bagi 1? Angkanya tetap.', eq('9 : 1 = 9')), L_('Sekarang kamu.', tanya('80 : 10 =', 8))] },
  { id: 'd2', judul: 'Bagi 2: Setengah', jurus: 'Belah jadi dua sama besar.', fam: bagiN(2), soal: bagiS(2, range(2, 9)), ajar: [
    L_('Bagi 2 artinya dibelah dua. Ketuk 14!', belah(14)), L_('Dua baris yang sama, tiap baris 7.', dots(2, 7, 1, '14 : 2 = 7')), L_('Coba. Setengah dari 18?', tanya('18 : 2 =', 9))] },
  { id: 'd5', judul: 'Bagi 5: Dobel, Copot Nol', jurus: 'Dobel dulu, lalu copot nolnya.', fam: bagiN(5), soal: bagiS(5, range(3, 9)), ajar: [
    L_('35 dibagi 5. Dobel dulu 35. Ketuk Dobel!', dobel(35, 1)), L_('Sekarang copot nolnya!', copot(70, 0)), L_('Jadi 35 dibagi 5 sama dengan 7.', eq('35 → 70 → 7', '35 : 5 = 7')), L_('Coba 45 dibagi 5. Dobel dulu.', tanya('45 + 45 =', 90)), L_('Copot nolnya.', tanya('45 : 5 =', 9))] },
  { id: 'd9', judul: 'Bagi 9: Puluhan Tambah Satu', jurus: 'Lihat angka depannya, tambah 1.', fam: bagiN(9), soal: bagiS(9, range(3, 9)), ajar: [
    L_('63 dibagi 9. Lihat angka depannya, yaitu 6.', eq('63 : 9')), L_('Tambah 1. Jadi 7!', eq('6 + 1 = 7', '63 : 9 = 7')), L_('Cek dengan perkalian. Betul!', eq('9 × 7 = 63')), L_('Coba 54. Angka depannya 5, tambah 1.', tanya('54 : 9 =', 6))] },
  { id: 'dk', judul: 'Keluarga 3 dan 4', jurus: 'Tanya: dikali berapa supaya jadi angka itu?', fam: bagiN(3, 4), soal: bagiS(3, [3, 4, 6, 7, 8]).concat(bagiS(4, [3, 4, 6, 7, 8])), ajar: [
    L_('3, 7, dan 21 satu keluarga.', kel(3, 7)), L_('Tahu satu perkalian, dapat dua pembagian.', eq('3 × 7 = 21', '21 : 3 = 7', '21 : 7 = 3')), L_('Tutup satu. 4 kali berapa jadi 24?', tanya('4 × ? = 24', 6)), L_('Jadi?', tanya('24 : 4 =', 6))] },
  { id: 'dk2', judul: 'Keluarga 6, 7, 8', jurus: 'Tanya: dikali berapa supaya jadi angka itu?', fam: bagiN(6, 7, 8), soal: bagiS(6, [3, 4, 6, 7, 8]).concat(bagiS(7, [4, 6, 7, 8]), bagiS(8, [3, 4, 6, 7, 8])), ajar: [
    L_('Ini keluarga paling bandel: 7, 8, dan 56.', kel(7, 8)), L_('Ingat 5, 6, 7, 8. 56 sama dengan 7 kali 8.', { t: 'urut' }), L_('Tutup satu. 7 kali berapa jadi 56?', kel(7, 8, 'b')), L_('Jadi?', tanya('56 : 7 =', 8)), L_('Dibalik.', tanya('56 : 8 =', 7))] },
  { id: 'ds', judul: 'Pembagian Bersisa', jurus: 'Cari yang paling dekat, jangan lewat. Sisanya dihitung.', khusus: 1, soal: ['m17:5', 'm23:5', 'm20:3', 'm29:4', 'm38:6', 'm50:7', 'm59:8', 'm31:4'], ajar: [
    L_('17 kelereng untuk 5 anak. Tiap anak dapat 3. Terpakai 15.', dots(5, 3, 99, '5 × 3 = 15')), L_('Sisanya 17 kurang 15, yaitu 2.', eq('17 : 5 = 3 sisa 2')), L_('Sisa harus lebih kecil dari pembaginya.', eq('sisa 2, pembagi 5')), L_('Coba 23 dibagi 5. 5 kali berapa yang paling dekat 23, tapi tidak lewat?', tanya('5 × ? = 20', 4)), L_('Sisanya?', tanya('23 − 20 =', 3))] },
  { id: 'kp', judul: 'Kali Bersusun Pendek', jurus: 'Kali satuan dulu. Puluhannya disimpan.', khusus: 1, soal: ['p23x3', 'p14x5', 'p26x4', 'p47x6', 'p38x7', 'p59x8', 'p64x9', 'p75x4'], ajar: [
    L_('47 kali 6. Mulai dari satuan, 6 kali 7 sama dengan 42.', kerja('p47x6', 0)), L_('Tulis 2. Simpan 4 di atas.', kerja('p47x6', 1)), L_('6 kali 4 sama dengan 24. Tambah simpanan 4, jadi 28.', kerja('p47x6', 2)), L_('Hasilnya 282.', kerja('p47x6', 3))] },
  { id: 'kq', judul: 'Kali Bersusun Panjang', jurus: 'Kali satuan, kali puluhan, lalu jumlahkan.', khusus: 1, soal: ['q12x13', 'q21x14', 'q23x12', 'q34x26', 'q45x23', 'q36x24'], ajar: [
    L_('34 kali 26. Pecah 26 jadi 6 dan 20.', kerja('q34x26', 0)), L_('Baris pertama, 34 kali 6 sama dengan 204.', kerja('q34x26', 1)), L_('Baris kedua, 34 kali 20 sama dengan 680.', kerja('q34x26', 2)), L_('Jumlahkan dua baris itu. Selesai!', kerja('q34x26', 3))] },
  { id: 'pg', judul: 'Porogapit', jurus: 'Bagi, kali, kurang, turunkan.', khusus: 1, soal: [[84, 4], [96, 3], [72, 6], [91, 7], [85, 5], [78, 6]].map(([a, b]) => `s${a}:${b}`), ajar: [
    L_('72 dibagi 4. Mulai dari angka depan, 7.', kerja('s72:4', 0)), L_('7 dibagi 4 dapat 1. 1 kali 4 sama dengan 4. Sisa 3. Turunkan 2, jadi 32.', kerja('s72:4', 1)), L_('32 dibagi 4 dapat 8. Pas, tidak ada sisa.', kerja('s72:4', 2)), L_('Ingat urutannya.', eq('bagi → kali', 'kurang → turunkan'))] },
  { id: 'pg3', judul: 'Porogapit Panjang', jurus: 'Kalau angkanya terlalu kecil, tulis 0, lalu turunkan lagi.', khusus: 1, soal: [[136, 4], [252, 6], [345, 5], [612, 3], [824, 8], [2418, 6]].map(([a, b]) => `s${a}:${b}`), ajar: [
    L_('136 dibagi 4. Angka 1 terlalu kecil. Ambil 13.', kerja('s136:4', 0)), L_('13 dibagi 4 dapat 3, sisa 1. Turunkan 6, jadi 16.', kerja('s136:4', 1)), L_('16 dibagi 4 dapat 4. Selesai!', kerja('s136:4', 2)), L_('Hati-hati. 612 dibagi 3. Setelah 6, turunkan 1. Terlalu kecil, jadi tulis 0.', kerja('s612:3', 2))] },
  { id: 'fk', judul: 'Faktor', jurus: 'Cari pasangan perkaliannya.', khusus: 1, soal: ['fk12', 'fk18', 'fk24', 'fk20', 'fk30', 'fk36'], ajar: [
    L_('Faktor itu angka yang bisa membagi habis. Cari berpasangan.', eq('1 × 12', '2 × 6', '3 × 4')), L_('Jadi faktor 12 ada enam.', eq('1, 2, 3, 4, 6, 12')), L_('Coba lengkapi pasangannya.', tanya('2 × ? = 18', 9))] },
  { id: 'kl', judul: 'Kelipatan', jurus: 'Lompat terus dengan angka yang sama.', soal: ['l6,7', 'l5,8', 'l4,6', 'l8,5', 'l7,4', 'l9,3', 'l3,9'], ajar: [
    L_('Kelipatan 6 itu lompat 6 terus.', eq('6, 12, 18, 24, 30')), L_('Kelipatan ke-4? Tidak usah lompat satu-satu. Kalikan saja.', eq('4 × 6 = 24')), L_('Coba. Kelipatan ke-8 dari 5.', tanya('8 × 5 =', 40))] },
  { id: 'pr', judul: 'Bilangan Prima', jurus: 'Prima cuma bisa dibagi 1 dan dirinya sendiri.', khusus: 1, soal: ['pr7', 'pr9', 'pr11', 'pr15', 'pr13', 'pr21', 'pr17', 'pr27', 'pr2', 'pr1'], ajar: [
    L_('Prima cuma punya dua faktor, yaitu 1 dan dirinya sendiri.', eq('7 = 1 × 7')), L_('9 bukan prima, karena ada 3 kali 3.', eq('9 = 3 × 3')), L_('Ini bilangan prima yang kecil. Angka 1 bukan prima.', eq('2, 3, 5, 7', '11, 13, 17, 19'))] },
  { id: 'ph', judul: 'Pohon Faktor', jurus: 'Bagi terus dengan prima terkecil.', khusus: 1, soal: ['ph12', 'ph18', 'ph20', 'ph30', 'ph36', 'ph28'], ajar: [
    L_('Bagi 12 dengan prima terkecil, yaitu 2.', kerja('ph12', 1)), L_('6 masih bisa dibagi 2. Dapat 3. 3 sudah prima, jadi berhenti.', kerja('ph12', 2)), L_('Jadi 12 tersusun dari ini.', eq('12 = 2 × 2 × 3'))] },
  { id: 'fp', judul: 'FPB', jurus: 'FPB: faktor terbesar yang sama.', khusus: 1, soal: [[8, 12], [6, 9], [10, 15], [12, 18], [14, 21], [16, 24], [20, 30]].map(([a, b]) => `fpb${a},${b}`), ajar: [
    L_('Tulis faktor dari 8, lalu faktor dari 12.', eq('8: 1, 2, 4, 8', '12: 1, 2, 3, 4, 6, 12')), L_('Yang sama 1, 2, dan 4. Ambil yang terbesar.', eq('FPB = 4')), L_('Cek. FPB tidak pernah lebih besar dari angka terkecil.', eq('4 lebih kecil dari 8'))] },
  { id: 'kk', judul: 'KPK', jurus: 'KPK: kelipatan pertama yang sama.', khusus: 1, soal: [[4, 6], [2, 3], [3, 5], [6, 8], [4, 10], [6, 9], [8, 12]].map(([a, b]) => `kpk${a},${b}`), ajar: [
    L_('Lompat dengan 4, lalu lompat dengan 6.', eq('4: 4, 8, 12, 16', '6: 6, 12, 18')), L_('Yang pertama sama adalah 12. Itu KPK-nya.', eq('KPK = 12')), L_('4 kali 6 itu 24. Sama juga, tapi bukan yang terkecil.', eq('12 lebih kecil dari 24'))] },
  { id: 'ck', judul: 'Cerita: KPK atau FPB?', jurus: 'Bersamaan lagi: KPK. Dibagi sama banyak: FPB.', khusus: 1, soal: CERITA.map(c => c.id), ajar: [
    L_('Kalau ditanya kapan bersamaan lagi, pakai KPK.', eq('bersamaan lagi → KPK')), L_('Kalau dibagi sama banyak, pakai FPB.', eq('sama banyak → FPB'))] },
];
MTK.bagi.nama = 'Pembagian, KPK, FPB';
/* kelompok judul di layar jalan */
MTK.tambah.grup = { p01: 'Tambah', m1: 'Kurang' }; MTK.kali.grup = { x10: 'Jurus gampang', x9: 'Jurus jari', x3: 'Lima belas yang terakhir' }; MTK.bagi.grup = { d10: 'Jurus bagi', dk: 'Keluarga', ds: 'Bersisa dan bersusun', fk: 'Faktor dan kelipatan' };

/* (contoh & rangkuman ditambahkan di bawah, setelah uraian) */
/* ---- membaca kunci soal ---- */
const biasa = k => { const m = /^r?(\d+)([+\-x:])(\d+)$/.exec(k); return m && { a: +m[1], op: m[2], b: +m[3], r: hasil(k.replace(/^r/, '')) }; };
const angka2 = k => k.match(/\d+/g).map(Number);
const prima = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const faktorTerkecil = n => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return i; return n; };
const SIMBOL = { x: '×', '-': '−', '+': '+', ':': ':' };
function tampil(k) {
  const p = biasa(k); if (p) return `${p.a} ${SIMBOL[p.op]} ${p.b}`; const [a, b] = /^c/.test(k) ? [0, 0] : angka2(k);
  if (/^(kpk|fpb)/.test(k)) return `${k.slice(0, 3).toUpperCase()} ${a} dan ${b}`; if (/^[ms]/.test(k)) return `${a} : ${b}`; if (/^[pq]\d/.test(k)) return `${a} × ${b}`;
  if (k[0] === 'l') return `Kelipatan ke-${b} dari ${a}`; if (k.startsWith('fk')) return `Faktor ${a}`; if (k.startsWith('ph')) return `Pohon ${a}`; if (k.startsWith('pr')) return `${a}`; return k;
}
function jawab(k) {
  const p = biasa(k); if (p) return p.r; if (/^c/.test(k)) { const c = CERITA.find(c => c.id === k); return (c.j === 'kpk' ? kpk : fpb)(c.a, c.b); } const [a, b] = angka2(k);
  if (k.startsWith('kpk')) return kpk(a, b); if (k.startsWith('fpb')) return fpb(a, b); if (/^[ms]/.test(k)) return Math.floor(a / b); if (/^[pql]\d/.test(k)) return a * b; if (k.startsWith('pr')) return prima(a) ? 1 : 0; return a;
}
/* bentuk tugas untuk satu soal */
const bentukSoal = k => /^[mpq]\d|^fk|^ph/.test(k) ? 'langkah' : k.startsWith('pr') ? 'prima' : /^c\d/.test(k) ? 'cerita' : 'hitung';

/* uraian: soal dipecah jadi langkah kecil sesuai jurusnya. l = [{q, a}] */
function uraian(k) {
  const q = (q, a) => ({ q, a }), p = biasa(k);
  if (p) {
    const { a, op, b, r } = p, s = Math.min(a, b), g = Math.max(a, b), lain = n => a === n ? b : a;
    if (op === 'x') {
      const ada = n => a === n || b === n;
      if (k[0] === 'r' && a === 8 && ![2, 5, 10].includes(b)) return { l: [q(`Dobel ${b}`, 2 * b), q(`Dobel ${2 * b}`, 4 * b), q(`Dobel ${4 * b}`, r)] };
      if (ada(10)) return { l: [q(`Tempel nol di belakang ${lain(10)}`, r)] };
      if (ada(1)) return { l: [q('Angkanya tetap', r)] };
      if (ada(2)) return { l: [q(`Dobel ${lain(2)}`, r)] };
      if (ada(5)) { const o = lain(5); return { l: [q(`${o} × 10`, o * 10), q(`Setengah dari ${o * 10}`, r)] }; }
      if (ada(9)) { const o = lain(9); return { jari: o, l: [q('Jari di kiri', o - 1), q('Jari di kanan', 10 - o), q('Gabungkan', r)] }; }
      if (ada(3)) { const o = lain(3); return { l: [q(`Dobel ${o}`, 2 * o), q(`${2 * o} + ${o}`, r)] }; }
      if (ada(4)) { const o = lain(4); return { l: [q(`Dobel ${o}`, 2 * o), q(`Dobel ${2 * o}`, r)] }; }
      if (s === 7 && g === 8) return { l: [q('5, 6, 7, 8. Yang depan', 56)] };
      if (ada(6)) { const o = lain(6); return { l: [q(`5 × ${o}`, 5 * o), q(`${5 * o} + ${o}`, r)] }; }
      if (s === 8) return { l: [q('Dobel 8', 16), q('Dobel 16', 32), q('Dobel 32', 64)] };
      return { l: [q('5 × 7', 35), q('2 × 7', 14), q('35 + 14', 49)] };
    }
    if (op === '+') {
      if (s === 0) return { l: [q('Tambah 0, tetap', r)] };
      if (r === 10) return { l: [q(`${a} dan ${b} teman sepuluh`, 10)] };
      if (s <= 2) return { l: [q(`Dari ${g} lompat ${s}`, r)] };
      if (a === b) return { l: [q(`Dobel ${a}`, r)] };
      if (g - s === 1) return { l: [q(`Dobel ${s}`, 2 * s), q(`${2 * s} + 1`, r)] };
      if (g === 9) return { l: [q(`Pinjam satu: ${s} − 1`, s - 1), q(`10 + ${s - 1}`, r)] };
      if (r > 10) return { l: [q(`${g} butuh berapa supaya 10?`, 10 - g), q(`${s} − ${10 - g}`, s - 10 + g), q(`10 + ${s - 10 + g}`, r)] };
      return { l: [q(`Dari ${g} lompat ${s}`, r)] };
    }
    if (op === '-') {
      if (a === 10) return { l: [q(`Teman sepuluh dari ${b}`, r)] };
      if (b <= 3) return { l: [q(`Dari ${a} mundur ${b}`, r)] };
      if (a > 10 && r < 10 && b < 10) return { l: [q(`Dari ${b} ke 10`, 10 - b), q(`Dari 10 ke ${a}`, a - 10), q(`${10 - b} + ${a - 10}`, r)] };
      return { l: [q(`${b} tambah berapa jadi ${a}?`, r)] };
    }
    if (b === 1) return { l: [q('Bagi 1, tetap', r)] };
    if (b === 10) return { l: [q(`Copot nol dari ${a}`, r)] };
    if (b === 2) return { l: [q(`Setengah dari ${a}`, r)] };
    if (b === 5) return { l: [q(`Dobel ${a}`, 2 * a), q(`Copot nol dari ${2 * a}`, r)] };
    if (b === 9) return { l: [q(`Angka depan ${a}`, Math.floor(a / 10)), q(`${Math.floor(a / 10)} + 1`, r)] };
    return { l: [q(`${b} × berapa = ${a}?`, r)] };
  }
  const [a, b] = angka2(k);
  if (k[0] === 'l') return { l: [q(`${b} × ${a}`, a * b)] };
  if (k[0] === 'm') { const h = Math.floor(a / b); return { l: [q(`${b} × berapa, dekat ${a}, tidak lewat?`, h), q(`Sisa: ${a} − ${h * b}`, a - h * b)], akhir: `${a} : ${b} = ${h} sisa ${a - h * b}` }; }
  if (k[0] === 'p' && /^p\d/.test(k)) { const u = a % 10, t = Math.floor(a / 10), s = Math.floor(u * b / 10); return { kerja: 1, l: [q(`${b} × ${u}`, u * b), q(s ? `${b} × ${t}, tambah simpanan ${s}` : `${b} × ${t}`, t * b + s), q(`Hasil ${a} × ${b}`, a * b)] }; }
  if (k[0] === 'q') { const u = b % 10, t = b - u; return { kerja: 1, l: [q(`${a} × ${u}`, a * u), q(`${a} × ${t}`, a * t), q(`${a * u} + ${a * t}`, a * b)] }; }
  if (k.startsWith('fk')) { const l = []; for (let i = 2; i * i <= a; i++) if (a % i === 0) l.push(q(`${i} × berapa = ${a}?`, a / i)); return { l, akhir: `Faktor ${a}: ${range(1, a).filter(i => a % i === 0).join(', ')}` }; }
  if (k.startsWith('ph')) { const l = [], f = []; let n = a; while (!prima(n)) { const p = faktorTerkecil(n); f.push(p); l.push(q(`${n} : ${p}`, n / p)); n /= p; } return { kerja: 1, l, akhir: `${a} = ${[...f, n].join(' × ')}` }; }
  return null;
}

/* pelajaran = lihat Pipo dulu -> sentuh bersama -> giliranmu -> rangkuman */
const NO_CONTOH = { x3: 4, x4: 3, x5: 5, x6: 0, x7: 0, x9: 5, x8: 2, d2: 3 };
Object.values(MTK).forEach(p => p.units.forEach(u => {
  const b = u.soal.filter(biasa);
  if (!u.khusus && b.length && u.id !== 'xb') u.ajar.unshift(L_(`Lihat Pipo dulu. ${u.jurus}`, { t: 'contoh', k: b[Math.min(NO_CONTOH[u.id] ?? 2, b.length - 1)] }));
  u.ajar.push(L_(`Ini jurusnya. ${u.jurus}`, { t: 'rekap', j: u.jurus, l: b.slice(-3) }));
}));
const fase = v => v.t === 'tanya' || v.t === 'pil' ? 'Giliranmu' : v.t === 'rekap' ? 'Ingat jurusnya' : ['nol', 'copot', 'dobel', 'belah', 'garis', 'putar', 'urut', 'tanda'].includes(v.t) || v.ketuk || v.pindah || v.ambil ? 'Ayo bersama' : 'Lihat dulu';

/* baris untuk KPK (kelipatan) dan FPB (faktor) */
const barisChip = (j, a, b) => j === 'kpk' ? [a, b].map(x => range(1, kpk(a, b) / x + 1).map(i => i * x)) : [a, b].map(x => range(1, x).filter(i => x % i === 0));

/* unit kali yang jurusnya sudah dipelajari -> petak yang beres; sisa = pasangan yang belum */
function petaKali(ids) {
  const n = MTK.kali.units.filter(u => ids.includes(u.id) && u.n).map(u => u.n), balik = ids.includes('xb'), beres = (a, b) => n.includes(a) || n.includes(b) || (balik && a > b);
  let sisa = 0; for (const a of range(1, 10)) for (const b of range(1, 10)) if (!beres(a, b)) sisa++; return { beres, sisa };
}

/* ---- Kantin: soal cerita dari soal yang sudah dikenal. Jawaban uang dalam ribuan. ---- */
const JAJAN = ['donat', 'es teh', 'roti', 'nasi kuning', 'pisang goreng'], ORANG = ['Raka', 'Sari', 'Dimas', 'Putri', 'Bayu', 'Nisa'];
const rp = n => `Rp${n}.000`;
function kantin(jalur, kunci, tk, acak1 = a => a[Math.random() * a.length | 0]) {
  const n = acak1(ORANG), j = acak1(JAJAN), j2 = acak1(JAJAN.filter(x => x !== j)), p = biasa(kunci), U = (x, a, h, uang = 1) => ({ gambar: j, x, a, h, uang });
  if (jalur === 'kali') {
    const [h, b] = p.a >= 2 && p.b >= 2 ? acak1([[p.a, p.b], [p.b, p.a]]) : [3, 2], t = h * b, bayar = t < 10 ? 10 : t < 20 ? 20 : t < 50 ? 50 : t < 100 ? 100 : 150;
    if (tk === 1) return U(`Harga satu ${j} ${rp(h)}.\n${n} membeli ${b} ${j}.\nBerapa bayarnya?`, t, `${b} × ${h} = ${t}`);
    if (tk === 2) { const e = acak1([1, 2, 3]); return U(`${n} membeli ${b} ${j}, satunya ${rp(h)}.\nLalu 1 ${j2} harga ${rp(e)}.\nBerapa semuanya?`, t + e, `${b} × ${h} = ${t}, lalu ${t} + ${e} = ${t + e}`); }
    return U(`Satu ${j} ${rp(h)}. ${n} membeli ${b}.\nUangnya ${rp(bayar)}.\nBerapa kembaliannya?`, bayar - t, `${b} × ${h} = ${t}, lalu ${bayar} − ${t} = ${bayar - t}`);
  }
  if (jalur === 'tambah') {
    const a = Math.max(1, p.op === '+' ? p.a : p.r), b = Math.max(1, p.b), t = a + b;
    if (tk === 1) return U(`${n} membeli ${j} ${rp(a)}.\nLalu ${j2} ${rp(b)}.\nBerapa semuanya?`, t, `${a} + ${b} = ${t}`);
    if (tk === 2) return U(`Uang ${n} ${rp(t)}.\nDipakai membeli ${j} ${rp(b)}.\nBerapa sisanya?`, a, `${t} − ${b} = ${a}`);
    return U(`Harga ${j} ${rp(t)}.\nUang ${n} baru ${rp(a)}.\nKurang berapa lagi?`, b, `${a} + ${b} = ${t}`);
  }
  const b = p.b < 2 ? 2 : p.b, r = p.b < 2 ? 4 : p.r, t = b * r;
  if (tk === 1) return U(`${n} membayar ${rp(t)}.\nDapat ${b} ${j}, harganya sama.\nBerapa harga satu ${j}?`, r, `${t} : ${b} = ${r}`);
  if (tk === 2) return U(`Harga ${j} ${rp(t)}.\n${b} anak patungan sama rata.\nBerapa bayar tiap anak?`, r, `${t} : ${b} = ${r}`);
  return U(`Uang ${n} ${rp(t)}.\nHarga satu ${j} ${rp(b)}.\nDapat berapa ${j}?`, r, `${t} : ${b} = ${r}`, 0);
}

/* ---- pelajaran ngaji ---- */
const ar = (...b) => ({ t: 'ar', b }), pil = (q, ops) => ({ t: 'pil', q, ops });   // ops[0] = benar
const AJAR_N = {
  n14: [L_('Garis di atas dibaca a. Garis di bawah dibaca i. Ketuk tandanya.', { t: 'tanda', id: 'ba' }), L_('Garis di bawah itu namanya kasrah. Seperti orang tersenyum, i.', ar(['بِ', 'bi'], ['مِ', 'mi'], ['لِ', 'li'])), L_('Yang mana dibaca ni?', pil('ni', ['نِ', 'نَ'])), L_('Coba baca pelan-pelan.', ar(['سَمِعَ', 'sa-mi-‘a']))],
  n15: [L_('Yang seperti wau kecil di atas dibaca u. Ketuk tandanya.', { t: 'tanda', id: 'na', id2: 'nun' }), L_('Namanya dhammah. Bibirnya maju, u.', ar(['بُ', 'bu'], ['مُ', 'mu'], ['لُ', 'lu'])), L_('Yang mana dibaca ku?', pil('ku', ['كُ', 'كِ', 'كَ'])), L_('Coba baca pelan-pelan.', ar(['كُتِبَ', 'ku-ti-ba']))],
  n16: [L_('Kalau hanya tanda, bacanya pendek. Satu ketukan.', ar(['بَ', 'ba'], ['بِ', 'bi'], ['بُ', 'bu'])), L_('Kalau ada temannya, bacanya panjang. Dua ketukan.', ar(['بَا', 'baa'], ['بِي', 'bii'], ['بُو', 'buu'])), L_('Garis atas berteman alif. Garis bawah berteman ya. Wau kecil berteman wau.', ar(['قَالَ', 'qaa-la'], ['قِيلَ', 'qii-la'])), L_('Yang mana dibaca panjang?', pil('maa', ['مَا', 'مَ']))],
  n17: [L_('Bulat kecil di atas namanya sukun. Hurufnya berhenti, tidak ada a, i, u.', ar(['قُلْ', 'qul'], ['مِنْ', 'min'])), L_('Gabungkan dengan huruf sebelumnya.', ar(['أَنْ', 'an'], ['أَنْتَ', 'an-ta'])), L_('Yang mana dibaca hum?', pil('hum', ['هُمْ', 'هُمَ']))],
  n18: [L_('Tanda seperti gigi kecil namanya tasydid. Hurufnya ditekan.', ar(['رَبِّ', 'rab-bi'])), L_('Sebenarnya hurufnya dua. Yang pertama berhenti, yang kedua berbunyi.', ar(['ثُمَّ', 'tsum-ma'], ['إِنَّ', 'in-na'])), L_('Yang mana dibaca rab-ba?', pil('rab-ba', ['رَبَّ', 'رَبَ']))],
  n19: [L_('Kalau tandanya dobel, ada bunyi n di ujungnya. Namanya tanwin.', ar(['بً', 'ban'], ['بٍ', 'bin'], ['بٌ', 'bun'])), L_('Contohnya begini.', ar(['أَحَدٌ', 'a-ha-dun'], ['مَسَدٍ', 'ma-sa-din'])), L_('Yang mana dibaca bun?', pil('bun', ['بٌ', 'بُ']))],
};
AJAR_N.n15[0].vis.id = 'nun';

/* ---- bacaan latin ---- */
const latin = (id, har) => H[id].bunyi.replace(/a$/, { f: 'a', k: 'i', d: 'u' }[har || 'f']);
const LATIN = {
  'قَالَ': ['qaa-la', 'qa-la', 'qaa-laa'], 'كَانَ': ['kaa-na', 'ka-na', 'kaa-naa'], 'فِيهِ': ['fii-hi', 'fi-hi', 'fii-hii'], 'قِيلَ': ['qii-la', 'qi-la', 'qii-laa'], 'يَقُولُ': ['ya-quu-lu', 'ya-qu-lu', 'yaa-qu-lu'], 'نُوحٌ': ['nuu-hun', 'nu-hun', 'nuu-hu'],
  'قُلْ': ['qul', 'qu-lu', 'qa-la'], 'مِنْ': ['min', 'mi-na', 'man'], 'هُمْ': ['hum', 'hu-ma', 'him'], 'يَلْعَبُ': ['yal-‘a-bu', 'ya-la-‘a-bu', 'yal-‘u-ba'], 'أَنْتَ': ['an-ta', 'a-na-ta', 'an-ti'], 'نَعْبُدُ': ['na‘-bu-du', 'na-‘a-bu-du', 'na‘-ba-du'],
  'رَبِّ': ['rab-bi', 'ra-bi', 'rab-ba'], 'ثُمَّ': ['tsum-ma', 'tsu-ma', 'tsum-mi'], 'إِنَّ': ['in-na', 'i-na', 'an-na'], 'كُلُّ': ['kul-lu', 'ku-lu', 'kul-la'], 'حَقُّ': ['haq-qu', 'ha-qu', 'haq-qi'], 'عَلَّمَ': ['‘al-la-ma', '‘a-la-ma', '‘al-li-ma'],
  'أَحَدٌ': ['a-ha-dun', 'a-ha-du', 'a-ha-din'], 'كِتَابٌ': ['ki-taa-bun', 'ki-taa-bu', 'ki-ta-bun'], 'خَيْرٌ': ['khai-run', 'khai-ru', 'khai-rin'], 'سَلَامٌ': ['sa-laa-mun', 'sa-laa-mu', 'sa-la-mun'], 'أَبَدًا': ['a-ba-dan', 'a-ba-da', 'a-ba-dun'], 'مَسَدٍ': ['ma-sa-din', 'ma-sa-di', 'ma-sa-dun'],
};
function bacaLatin(w) {                         // [benar, salah, salah]
  if (LATIN[w]) return LATIN[w]; const p = pecah(w), t = p.map(x => latin(x.id, x.har)), benar = t.join('-'), out = new Set();
  for (let i = 0; i < p.length * 4 && out.size < 2; i++) { const j = i % p.length, x = p[j], g = (p.some(y => y.har !== 'f') && i < p.length) ? latin(x.id, x.har === 'f' ? 'k' : 'f') : latin(MIRIP[x.id][Math.floor(i / p.length) % MIRIP[x.id].length], x.har), u = t.slice(); u[j] = g; const s = u.join('-'); if (s !== benar) out.add(s); }
  return [benar, ...out];
}

/* ---- teks yang diucapkan: nama berkas = sandi teks ---- */
const sandi = t => { let h = 5381; for (const c of t) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
const ucapan = t => t.replace(/Rp(\d+)\.000/g, '$1 ribu rupiah').replace(/×/g, ' kali ').replace(/−/g, ' kurang ').replace(/(\d) : (\d)/g, '$1 dibagi $2').replace(/\+/g, ' tambah ').replace(/=/g, ' sama dengan ').replace(/\?/g, '?').replace(/KPK/g, 'ka pe ka').replace(/FPB/g, 'ef pe be').replace(/cm/g, 'senti').replace(/\s+/g, ' ').trim();
const semuaTeks = () => [...Object.values(MTK).flatMap(p => p.units.flatMap(u => [...u.ajar.map(s => s.say), u.jurus])), ...Object.values(AJAR_N).flat().map(s => s.say), ...CERITA.map(c => c.x), ...Object.values(MTK).flatMap(p => p.units.flatMap(u => u.soal.flatMap(k => (uraian(k)?.l || []).map(x => x.q))))].filter((x, i, a) => a.indexOf(x) === i);

if (typeof module !== 'undefined') module.exports = { MTK, CERITA, biasa, angka2, prima, tampil, jawab, bentukSoal, uraian, fase, barisChip, petaKali, kantin, AJAR_N, latin, LATIN, bacaLatin, sandi, ucapan, semuaTeks, faktorTerkecil };
