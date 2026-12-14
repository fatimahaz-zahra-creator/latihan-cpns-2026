// src/lib/storage.js
// Semua data disimpan di localStorage browser ini saja.
// Semua pembaca daftar dipaksa mengembalikan array supaya tidak ada
// .map()/.filter() yang meledak saat data kosong atau rusak.

const KUNCI = {
  salah: 'cpns2026:salah',
  pernahMuncul: 'cpns2026:pernahMuncul',
  jelajah: 'cpns2026:jelajah',
  streak: 'cpns2026:streak',
}

function bacaJSON(kunci, cadangan) {
  try {
    const mentah = localStorage.getItem(kunci)
    if (!mentah) return cadangan
    return JSON.parse(mentah)
  } catch {
    return cadangan
  }
}

function tulisJSON(kunci, nilai) {
  try {
    localStorage.setItem(kunci, JSON.stringify(nilai))
    return true
  } catch {
    return false
  }
}

// ---------- soal yang pernah muncul ----------

export function bacaPernahMuncul() {
  const data = bacaJSON(KUNCI.pernahMuncul, [])
  return Array.isArray(data) ? data.filter((id) => typeof id === 'string') : []
}

export function sudahMuncul(id) {
  if (!id) return false
  return bacaPernahMuncul().includes(id)
}

export function tandaiMuncul(id) {
  if (!id) return
  const daftar = bacaPernahMuncul()
  if (daftar.includes(id)) return
  daftar.push(id)
  tulisJSON(KUNCI.pernahMuncul, daftar)
}

// Filter array soal: buang yang id-nya sudah pernah muncul.
// Menerima array soal (bukan satu id). Aman kalau id kosong.
export function belumPernahMuncul(daftarSoal) {
  if (!Array.isArray(daftarSoal)) return []
  const pernah = new Set(bacaPernahMuncul())
  return daftarSoal.filter((soal) => {
    const id = soal?.id ?? soal?.idSoal
    return !id || !pernah.has(id)
  })
}

// ---------- bank soal salah ----------

export function muatSalah() {
  const data = bacaJSON(KUNCI.salah, [])
  return Array.isArray(data) ? data : []
}

// Nama lama yang dipakai HariIni.jsx
export function catatSalah(soal, jawabanUser, tanggal) {
  return catatSoalSalah(soal, jawabanUser, tanggal)
}

export function catatSoalSalah(soal, jawabanUser, tanggal) {
  if (!soal) return
  const daftar = muatSalah()
  const id = soal.id ?? soal.idSoal ?? null
  const sudahAda = id ? daftar.findIndex((e) => e.id === id) : -1

  const entri = {
    id,
    subtes: soal.subtes ?? null,
    soal: soal.soal ?? soal.pertanyaan ?? '',
    jawabanUser: jawabanUser ?? null,
    kunci: soal.kunci ?? soal.jawaban ?? soal.nilai ?? null,
    pembahasan: soal.pembahasan ?? '',
    tanggal: tanggal ?? new Date().toISOString().slice(0, 10),
  }

  if (sudahAda >= 0) daftar[sudahAda] = entri
  else daftar.push(entri)

  tulisJSON(KUNCI.salah, daftar)
}

export function hapusSoalSalah(id) {
  if (!id) return
  tulisJSON(KUNCI.salah, muatSalah().filter((e) => e.id !== id))
}

// ---------- riwayat jelajah ----------

export function muatJelajah() {
  const data = bacaJSON(KUNCI.jelajah, [])
  return Array.isArray(data) ? data : []
}

export function simpanJelajah(entri) {
  if (!entri) return
  const daftar = muatJelajah()
  daftar.push({ ...entri, waktu: new Date().toISOString() })
  tulisJSON(KUNCI.jelajah, daftar)
}

// ---------- riwayat simulasi ----------

const KUNCI_SIMULASI = 'cpns2026:riwayatSimulasi'

export function muatRiwayatSimulasi() {
  const data = bacaJSON(KUNCI_SIMULASI, [])
  return Array.isArray(data) ? data : []
}

export function tambahRiwayatSimulasi(entri) {
  if (!entri) return
  const daftar = muatRiwayatSimulasi()
  daftar.push({ ...entri, waktu: new Date().toISOString() })
  // simpan maksimal 50 sesi terakhir supaya localStorage tidak penuh
  tulisJSON(KUNCI_SIMULASI, daftar.slice(-50))
}

export function hapusRiwayatSimulasi() {
  tulisJSON(KUNCI_SIMULASI, [])
}

// ---------- cadangan ----------

export function eksporCadangan() {
  return {
    versi: 1,
    dibuat: new Date().toISOString(),
    salah: muatSalah(),
    pernahMuncul: bacaPernahMuncul(),
    jelajah: muatJelajah(),
    streak: bacaJSON(KUNCI.streak, null),
  }
}

export function imporCadangan(data) {
  if (!data || typeof data !== 'object') return false
  if (Array.isArray(data.salah)) tulisJSON(KUNCI.salah, data.salah)
  if (Array.isArray(data.pernahMuncul)) tulisJSON(KUNCI.pernahMuncul, data.pernahMuncul)
  if (Array.isArray(data.jelajah)) tulisJSON(KUNCI.jelajah, data.jelajah)
  if (data.streak) tulisJSON(KUNCI.streak, data.streak)
  return true
}

// ---------- alias nama yang dipakai halaman Progres ----------

export function bacaRiwayat() {
  return muatJelajah()
}

export function bacaRiwayatSimulasi() {
  return muatRiwayatSimulasi()
}

export function bacaSoalSalah() {
  return muatSalah()
}
