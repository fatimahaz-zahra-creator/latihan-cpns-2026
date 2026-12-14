// Logika streak harian.
// Aturan:
// - Streak menyala hanya jika KELIMA subtes (TWK, TIU, TKP, SKB, Psikotes)
//   selesai DAN tantangan kebugaran hari itu dicentang.
// - Minggu 1-3 (fase 'bebas') tidak dihitung bolos.
// - 1 freeze per minggu kalender (Senin-Minggu): hari yang di-freeze
//   tidak memutus streak, tapi juga tidak menambah.
// - Mode Jelajah TIDAK memengaruhi streak sama sekali.

import { SUBTES } from './seed.js'
import { programKebugaran } from '../data/kebugaran.js'

export const KUNCI_STREAK = 'cpns2026:streak'

// ---------- util tanggal ----------
export function keTanggal(str) {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function keString(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const t = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${t}`
}

export function tambahHari(str, n) {
  const d = keTanggal(str)
  d.setDate(d.getDate() + n)
  return keString(d)
}

export function selisihHari(a, b) {
  return Math.round((keTanggal(b) - keTanggal(a)) / 86400000)
}

// Kunci minggu kalender (Senin sebagai awal minggu), mis. "2026-W51"
export function kunciMinggu(str) {
  const d = keTanggal(str)
  const hari = (d.getDay() + 6) % 7 // Senin = 0
  d.setDate(d.getDate() - hari)
  const tahun = d.getFullYear()
  const awalTahun = new Date(tahun, 0, 1)
  const minggu = Math.floor(
    (d - awalTahun) / 86400000 / 7 + (awalTahun.getDay() === 4 ? 1 : 0)
  ) + 1
  return `${tahun}-W${String(minggu).padStart(2, '0')}`
}

// ---------- struktur state ----------
// state = {
//   mulai: '2026-12-14',            // tanggal mulai program
//   hari: { '2026-12-14': { twk: true, tiu: true, tkp: true, skb: true,
//                          psikotes: true, kebugaran: true } },
//   freeze: { '2026-W51': '2026-12-17' },  // 1 per minggu
//   terakhirSelesai: '2026-12-14',
//   streakSaatIni: 1,
//   streakTerpanjang: 1,
// }

export function stateAwal(mulai) {
  return {
    mulai,
    hari: {},
    freeze: {},
    terakhirSelesai: null,
    streakSaatIni: 0,
    streakTerpanjang: 0,
  }
}

// ---------- fase program ----------
// Minggu ke berapa (1-12) untuk tanggal tertentu; null jika di luar program
export function mingguKe(mulai, tanggal) {
  const n = Math.floor(selisihHari(mulai, tanggal) / 7) + 1
  if (n < 1 || n > programKebugaran.length) return null
  return n
}

export function faseMinggu(mulai, tanggal) {
  const n = mingguKe(mulai, tanggal)
  if (n === null) return null
  return programKebugaran[n - 1].fase
}

export function hariBebas(mulai, tanggal) {
  return faseMinggu(mulai, tanggal) === 'bebas'
}

// ---------- pengecekan kelengkapan ----------
export function subtesLengkap(catatanHari) {
  if (!catatanHari) return false
  return SUBTES.every((s) => catatanHari[s] === true)
}

export function hariLengkap(catatanHari) {
  return subtesLengkap(catatanHari) && catatanHari.kebugaran === true
}

// ---------- perhitungan streak ----------
// Hitung ulang streak dari awal sampai hari ini.
// Dipakai setelah centang apa pun, supaya hasilnya selalu konsisten.
export function hitungStreak(state, hariIni) {
  const salinan = {
    ...state,
    streakSaatIni: 0,
    streakTerpanjang: 0,
    terakhirSelesai: null,
  }

  let berjalan = 0
  let terpanjang = 0
  let terakhir = null

  let tgl = state.mulai
  // batas: hari ini (hari depan tidak dihitung)
  while (selisihHari(tgl, hariIni) >= 0) {
    const catatan = state.hari[tgl]
    const bebas = hariBebas(state.mulai, tgl)
    const diFreeze = Object.values(state.freeze || {}).includes(tgl)

    if (hariLengkap(catatan)) {
      berjalan += 1
      terakhir = tgl
    } else if (bebas || diFreeze) {
      // netral: tidak menambah, tidak memutus
    } else {
      berjalan = 0
    }

    if (berjalan > terpanjang) terpanjang = berjalan
    tgl = tambahHari(tgl, 1)
  }

  salinan.streakSaatIni = berjalan
  salinan.streakTerpanjang = terpanjang
  salinan.terakhirSelesai = terakhir
  return salinan
}

// ---------- freeze ----------
export function bisaFreeze(state, tanggal) {
  const minggu = kunciMinggu(tanggal)
  if (state.freeze?.[minggu]) return false
  const catatan = state.hari[tanggal]
  if (hariLengkap(catatan)) return false // hari yang sudah lengkap tidak perlu freeze
  return true
}

export function pakaiFreeze(state, tanggal) {
  if (!bisaFreeze(state, tanggal)) {
    return { ok: false, alasan: 'Freeze minggu ini sudah terpakai atau hari ini sudah lengkap.' }
  }
  const minggu = kunciMinggu(tanggal)
  return {
    ok: true,
    state: { ...state, freeze: { ...state.freeze, [minggu]: tanggal } },
  }
}

// ---------- update setelah centang ----------
export function centang(state, tanggal, kunci, nilai = true) {
  const lama = state.hari[tanggal] || {}
  const baru = {
    ...state,
    hari: { ...state.hari, [tanggal]: { ...lama, [kunci]: nilai } },
  }
  return hitungStreak(baru, tanggal)
}

// ---------- ringkasan untuk UI ----------
export function ringkasan(state, hariIni) {
  const catatan = state.hari[hariIni] || {}
  const selesaiSubtes = SUBTES.filter((s) => catatan[s] === true)
  const bebas = hariBebas(state.mulai, hariIni)
  const minggu = kunciMinggu(hariIni)

  return {
    tanggal: hariIni,
    streakSaatIni: state.streakSaatIni,
    streakTerpanjang: state.streakTerpanjang,
    subtesSelesai: selesaiSubtes.length,
    subtesTotal: SUBTES.length,
    kebugaranSelesai: catatan.kebugaran === true,
    hariIniLengkap: hariLengkap(catatan),
    hariBebas: bebas,
    freezeTersisaMingguIni: state.freeze?.[minggu] ? 0 : 1,
    fase: faseMinggu(state.mulai, hariIni),
    mingguKe: mingguKe(state.mulai, hariIni),
  }
}
