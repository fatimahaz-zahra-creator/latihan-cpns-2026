// src/lib/storage.js
// Penyimpanan lokal: semua data di browser ini saja (localStorage).
// Aman dipanggil di lingkungan tanpa localStorage (SSR/prerender Vercel).

const PREFIX = 'cpns2026:'

function adaStorage() {
  try {
    return typeof window !== 'undefined' && !!window.localStorage
  } catch {
    return false
  }
}

// ---------- dasar ----------

export function baca(kunci, fallback = null) {
  if (!adaStorage()) return fallback
  try {
    const raw = localStorage.getItem(PREFIX + kunci)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function tulis(kunci, nilai) {
  if (!adaStorage()) return false
  try {
    localStorage.setItem(PREFIX + kunci, JSON.stringify(nilai))
    return true
  } catch {
    return false
  }
}

export function hapus(kunci) {
  if (!adaStorage()) return false
  try {
    localStorage.removeItem(PREFIX + kunci)
    return true
  } catch {
    return false
  }
}

// alias singkat yang dipakai beberapa halaman
export const ambil = baca
export const simpan = tulis

// ---------- riwayat latihan harian ----------

export function bacaRiwayat() {
  const d = baca('riwayat', [])
  return Array.isArray(d) ? d : []
}

export function tambahRiwayat(entri) {
  const daftar = bacaRiwayat()
  daftar.push({ ...entri, waktu: entri?.waktu || new Date().toISOString() })
  return tulis('riwayat', daftar.slice(-500))
}

// ---------- riwayat simulasi ----------

export function bacaRiwayatSimulasi() {
  const d = baca('riwayatSimulasi', [])
  return Array.isArray(d) ? d : []
}

export function tambahRiwayatSimulasi(entri) {
  const daftar = bacaRiwayatSimulasi()
  daftar.push({ ...entri, waktu: entri?.waktu || new Date().toISOString() })
  return tulis('riwayatSimulasi', daftar.slice(-200))
}

// ---------- bank soal salah ----------

export function bacaSoalSalah() {
  const d = baca('soalSalah', [])
  return Array.isArray(d) ? d : []
}

export function catatSoalSalah(soal, jawabanUser) {
  const daftar = bacaSoalSalah()
  const id = soal?.id ?? `${soal?.subtes || 'x'}-${Date.now()}`
  const sudah = daftar.find((x) => x.id === id)
  if (sudah) {
    sudah.kali = (sudah.kali || 1) + 1
    sudah.jawabanUser = jawabanUser
    sudah.waktu = new Date().toISOString()
  } else {
    daftar.push({
      id,
      subtes: soal?.subtes || null,
      soal,
      jawabanUser,
      kali: 1,
      waktu: new Date().toISOString(),
    })
  }
  return tulis('soalSalah', daftar.slice(-300))
}

// alias supaya import lama tetap jalan
export const catatSalah = catatSoalSalah

export function hapusSoalSalah(id) {
  const daftar = bacaSoalSalah().filter((x) => x.id !== id)
  return tulis('soalSalah', daftar)
}

// ---------- soal yang pernah muncul ----------

export function bacaPernahMuncul() {
  const d = baca('pernahMuncul', [])
  return Array.isArray(d) ? d : []
}

export function tandaiMuncul(id) {
  if (!id) return false
  const daftar = bacaPernahMuncul()
  if (daftar.includes(id)) return true
  daftar.push(id)
  return tulis('pernahMuncul', daftar.slice(-3000))
}

export function sudahMuncul(id) {
  if (!id) return false
  return bacaPernahMuncul().includes(id)
}

// ---------- mode jelajah ----------

export function muatJelajah() {
  const d = baca('jelajah', [])
  return Array.isArray(d) ? d : []
}

export function simpanJelajah(daftar) {
  return tulis('jelajah', Array.isArray(daftar) ? daftar.slice(-200) : [])
}

// ---------- cadangan ekspor / impor ----------

export function eksporCadangan() {
  const data = {}
  if (!adaStorage()) return JSON.stringify({ versi: 1, data }, null, 2)
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k && k.startsWith(PREFIX)) {
      try {
        data[k.slice(PREFIX.length)] = JSON.parse(localStorage.getItem(k))
      } catch {
        // lewati entri rusak
      }
    }
  }
  return JSON.stringify({ versi: 1, dibuat: new Date().toISOString(), data }, null, 2)
}

export function imporCadangan(teks) {
  let isi
  try {
    isi = typeof teks === 'string' ? JSON.parse(teks) : teks
  } catch {
    return { ok: false, pesan: 'File cadangan tidak bisa dibaca.' }
  }
  const data = isi?.data
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { ok: false, pesan: 'Struktur cadangan tidak dikenali.' }
  }
  if (!adaStorage()) {
    return { ok: false, pesan: 'Penyimpanan browser tidak tersedia.' }
  }
  let jumlah = 0
  for (const [kunci, nilai] of Object.entries(data)) {
    if (tulis(kunci, nilai)) jumlah++
  }
  return { ok: true, pesan: `${jumlah} bagian data dipulihkan.`, jumlah }
}
