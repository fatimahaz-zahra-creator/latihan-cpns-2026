const KUNCI = 'cpns2026-v1'

export function bacaSemua() {
  try {
    const mentah = localStorage.getItem(KUNCI)
    return mentah ? JSON.parse(mentah) : {}
  } catch {
    return {}
  }
}

export function simpan(data) {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}

export function ambil(kunci, bawaan = null) {
  const semua = bacaSemua()
  return kunci in semua ? semua[kunci] : bawaan
}

export function tulis(kunci, nilai) {
  const semua = bacaSemua()
  semua[kunci] = nilai
  return simpan(semua)
}

export function hapusSemua() {
  localStorage.removeItem(KUNCI)
}

export function ekspor() {
  return JSON.stringify(bacaSemua(), null, 2)
}

export function impor(teks) {
  try {
    const data = JSON.parse(teks)
    if (typeof data !== 'object' || data === null) return false
    return simpan(data)
  } catch {
    return false
  }
}
