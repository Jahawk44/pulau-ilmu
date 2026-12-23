/* Suara: petunjuk (audio/u), huruf (audio/h), dan rekaman keluarga (IndexedDB) */
'use strict';
const Suara = (() => {
  const el = new Audio(); el.preload = 'auto'; let token = 0, buka = false; const simpan = new Map(); let ada = new Set(), adaT = new Set();
  const SENYAP = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  const db = new Promise(res => { try { const q = indexedDB.open('pulau-ilmu-rekaman', 1); q.onupgradeneeded = () => q.result.createObjectStore('r'); q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch (e) { res(null); } });
  const tx = async (mode, f) => { const d = await db; if (!d) return null; return new Promise((res, rej) => { const q = f(d.transaction('r', mode).objectStore('r')); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); };
  const rekaman = new Set();
  const siap = Promise.all([tx('readonly', s => s.getAllKeys()).then(k => (k || []).forEach(x => rekaman.add(x))).catch(() => { }), fetch('audio/h/daftar.json').then(r => r.ok ? r.json() : []).then(a => ada = new Set(a)).catch(() => { }), fetch('audio/t/daftar.json').then(r => r.ok ? r.json() : []).then(a => adaT = new Set(a)).catch(() => { })]);
  async function url(k) {                     // k: 'u:halo' | 'h:ba-f' | 'h:w:قَالَ'
    if (simpan.has(k)) return simpan.get(k);
    let b = null; const n = k.slice(2);
    if (k[0] === 'h' && rekaman.has(n)) b = await tx('readonly', s => s.get(n));
    if (!b) { if (k[0] === 'h' && !ada.has(n) || k[0] === 't' && !adaT.has(n)) return null; const r = await fetch(`audio/${k[0]}/${n}.mp3`).catch(() => null); if (!r || !r.ok) return null; b = await r.blob(); }
    const u = URL.createObjectURL(b); simpan.set(k, u); return u;
  }
  const putar = u => new Promise(res => { const beres = () => { el.onended = el.onerror = null; clearTimeout(t); res(); }; const t = setTimeout(beres, 9000); el.onended = beres; el.onerror = beres; el.src = u; el.play().catch(beres); });
  const baca = teks => new Promise(res => { try { const s = window.speechSynthesis; if (!s) return res(); const q = new SpeechSynthesisUtterance(teks); q.lang = 'id-ID'; q.rate = .9; const t = setTimeout(res, 6000); q.onend = q.onerror = () => { clearTimeout(t); res(); }; s.speak(q); } catch (e) { res(); } });
  const diam = () => { token++; el.pause(); try { speechSynthesis.cancel(); } catch (e) { } };
  const jeda = ms => new Promise(r => setTimeout(r, ms));
  /* ucap(['halo', 'h:ba-f', 'n7', 300], cb) -> true kalau selesai tanpa disela */
  async function ucap(daftar, cb) {
    diam(); const t = token;
    for (const x of [].concat(daftar)) {
      if (t !== token) return false;
      if (typeof x === 'number') { await jeda(x); continue; }
      const huruf = x.startsWith('h:'), teks = x.startsWith('t:') ? x.slice(2) : '', k = huruf ? x : teks ? 't:' + sandi(teks) : 'u:' + x;
      if (!huruf && !S.set.suara) continue;
      if (cb) cb(x); const u = await url(k); if (t !== token) return false;
      if (u) await putar(u); else if (!huruf) await baca(teks ? ucapan(teks) : ucapan(UCAP[x] || ''));
      if (t === token && huruf) await jeda(90);
    }
    if (cb && t === token) cb(null); return t === token;
  }
  const punya = n => rekaman.has(n) || ada.has(n);
  let mr = null;
  return {
    siap, ucap, diam, punya, sendiri: n => rekaman.has(n),
    bukaKunci() { if (buka) return; buka = true; el.src = SENYAP; el.play().catch(() => { buka = false; }); },
    async rekamMulai() { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); const bag = []; mr = new MediaRecorder(st); mr.ondataavailable = e => bag.push(e.data); mr.selesai = new Promise(r => mr.onstop = () => { st.getTracks().forEach(t => t.stop()); r(new Blob(bag, { type: mr.mimeType })); }); mr.start(); },
    async rekamStop(n) { if (!mr) return; const p = mr.selesai; mr.stop(); mr = null; const b = await p; await tx('readwrite', s => s.put(b, n)); rekaman.add(n); simpan.delete('h:' + n); },
    async hapus(n) { await tx('readwrite', s => s.delete(n)); rekaman.delete(n); simpan.delete('h:' + n); },
  };
})();
