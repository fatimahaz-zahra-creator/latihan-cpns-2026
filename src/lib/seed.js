// Penentu soal harian: benih = tanggal (YYYY-MM-DD) + ID perangkat.
// Tujuan: soal berganti tiap hari, dan tiap perangkat mendapat set berbeda
// pada hari yang sama. Deterministik: benih sama -> set soal sama.

const KUNCI_PERANGKAT = 'cpns2026:device-id'

// Hash string -> 32-bit unsigned (FNV-1a)
function hash32(str) {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

// PRNG deterministik: mulberry32
export function buatRng(seed) {
  let a = seed >>> 0
  return function () {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Tanggal lokal dalam format YYYY-MM-DD (bukan UTC, supaya "hari ini" ikut zona pengguna)
export function tanggalLokal(d = new Date()) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const t = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${t}`
}

// ID perangkat: dibuat sekali, disimpan di localStorage
export function idPerangkat() {
  try {
    let id = localStorage.getItem(KUNCI_PERANGKAT)
    if (!id) {
      const acak =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
      id = acak
      localStorage.setItem(KUNCI_PERANGKAT, id)
    }
    return id
  } catch {
    // localStorage diblokir: pakai ID sesi sementara
    return 'sesi-sementara'
  }
}

// Benih harian untuk satu subtes
export function benihHarian(subtes, tanggal = tanggalLokal(), perangkat = idPerangkat()) {
  return hash32(`${tanggal}|${perangkat}|${subtes}`)
}

// Ambil n item unik dari array, urutan deterministik sesuai benih
export function ambilAcak(daftar, n, seed) {
  const rng = buatRng(seed)
  const salinan = [...daftar]
  // Fisher-Yates
  for (let i = salinan.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[salinan[i], salinan[j]] = [salinan[j], salinan[i]]
  }
  return salinan.slice(0, Math.min(n, salinan.length))
}

// Susun set soal harian: 3 soal per subtes (TWK, TIU, TKP, SKB, Psikotes)
export const SUBTES = ['twk', 'tiu', 'tkp', 'skb', 'psikotes']
export const SOAL_PER_SUBTES = 3

export function setSoalHarian(bank, { tanggal = tanggalLokal(), perangkat = idPerangkat() } = {}) {
  const hasil = {}
  for (const subtes of SUBTES) {
    const seed = benihHarian(subtes, tanggal, perangkat)
    hasil[subtes] = ambilAcak(bank[subtes] || [], SOAL_PER_SUBTES, seed)
  }
  return { tanggal, perangkat, soal: hasil }
}

// Kunci penyimpanan untuk set hari ini (dipakai storage.js)
export function kunciHarian(tanggal = tanggalLokal()) {
  return `cpns2026:harian:${tanggal}`
}
