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
  if (n
