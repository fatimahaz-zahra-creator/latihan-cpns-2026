// src/lib/streak.js
// Logika streak harian: 5 subtes + tantangan kebugaran harus selesai semua.
// Aturan: streak hanya nyala jika TWK, TIU, TKP, SKB, Psikotes DAN kebugaran selesai.
// 1 freeze per minggu (minggu dihitung Senin–Minggu).

export const SUBTES_WAJIB = ['twk', 'tiu', 'tkp', 'skb', 'psikotes']

const KUNCI_STREAK = 'cpns2026:streak'
const FREEZE_PER_MINGGU = 1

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

// ---------- state ----------

export function stateAwal(tanggal = tanggalLokal()) {
  return {
    versi: 1,
    terakhir: null, // tanggal terakhir yang lengkap (streak dihitung sampai sini)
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

export function centang(state, subtes, tanggal = tanggalLokal()) {
  const s = normalisasi(state)
  const h = { ...(s.hari[tanggal] || {}) }
  h[subtes] = true
  s.hari[tanggal] = h

  // kalau hari ini jadi lengkap, perbarui streak
  if (hariLengkap(s, tanggal) && !s.riwayat.includes(tanggal)) {
    s.riwayat = [...s.riwayat, tanggal].sort()
    s.terakhir = tanggal
    s.sekarang = hitungStreak(s)
    s.terpanjang = Math.max(s.terpanjang, s.sekarang)
  }
  return s
}

// hitung streak berjalan: mundur dari hari ini / kemarin, izinkan 1 hari bolong
// yang ditutup freeze
function hitungStreak(s) {
  const lengkap = new Set(s.riwayat)
  const hariIni = tanggalLokal()
  let mulai = lengkap.has(hariIni) ? hariIni : null

  if (!mulai) {
    const kemarin = tanggalLokal(new Date(Date.now() - 86400000))
    if (!lengkap.has(kemarin)) return 0
    mulai = kemarin
  }

  let n = 0
  let kursor = mulai
  let freezeDipakai = 0
  while (true) {
    if (lengkap.has(kursor)) {
      n++
    } else {
      // hari bolong: boleh ditutup freeze, maksimal 1 per minggu
      const minggu = kunciMinggu(kursor)
      const terpakai = (s.freeze[minggu] || 0) + freezeDipakai
      if (terpakai >= FREEZE_PER_MINGGU) break
      freezeDipakai++
    }
    kursor = tanggalLokal(new Date(new Date(kursor + 'T00:00:00').getTime() - 86400000))
    if (n > 3650) break
  }
  return n
}

// ---------- freeze ----------

export function bisaFreeze(state, tanggal = tanggalLokal()) {
  const s = normalisasi(state)
  const minggu = kunciMinggu(tanggal)
  return (s.freeze[minggu] || 0) < FREEZE_PER_MINGGU
}

export function pakaiFreeze(state, tanggal = tanggalLokal()) {
  const s = normalisasi(state)
  if (!bisaFreeze(s, tanggal)) return s
  const minggu = kunciMinggu(tanggal)
  s.freeze[minggu] = (s.freeze[minggu] || 0) + 1
  return s
}

// ---------- ringkasan ----------

export function ringkasan(state, tanggal = tanggalLokal()) {
  const s = normalisasi(state)
  const h = s.hari[tanggal] || {}
  const subtes = SUBTES_WAJIB.map((k) => ({ kode: k, selesai: h[k] === true }))
  const selesai = subtes.filter((x) => x.selesai).length
  return {
    tanggal,
    subtes,
    selesai,
    total: SUBTES_WAJIB.length,
    kebugaran: h.kebugaran === true,
    lengkap: hariLengkap(s, tanggal),
    streak: s.sekarang,
    terpanjang: s.terpanjang,
    bisaFreeze: bisaFreeze(s, tanggal),
    persen: Math.round((selesai / SUBTES_WAJIB.length) * 100),
  }
}
