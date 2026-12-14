const AWALAN = 'cpns2026:'

export function baca(kunci, cadangan = null) {
  try {
    const mentah = localStorage.getItem(AWALAN + kunci)
    return mentah ? JSON.parse(mentah) : cadangan
  } catch {
    return cadangan
  }
}

export function tulis(kunci, nilai) {
  try {
    localStorage.setItem(AWALAN + kunci, JSON.stringify(nilai))
    return true
  } catch {
    return false
  }
}

export function hapus(kunci) {
  try {
    localStorage.removeItem(AWALAN + kunci)
  } catch {
    /* abaikan */
  }
}

export const ambil = (k) => baca(k)
export const simpan = (k, v) => tulis(k, v)

// ---------- riwayat latihan ----------
export function bacaRiwayat() {
  return baca('riwayat', [])
}

export function tambahRiwayat(entri) {
  const lama = bacaRiwayat()
  lama.push({ ...entri, tanggal: entri.tanggal || new Date().toISOString().slice(0, 10) })
  return tulis('riwayat', lama.slice(-500))
}

// ---------- riwayat simulasi ----------
export function bacaRiwayatSimulasi() {
  return baca('riwayatSimulasi', [])
}

export function tambahRiwayatSimulasi(entri) {
  const lama = bacaRiwayatSimulasi()
  lama.push(entri)
  return tulis('riwayatSimulasi', lama.slice(-100))
}

// ---------- bank soal salah ----------
export function bacaSoalSalah() {
  return baca('soalSalah', [])
}

export function catatSoalSalah(soal, dipilih) {
  const lama = bacaSoalSalah()
  const ada = lama.findIndex((s) => s.id === soal.id)
  const entri = {
    id: soal.id,
    subtes: soal.subtes,
    soal: soal.soal,
    pilihan: soal.pilihan,
    jawaban: soal.jawaban,
    pembahasan: soal.pembahasan,
    dipilih,
    terakhirSalah: new Date().toISOString().slice(0, 10),
  }
  if (ada >= 0) lama[ada] = entri
  else lama.push(entri)
  return tulis('soalSalah', lama.slice(-200))
}

export function hapusSoalSalah(id) {
  return tulis('soalSalah', bacaSoalSalah().filter((s) => s.id !== id))
}

// ---------- soal yang pernah muncul ----------
export function bacaPernahMuncul() {
  return baca('pernahMuncul', [])
}

export function tandaiMuncul(daftarId) {
  const lama = new Set(bacaPernahMuncul())
  daftarId.forEach((id) => lama.add(id))
  return tulis('pernahMuncul', [...lama])
}

// ---------- cadangan ekspor / impor ----------
export function eksporCadangan() {
  const data = {}
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k?.startsWith(AWALAN)) data[k.slice(AWALAN.length)] = localStorage.getItem(k)
  }
  return JSON.stringify({ versi: 1, dibuat: new Date().toISOString(), data }, null, 2)
}

export function imporCadangan(teks) {
  try {
    const { data } = JSON.parse(teks)
    if (!data || typeof data !== 'object') return { ok: false, pesan: 'Format cadangan tidak dikenali.' }
    Object.entries(data).forEach(([k, v]) => localStorage.setItem(AWALAN + k, v))
    return { ok: true, pesan: `${Object.keys(data).length} kunci dipulihkan.` }
  } catch {
    return { ok: false, pesan: 'Berkas bukan JSON yang valid.' }
  }
}
