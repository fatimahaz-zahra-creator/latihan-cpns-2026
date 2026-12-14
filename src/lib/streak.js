// src/lib/streak.js
// Logika streak harian: 5 subtes + tantangan kebugaran harus selesai semua.
// Aturan: streak hanya nyala jika TWK, TIU, TKP, SKB, Psikotes DAN kebugaran selesai.
// 1 freeze per minggu (minggu dihitung Senin–Minggu).

export const SUBTES_WAJIB = ['twk', 'tiu', 'tkp', 'skb', 'psikotes']

const KUNCI_STREAK = 'cpns2026:streak'
export const FREEZE_PER_MINGGU = 1

// Minggu 1–3 fase bebas: streak tidak putus, tidak perlu freeze.
export const MINGGU_BEBAS = 3
// Tanggal mulai program (Senin minggu ke-1). Sesuaikan dengan kebugaran.js.
export const MULAI_PROGRAM = '2026-12-14'

// ---------- util tanggal ----------

// YYYY-MM-DD menurut zona waktu pengguna (bukan UTC)
export function tanggalLokal(d = new Date()) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const t = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${t}`
}

// Senin sebagai awal minggu -> kunci minggu "YYYY-MM-DD" (tanggal Senin)
export function kunciMinggu(tanggal = tanggalLokal()) {
  const [y, m, t] = tanggal.split('-').map(Number)
  const d = new Date(y, m - 1, t)
  const hari = d.getDay() // 0 = Minggu
  const geser = hari === 0 ? -6 : 1 - hari
  d.setDate(d.getDate() + geser)
  return tanggalLokal(d)
}

function selisihHari(a, b) {
  const [ya, ma, ta] = a.split('-').map(Number)
  const [yb, mb, tb] = b.split('-').map(Number)
  const da = Date.UTC(ya, ma - 1, ta)
  const db = Date.UTC(yb, mb - 1, tb)
  return Math.round((db - da) / 86400000)
}

function geserTanggal(tanggal, delta) {
  const [y, m, t] = tanggal.split('-').map(Number)
  const d = new Date(y, m - 1, t)
  d.setDate(d.getDate() + delta)
  return tanggalLokal(d)
}

// Nomor minggu program (1-based). Sebelum MULAI_PROGRAM -> 1.
export function mingguKe(tanggal = tanggalLokal()) {
  const selisih = selisihHari(kunciMinggu(MULAI_PROGRAM), kunciMinggu(tanggal))
  return Math.max(1, Math.floor(selisih / 7) + 1)
}

export function hariBebas(tanggal = tanggalLokal()) {
  return mingguKe(tanggal) <= MINGGU_BEBAS
}

// ---------- state ----------

export function stateAwal(tanggal = tanggalLokal()) {
  return {
    versi: 1,
    terakhir: null, // tanggal terakhir yang lengkap
    sekarang: 0, // streak berjalan
    terpanjang: 0,
    hari: {}, // { 'YYYY-MM-DD': { twk:true, ..., kebugaran:true } }
    freeze: {}, // { 'YYYY-MM-DD'(minggu): jumlah terpakai }
    riwayat: [], // daftar tanggal lengkap, urut naik
    _tanggal: tanggal,
  }
}

function normalisasi(s) {
  const dasar = stateAwal()
  if (!s || typeof s !== 'object') return dasar
  return {
    ...dasar,
    ...s,
    hari: s.hari && typeof s.hari === 'object' ? s.hari : {},
    freeze: s.freeze && typeof s.freeze === 'object' ? s.freeze : {},
    riwayat: Array.isArray(s.riwayat) ? s.riwayat : [],
  }
}

// ---------- baca / tulis ----------

export function muatStreak() {
  try {
    const raw = localStorage.getItem(KUNCI_STREAK)
    return raw ? normalisasi(JSON.parse(raw)) : stateAwal()
  } catch {
    return stateAwal()
  }
}

export function simpanStreak(state) {
  try {
    localStorage.setItem(KUNCI_STREAK, JSON.stringify(normalisasi(state)))
  } catch {
    // storage penuh / mode privat: abaikan, jangan sampai app crash
  }
}

// ---------- cek harian ----------

export function hariLengkap(state, tanggal = tanggalLokal()) {
  const h = state?.hari?.[tanggal]
  if (!h) return false
  return SUBTES_WAJIB.every((s) => h[s] === true) && h.kebugaran === true
}

// Toggle: kalau subtes sudah dicentang, panggilan kedua membatalkannya.
export function centang(state, subtes, tanggal = tanggalLokal()) {
  const s = normalisasi(state)
  const h = { ...(s.hari[tanggal] || {}) }
  h[subtes] = !h[subtes]
  s.hari[tanggal] = h

  const lengkapSekarang = hariLengkap(s, tanggal)
  const adaDiRiwayat = s.riwayat.includes(tanggal)

  if (lengkapSekarang && !adaDiRiwayat) {
    s.riwayat = [...s.riwayat, tanggal].sort()
    s.terakhir = tanggal
  } else if (!lengkapSekarang && adaDiRiwayat) {
    // dibatalkan: hari itu keluar dari riwayat
    s.riwayat = s.riwayat.filter((t) => t !== tanggal)
    s.terakhir = s.riwayat[s.riwayat.length - 1] || null
  }

  s.sekarang = hitungStreak(s, tanggal)
  s.terpanjang = Math.max(s.terpanjang, s.sekarang)
  return s
}

// Streak berjalan: hitung mundur dari tanggal acuan (hari ini atau kemarin).
// Hari di minggu bebas dilewati tanpa memutus. Hari bolong boleh ditutup
// freeze, maksimal FREEZE_PER_MINGGU per minggu.
function hitungStreak(s, acuan = tanggalLokal()) {
  const lengkap = new Set(s.riwayat)
  const hariIni = acuan

  let mulai = null
  if (lengkap.has(hariIni)) mulai = hariIni
  else if (lengkap.has(geserTanggal(hariIni, -1))) mulai = geserTanggal(hariIni, -1)
  else return 0

  let n = 0
  let kursor = mulai
  const freezeDipakai = {}

  for (let i = 0; i < 3650; i++) {
    if (lengkap.has(kursor)) {
      n++
    } else if (hariBebas(kursor)) {
      // fase bebas: lewati, tidak memutus dan tidak dihitung
    } else {
      const minggu = kunciMinggu(kursor)
      const terpakai = (s.freeze[minggu] || 0) + (freezeDipakai[minggu] || 0)
      if (terpakai >= FREEZE_PER_MINGGU) break
      freezeDipakai[minggu] = (freezeDipakai[minggu] || 0) + 1
    }
    kursor = geserTanggal(kursor, -1)
  }
  return n
}

// ---------- freeze ----------

export function bisaFreeze(state, tanggal = tanggalLokal()) {
  const s = normalisasi(state)
  if (hariBebas(tanggal)) return false
  if (hariLengkap(s, tanggal)) return false
  const minggu = kunciMinggu(tanggal)
  return (s.freeze[minggu] || 0) < FREEZE_PER_MINGGU
}

export function pakaiFreeze(state, tanggal = tanggalLokal()) {
  const s = normalisasi(state)
  if (!bisaFreeze(s, tanggal)) return s
  const minggu = kunciMinggu(tanggal)
  s.freeze[minggu] = (s.freeze[minggu] || 0) + 1
  s.sekarang = hitungStreak(s, tanggal)
  return s
}

// ---------- ringkasan ----------

export function ringkasan(state, tanggal = tanggalLokal()) {
  const s = normalisasi(state)
  const h = s.hari[tanggal] || {}
  const subtes = SUBTES_WAJIB.map((k) => ({ kode: k, selesai: h[k] === true }))
  const selesai = subtes.filter((x) => x.selesai).length
  const total = SUBTES_WAJIB.length
  const minggu = mingguKe(tanggal)
  const bebas = minggu <= MINGGU_BEBAS
  const lengkap = hariLengkap(s, tanggal)

  return {
    // --- nama asli ---
    tanggal,
    subtes,
    selesai,
    total,
    kebugaran: h.kebugaran === true,
    lengkap,
    streak: s.sekarang,
    terpanjang: s.terpanjang,
    bisaFreeze: bisaFreeze(s, tanggal),
    persen: Math.round((selesai / total) * 100),
    // --- alias yang dipakai HariIni.jsx ---
    streakSaatIni: s.sekarang,
    streakTerpanjang: s.terpanjang,
    hariIniLengkap: lengkap,
    hariBebas: bebas,
    subtesSelesai: selesai,
    subtesTotal: total,
    freezeTersisaMingguIni: Math.max(
      0,
      FREEZE_PER_MINGGU - (s.freeze[kunciMinggu(tanggal)] || 0)
    ),
    mingguKe: minggu,
  }
}
