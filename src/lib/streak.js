import { ambil, tulis } from './storage.js'
import { tanggalHariIni } from './seed.js'

export const SUBTES_WAJIB = ['twk', 'tiu', 'tkp', 'skb', 'psikotes']

function selisihHari(a, b) {
  const satuHari = 24 * 60 * 60 * 1000
  const da = new Date(a + 'T00:00:00')
  const db = new Date(b + 'T00:00:00')
  return Math.round((db - da) / satuHari)
}

export function statusStreak() {
  return ambil('streak', { jumlah: 0, terakhir: null, freezeTerpakai: null })
}

export function selesaikanSubtes(subtes, tanggal = tanggalHariIni()) {
  const selesai = ambil('selesaiHarian', {})
  if (!selesai[tanggal]) selesai[tanggal] = []
  if (!selesai[tanggal].includes(subtes)) selesai[tanggal].push(subtes)
  tulis('selesaiHarian', selesai)
  return perbaruiStreak(tanggal)
}

export function selesaikanKebugaran(tanggal = tanggalHariIni()) {
  const selesai = ambil('selesaiHarian', {})
  if (!selesai[tanggal]) selesai[tanggal] = []
  if (!selesai[tanggal].includes('kebugaran')) selesai[tanggal].push('kebugaran')
  tulis('selesaiHarian', selesai)
  return perbaruiStreak(tanggal)
}

export function hariLengkap(tanggal = tanggalHariIni()) {
  const selesai = ambil('selesaiHarian', {})
  const daftar = selesai[tanggal] || []
  return [...SUBTES_WAJIB, 'kebugaran'].every((s) => daftar.includes(s))
}

function perbaruiStreak(tanggal) {
  if (!hariLengkap(tanggal)) return statusStreak()

  const s = statusStreak()
  if (s.terakhir === tanggal) return s

  const jarak = s.terakhir ? selisihHari(s.terakhir, tanggal) : null
  let jumlah = 1

  if (jarak === 1) {
    jumlah = s.jumlah + 1
  } else if (jarak > 1) {
    const bisaFreeze = s.freezeTerpakai !== pekan(tanggal) && jarak === 2
    if (bisaFreeze) {
      jumlah = s.jumlah + 1
      s.freezeTerpakai = pekan(tanggal)
    } else {
      jumlah = 1
    }
  }

  const baru = { ...s, jumlah, terakhir: tanggal }
  tulis('streak', baru)
  return baru
}

function pekan(tanggal) {
  const d = new Date(tanggal + 'T00:00:00')
  const senin = new Date(d)
  senin.setDate(d.getDate() - ((d.getDay() + 6) % 7))
  return senin.toISOString().slice(0, 10)
}

export function sisaFreeze(tanggal = tanggalHariIni()) {
  const s = statusStreak()
  return s.freezeTerpakai === pekan(tanggal) ? 0 : 1
}
