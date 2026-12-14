import { ambil, tulis } from './storage.js'

function idPerangkat() {
  let id = ambil('idPerangkat')
  if (!id) {
    id = 'dev-' + Math.random().toString(36).slice(2, 10)
    tulis('idPerangkat', id)
  }
  return id
}

export function tanggalHariIni() {
  const d = new Date()
  const bulan = String(d.getMonth() + 1).padStart(2, '0')
  const hari = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${bulan}-${hari}`
}

export function benihHarian(tanggal = tanggalHariIni()) {
  return `${tanggal}|${idPerangkat()}`
}

export function acakDariBenih(teks) {
  let h = 2166136261
  for (let i = 0; i < teks.length; i++) {
    h ^= teks.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return function acak() {
    h += 0x6d2b79f5
    let t = h
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function kocok(array, acak) {
  const hasil = [...array]
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(acak() * (i + 1))
    ;[hasil[i], hasil[j]] = [hasil[j], hasil[i]]
  }
  return hasil
}

export function pilihSoalHarian(bank, jumlahPerSubtes, tanggal = tanggalHariIni()) {
  const hasil = {}
  for (const [subtes, daftar] of Object.entries(bank)) {
    const acak = acakDariBenih(`${benihHarian(tanggal)}|${subtes}`)
    hasil[subtes] = kocok(daftar, acak).slice(0, jumlahPerSubtes)
  }
  return hasil
}
