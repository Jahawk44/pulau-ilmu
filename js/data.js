/* Isi pelajaran. Tidak ada tampilan di sini. */
'use strict';
const FATHA = '\u064E', KASRA = '\u0650', DAMMA = '\u064F', SUKUN = '\u0652', SYADDAH = '\u0651',
  TAN_F = '\u064B', TAN_K = '\u064D', TAN_D = '\u064C', ZWJ = '\u200D';
const HAR = { f: FATHA, k: KASRA, d: DAMMA };

/* id, huruf, nama, bunyi, titik [jumlah, letak], sambung ke kiri?, cantolan, awal coretan [x,y] 0..1 di badan huruf */
const HURUF = [
  ['hamzah', 'ء', 'Hamzah', 'a', [0, ''], 0, 'Kecil, seperti kepala ain.', [.8, .1]],
  ['ain', 'ع', 'Ain', '‘a', [0, ''], 1, 'Mulutnya terbuka lebar.', [.7, .06]],
  ['ghain', 'غ', 'Ghain', 'gha', [1, 'atas'], 1, 'Di tengah kata, kepalanya tertutup.', [.7, .06]],
  ['kha', 'خ', 'Kha', 'kha', [1, 'atas'], 1, 'Ada satu titik di atas.', [.08, .12]],
  ['ha', 'ح', 'Ha', 'ha', [0, ''], 1, 'Bersih, tidak ada titik.', [.08, .12]],
  ['hah', 'ه', 'Ha besar', 'ha', [0, ''], 1, 'Bulat, seperti simpul pita.', [.45, .05]],
  ['jim', 'ج', 'Jim', 'ja', [1, 'bawah'], 1, 'Satu titik di dalam perut.', [.08, .12]],
  ['zai', 'ز', 'Zai', 'za', [1, 'atas'], 0, 'Seperti ro, tapi ada titik di atas.', [.92, .05]],
  ['ra', 'ر', 'Ro', 'ra', [0, ''], 0, 'Melengkung turun, tanpa titik.', [.92, .05]],
  ['lam', 'ل', 'Lam', 'la', [0, ''], 1, 'Tinggi, lalu melengkung.', [.92, .03]],
  ['fa', 'ف', 'Fa', 'fa', [1, 'atas'], 1, 'Kepalanya berlubang, titiknya satu.', [.95, .35]],
  ['ba', 'ب', 'Ba', 'ba', [1, 'bawah'], 1, 'Titiknya satu, di bawah.', [.97, .1]],
  ['nun', 'ن', 'Nun', 'na', [1, 'atas'], 1, 'Titiknya naik ke atas.', [.95, .1]],
  ['mim', 'م', 'Mim', 'ma', [0, ''], 1, 'Seperti cacing kecil.', [.75, .12]],
  ['wau', 'و', 'Wau', 'wa', [0, ''], 0, 'Kepala bulat, ekornya turun.', [.85, .25]],
  ['ya', 'ي', 'Ya', 'ya', [2, 'bawah'], 1, 'Dua titik di bawah.', [.95, .1]],
  ['ta', 'ت', 'Ta', 'ta', [2, 'atas'], 1, 'Dua titik di atas.', [.97, .1]],
  ['tsa', 'ث', 'Tsa', 'tsa', [3, 'atas'], 1, 'Tiga titik di atas.', [.97, .1]],
  ['dal', 'د', 'Dal', 'da', [0, ''], 0, 'Seperti siku, tanpa titik.', [.55, .04]],
  ['dzal', 'ذ', 'Dzal', 'dza', [1, 'atas'], 0, 'Seperti dal, tapi ada titik.', [.55, .04]],
  ['sin', 'س', 'Sin', 'sa', [0, ''], 1, 'Punya gigi, tanpa titik.', [.97, .12]],
  ['syin', 'ش', 'Syin', 'sya', [3, 'atas'], 1, 'Punya gigi dan tiga titik.', [.97, .12]],
  ['shad', 'ص', 'Shad', 'sha', [0, ''], 1, 'Perutnya lonjong, tanpa titik.', [.6, .3]],
  ['dhad', 'ض', 'Dhad', 'dha', [1, 'atas'], 1, 'Perutnya lonjong, ada satu titik.', [.6, .3]],
  ['tha', 'ط', 'Tho', 'tha', [0, ''], 1, 'Ada tiang tinggi, tanpa titik.', [.4, .6]],
  ['zha', 'ظ', 'Zho', 'zha', [1, 'atas'], 1, 'Ada tiang tinggi dan satu titik.', [.4, .6]],
  ['qaf', 'ق', 'Qof', 'qa', [2, 'atas'], 1, 'Kepala bulat, dua titik.', [.95, .25]],
  ['kaf', 'ك', 'Kaf', 'ka', [0, ''], 1, 'Ada tanda kecil di dalamnya.', [.95, .04]],
].map(([id, h, nama, bunyi, titik, sambung, hook, mulai]) => ({ id, h, nama, bunyi, titik, sambung, hook, mulai }));
const H = Object.fromEntries(HURUF.map(x => [x.id, x]));
const byChar = Object.fromEntries(HURUF.map(x => [x.h, x]));
'أإؤئ'.split('').forEach(c => byChar[c] = H.hamzah);

/* Huruf yang sering tertukar: bentuk mirip lebih dulu, lalu bunyi mirip */
const MIRIP = {
  hamzah: ['ain', 'hah'], ain: ['ghain', 'hamzah'], ghain: ['ain', 'kha'], kha: ['ha', 'jim', 'ghain'],
  ha: ['kha', 'jim', 'hah'], hah: ['ha', 'mim'], jim: ['ha', 'kha'], zai: ['ra', 'dzal'], ra: ['zai', 'wau', 'dal'],
  lam: ['kaf', 'nun'], fa: ['qaf', 'ghain'], ba: ['nun', 'ta', 'ya'], nun: ['ba', 'ta', 'ya'], mim: ['hah', 'wau'],
  wau: ['ra', 'fa'], ya: ['ba', 'nun'], ta: ['ba', 'tsa', 'nun'], tsa: ['ta', 'sin', 'syin'], dal: ['dzal', 'ra'],
  dzal: ['dal', 'zai'], sin: ['syin', 'shad'], syin: ['sin', 'tsa'], shad: ['dhad', 'sin'], dhad: ['shad', 'zha'],
  tha: ['zha', 'ta'], zha: ['tha', 'dhad'], qaf: ['fa', 'kaf'], kaf: ['lam', 'qaf'],
};

/* Unit ngaji. Urutan 1-7 mengikuti buku; 8-13 urutan sendiri. kata = bacaan latihan. */
const NGAJI = [
  { id: 'n1', judul: 'Hamzah dan Ain', huruf: ['hamzah', 'ain'], kata: ['أَعَ', 'عَأَ', 'عَعَ', 'أَأَعَ'] },
  { id: 'n2', judul: 'Ghain dan Kha', huruf: ['ghain', 'kha'], kata: ['غَعَ', 'خَغَ', 'أَخَ', 'عَخَغَ'] },
  { id: 'n3', judul: 'Dua macam Ha', huruf: ['ha', 'hah'], kata: ['حَهَ', 'هَحَ', 'أَهَ', 'خَحَهَ'] },
  { id: 'n4', judul: 'Jim, Zai, Ro', huruf: ['jim', 'zai', 'ra'], kata: ['حَجَرَ', 'خَرَجَ', 'هَجَرَ', 'جَهَرَ'] },
  { id: 'n5', judul: 'Lam dan Fa', huruf: ['lam', 'fa'], kata: ['جَعَلَ', 'فَعَلَ', 'غَفَرَ', 'رَفَعَ'] },
  { id: 'n6', judul: 'Ba dan Nun', huruf: ['ba', 'nun'], kata: ['بَلَغَ', 'نَفَخَ', 'غَلَبَ', 'لَبَنَ'] },
  { id: 'n7', judul: 'Mim, Wau, Ya', huruf: ['mim', 'wau', 'ya'], kata: ['أَمَرَ', 'جَمَعَ', 'وَهَبَ', 'حَمَلَ'] },
  { id: 'n8', judul: 'Ta dan Tsa', huruf: ['ta', 'tsa'], kata: ['تَرَفَ', 'بَعَثَ', 'فَتَحَ', 'ثَمَرَ'] },
  { id: 'n9', judul: 'Dal dan Dzal', huruf: ['dal', 'dzal'], kata: ['وَعَدَ', 'أَخَذَ', 'ذَهَبَ', 'عَبَدَ'] },
  { id: 'n10', judul: 'Sin dan Syin', huruf: ['sin', 'syin'], kata: ['سَجَدَ', 'جَلَسَ', 'شَجَرَ', 'نَشَرَ'] },
  { id: 'n11', judul: 'Shad dan Dhad', huruf: ['shad', 'dhad'], kata: ['نَصَرَ', 'صَبَرَ', 'ضَرَبَ', 'عَرَضَ'] },
  { id: 'n12', judul: 'Tho dan Zho', huruf: ['tha', 'zha'], kata: ['طَلَعَ', 'بَسَطَ', 'نَظَرَ', 'ظَهَرَ'] },
  { id: 'n13', judul: 'Qof dan Kaf', huruf: ['qaf', 'kaf'], kata: ['خَلَقَ', 'كَتَبَ', 'رَزَقَ', 'ذَكَرَ'] },
  { id: 'n14', judul: 'Kasrah: bunyi i', tanda: 'k', kata: ['عَلِمَ', 'سَمِعَ', 'رَحِمَ', 'عَمِلَ', 'شَرِبَ', 'حَمِدَ'] },
  { id: 'n15', judul: 'Dhammah: bunyi u', tanda: 'd', kata: ['كُتِبَ', 'خُلِقَ', 'كَبُرَ', 'حَسُنَ', 'رُزِقَ', 'نُفِخَ'] },
  { id: 'n16', judul: 'Panjang: dua ayunan', bareng: 1, ciri: 'Ada alif, ya, atau wau setelahnya? Bacanya panjang.', kata: ['قَالَ', 'كَانَ', 'فِيهِ', 'قِيلَ', 'يَقُولُ', 'نُوحٌ'] },
  { id: 'n17', judul: 'Sukun: huruf berhenti', bareng: 1, ciri: 'Bulat kecil di atas huruf. Hurufnya berhenti.', kata: ['قُلْ', 'مِنْ', 'هُمْ', 'يَلْعَبُ', 'أَنْتَ', 'نَعْبُدُ'] },
  { id: 'n18', judul: 'Tasydid: ditekan', bareng: 1, ciri: 'Seperti gigi kecil di atas huruf. Hurufnya ditekan.', kata: ['رَبِّ', 'ثُمَّ', 'إِنَّ', 'كُلُّ', 'حَقُّ', 'عَلَّمَ'] },
  { id: 'n19', judul: 'Tanwin: ada bunyi n', bareng: 1, ciri: 'Tandanya dobel. Di ujungnya ada bunyi n.', kata: ['أَحَدٌ', 'كِتَابٌ', 'خَيْرٌ', 'سَلَامٌ', 'أَبَدًا', 'مَسَدٍ'] },
];

const bentuk = (h, pos) => {              // awal / tengah / akhir / sendiri
  const s = h.sambung;
  if (pos === 'awal') return h.h + (s ? ZWJ : '');
  if (pos === 'tengah') return h.id === 'hamzah' ? h.h : ZWJ + h.h + (s ? ZWJ : '');
  if (pos === 'akhir') return h.id === 'hamzah' ? h.h : ZWJ + h.h;
  return h.h;
};
/* pecah kata jadi suku: [{c:'خ', har:'f', id:'kha'}]; hanya untuk kata berharakat pendek */
const pecah = kata => {
  const out = [];
  for (const ch of kata) {
    const k = Object.keys(HAR).find(x => HAR[x] === ch);
    if (k) out[out.length - 1].har = k;
    else if (byChar[ch]) out.push({ c: ch, id: byChar[ch].id, har: '' });
    else return null;
  }
  return out.every(x => x.har) ? out : null;
};
const kalimatTitik = h => h.titik[0] === 0 ? `${h.nama} tidak punya titik.`
  : `${h.nama} titiknya ${['', 'satu', 'dua', 'tiga'][h.titik[0]]}, di ${h.titik[1]}.`;

/* ================= MATEMATIKA ================= */
const F = (a, op, b) => `${a}${op}${b}`;
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const hasil = k => {
  const m = /^(\d+)([+\-x:])(\d+)$/.exec(k); const a = +m[1], b = +m[3];
  return m[2] === '+' ? a + b : m[2] === '-' ? a - b : m[2] === 'x' ? a * b : a / b;
};
const fpb = (a, b) => b ? fpb(b, a % b) : a;
const kpk = (a, b) => a * b / fpb(a, b);

const MTK = { tambah: { nama: 'Tambah & Kurang', units: [] }, kali: { nama: 'Perkalian', units: [] }, bagi: { nama: '', units: [] } };   // isinya di jurus.js
/* langkah porogapit: tiap langkah {cur, q, kurang, sisa} */
const susun = (a, b) => {
  const out = []; let cur = 0, mulai = false;
  String(a).split('').forEach((d, i) => { cur = cur * 10 + +d; if (!mulai && cur < b) return; mulai = true; const q = Math.floor(cur / b); out.push({ i, cur, q, kali: q * b, sisa: cur - q * b }); cur -= q * b; });
  return out;
};

/* Semua kalimat yang diucapkan. Dipakai juga oleh tools/suara.py */
const UCAP = {
  halo: 'Halo! Aku Pipo. Kita belajar pelan-pelan, ya.', pilihPulau: 'Mau main ke pulau mana hari ini?',
  cek: 'Pipo mau kenal kamu dulu. Jawab sebisamu, ya. Tidak tahu juga tidak apa-apa.',
  dengarPilih: 'Dengarkan, lalu pilih hurufnya.', samaMana: 'Cari huruf yang sama. Bentuknya bisa berbeda.', kenalan: 'Kenalan dengan huruf baru.',
  tulis: 'Ikuti hurufnya dengan jarimu. Mulai dari titik.', titikin: 'Sekarang sentuh titiknya.', bacaDulu: 'Coba baca dulu. Lalu tekan tiap huruf untuk mendengar.',
  pilihTanda: 'Dengarkan, lalu pilih yang bunyinya sama.', bareng: 'Baca keras-keras ke Kakak, Ayah, atau Ibu.', bacaKata: 'Dengarkan, lalu pilih bacaannya.',
  mintaBaca: 'Minta Kakak, Ayah, atau Ibu membacakan huruf ini. Lalu tirukan.', bacaPelan: 'Coba baca pelan-pelan.', ketik: 'Ketik jawabannya.', pakaiJurus: 'Belum pas. Ayo pakai jurusnya, selangkah demi selangkah.', jurusApa: 'Soal ini pakai jurus apa?', pasangkan: 'Cari pasangannya.', pancing: 'Tangkap ikan yang benar!', cariH: 'Cari hurufnya.', bacaH: 'Huruf ini dibaca apa?', pasangTitik: 'Titiknya hilang. Pasang lagi, ya.', rangkai: 'Kata ini dari huruf apa saja? Ketuk dari kanan.', bacaanApa: 'Kata ini dibaca apa?', petaKali: 'Lihat, kotak hijau sudah beres!', bandel: 'Makhluk bandel datang! Ayo jinakkan.', jinak: 'Makhluknya sudah jinak!', kantin: 'Ayo belanja di kantin Pipo!', chipKpk: 'Ketuk angka pertama yang ada di dua baris.', chipFpb: 'Ketuk angka terbesar yang ada di dua baris.', primaQ: 'Ini bilangan prima atau bukan?', surah: 'Baca pelan-pelan, bersama guru atau keluarga.', jurusBaru: 'Ini jurus barunya.', berapa: 'Berapa?', benar1: 'Benar!', benar2: 'Bagus!', benar3: 'Tepat sekali!', benar4: 'Kamu bisa!',
  coba: 'Belum pas. Lihat bedanya, lalu coba lagi.', cobaHitung: 'Belum pas. Coba lagi, ya.', nanti: 'Tidak apa-apa. Nanti kita ulang lagi.',
  selesai: 'Selesai! Pilih satu hadiah untuk pulaumu.', cukup: 'Cukup untuk hari ini. Sampai besok!', taruh: 'Wah, pulaumu makin ramai!',
  kasrahBaru: 'Garis di bawah namanya kasrah. Bunyinya i.', dhammahBaru: 'Seperti wau kecil di atas, namanya dhammah. Bunyinya u.',
  bagiBerapa: 'Dibagi, dapat berapa?', kpk: 'Cari KPK-nya.', fpb: 'Cari FPB-nya.', kaliW: 'kali', tambahW: 'tambah', kurangW: 'kurang', bagiW: 'dibagi',
};
HURUF.forEach(h => { UCAP['hook_' + h.id] = h.hook; UCAP['titik_' + h.id] = kalimatTitik(h); });
NGAJI.filter(u => u.ciri).forEach(u => UCAP['ciri_' + u.id] = u.ciri);
range(0, 100).forEach(n => UCAP['n' + n] = String(n));

if (typeof module !== 'undefined') module.exports = { HURUF, H, NGAJI, MTK, MIRIP, UCAP, hasil, susun, HAR, ZWJ, FATHA, kpk, fpb, pecah, bentuk, range, byChar };
