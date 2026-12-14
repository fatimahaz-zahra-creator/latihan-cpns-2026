// Penentu soal harian: benih = tanggal (YYYY-MM-DD) + ID perangkat.
// Soal berganti tiap hari, tiap perangkat dapat set berbeda pada hari yang sama.

const KUNCI_PERANGKAT = 'cpns2026:device-id'

// ---------- Hash string -> 32-bit unsigned (FNV-1a) ----------
function hash32(str) {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

// ---------- PRNG deterministik: mulberry32 ----------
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

// Alias yang dipakai generator.js: benih teks -> fungsi acak deterministik
export function acakDariBenih(teks) {
  return buatRng(hash32(String(teks)))
}

// ---------- Tanggal lokal YYYY-MM-DD (bukan UTC) ----------
export function tanggalLokal(d = new Date()) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const t = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${t}`
}

// Alias yang dipakai Harini.jsx
export function tanggalHariIni() {
  return tanggalLokal()
}

// ---------- ID perangkat (disimpan di localStorage) ----------
export function idPerangkat() {
  let id = null
  try {
    id = localStorage.getItem(KUNCI_PERANGKAT)
  } catch {
    id = null
  }
  if (!id) {
    id = 'dev-' + Math.random().toString(36).slice(2, 10)
    try {
      localStorage.setItem(KUNCI_PERANGKAT, id)
    } catch {
      /* localStorage diblokir: pakai ID sementara */
    }
  }
  return id
}

// ---------- Benih harian ----------
export function benihHarian(tanggal = tanggalLokal()) {
  return `${tanggal}|${idPerangkat()}`
}

// ---------- Daftar subtes ----------
export const SUBTES = ['twk', 'tiu', 'tkp', 'skb', 'psikotes']

export const LABEL_SUBTES = {
  twk: 'TWK',
  tiu: 'TIU',
  tkp: 'TKP',
  skb: 'SKB',
  psikotes: 'Psikotes',
}

export const SOAL_PER_SUBTES = 3

// ---------- Ambil n soal acak-tapi-deterministik dari sebuah array ----------
function ambilN(arr, n, rng) {
  const sisa = arr.slice()
  const hasil = []
  while (hasil.length < n && sisa.length > 0) {
    const i = Math.floor(rng() * sisa.length)
    hasil.push(sisa.splice(i, 1)[0])
  }
  return hasil
}

// ---------- Inti: set 15 soal harian (3 per subtes) ----------
// bankSoal bentuknya: { twk: [...], tiu: [...], tkp: [...], skb: [...], psikotes: [...] }
export function setSoalHarian(bankSoal, tanggal = tanggalLokal()) {
  const rng = buatRng(hash32(benihHarian(tanggal)))
  const hasil = {}

  for (const subtes of SUBTES) {
    const daftar = bankSoal?.[subtes] ?? []
    hasil[subtes] = ambilN(daftar, SOAL_PER_SUBTES, rng).map((soal, i) => ({
      ...soal,
      subtes,
      idSoal: soal.id ?? `${subtes}-${tanggal}-${i}`,
    }))
  }

  return hasil
}

// ---------- Helper: apakah set harian sudah lengkap ----------
export function setLengkap(set) {
  if (!set) return false
  return SUBTES.every((s) => (set[s]?.length ?? 0) > 0)
}
