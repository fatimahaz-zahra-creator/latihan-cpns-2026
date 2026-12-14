// Penyimpanan lokal untuk seluruh aplikasi.
// Semua data disimpan di localStorage dengan prefiks "cpns2026:".
// Aman terhadap: localStorage diblokir (mode privat), kuota penuh, data rusak.

const PREFIKS = 'cpns2026:'

export const KUNCI = {
  streak: 'streak',
  progres: 'progres',
  salah: 'salah',
  setelan: 'setelan',
  riwayatSimulasi: 'riwayat-simulasi',
  jelajah: 'jelajah',
  versi: 'versi',
}

export const VERSI_DATA = 1

// ---------- inti ----------
function tersedia() {
  try {
    const uji = `${PREFIKS}__uji`
    localStorage.setItem(uji, '1')
    localStorage.removeItem(uji)
    return true
  } catch {
    return false
  }
}

const ADA_STORAGE = tersedia()

// Cache di memori: dipakai kalau localStorage tidak tersedia,
// supaya aplikasi tetap jalan (hanya tidak tersimpan permanen).
const memori = new Map()

export function ambil(kunci, nilaiAwal = null) {
  const k = PREFIKS + kunci
  try {
    const mentah = ADA_STORAGE ? localStorage.getItem(k) : memori.get(k)
    if (mentah == null) return nilaiAwal
    return JSON.parse(mentah)
  } catch {
    // data rusak: jangan crash, kembalikan nilai awal
    return nilaiAwal
  }
}

export function tulis(kunci, nilai) {
  const k = PREFIKS + kunci
  const teks = JSON.stringify(nilai)
  try {
    if (ADA_STORAGE) localStorage.setItem(k, teks)
    else memori.set(k, teks)
    return { ok: true }
  } catch (e) {
    // kuota penuh: simpan di memori supaya sesi ini tetap jalan
    memori.set(k, teks)
    return {
      ok: false,
      alasan: 'Penyimpanan penuh. Data tetap tersimpan selama tab ini terbuka.',
    }
  }
}

export function hapus(kunci) {
  const k = PREFIKS + kunci
  try {
    if (ADA_STORAGE) localStorage.removeItem(k)
    memori.delete(k)
    return { ok: true }
  } catch {
    return { ok: false }
  }
}

// ---------- pembungkus per domain ----------
export const simpanStreak = (state) => tulis(KUNCI.streak, state)
export const muatStreak = (awal = null) => ambil(KUNCI.streak, awal)

export const simpanProgres = (data) => tulis(KUNCI.progres, data)
export const muatProgres = (awal = {}) => ambil(KUNCI.progres, awal)

export const simpanSetelan = (data) => tulis(KUNCI.setelan, data)
export const muatSetelan = (awal = {}) => ambil(KUNCI.setelan, awal)

// ---------- bank soal salah ----------
// Struktur: { [soalId]: { soal, subtes, jawabanBenar, jawabanKamu,
//                         pembahasan, salahTerakhir, jumlahSalah } }
export function muatBankSalah() {
  return ambil(KUNCI.salah, {})
}

export function catatSalah(soal, jawabanKamu, tanggal) {
  const bank = muatBankSalah()
  const lama = bank[soal.id] || { jumlahSalah: 0 }
  bank[soal.id] = {
    id: soal.id,
    subtes: soal.subtes,
    soal: soal.soal,
    pilihan: soal.pilihan,
    jawabanBenar: soal.jawaban,
    jawabanKamu,
    pembahasan: soal.pembahasan,
    salahTerakhir: tanggal,
    jumlahSalah: lama.jumlahSalah + 1,
  }
  tulis(KUNCI.salah, bank)
  return bank
}

export function hapusSalah(soalId) {
  const bank = muatBankSalah()
  delete bank[soalId]
  tulis(KUNCI.salah, bank)
  return bank
}

export function kosongkanSalah() {
  tulis(KUNCI.salah, {})
  return {}
}

// ---------- riwayat simulasi ----------
// Struktur: [{ tanggal, skor: { twk, tiu, tkp, total }, lulus, durasiDetik }]
export function muatRiwayatSimulasi() {
  return ambil(KUNCI.riwayatSimulasi, [])
}

export function tambahRiwayatSimulasi(entri) {
  const riwayat = muatRiwayatSimulasi()
  riwayat.push(entri)
  // batasi 50 entri terakhir supaya tidak membengkak
  const dipotong = riwayat.slice(-50)
  tulis(KUNCI.riwayatSimulasi, dipotong)
  return dipotong
}

// ---------- riwayat jelajah (untuk filter "belum pernah muncul") ----------
// Struktur: { [soalId]: tanggalPertamaMuncul }
export function muatJelajah() {
  return ambil(KUNCI.jelajah, {})
}

export function tandaiMuncul(daftarSoal, tanggal) {
  const sudah = muatJelajah()
  let berubah = false
  for (const s of daftarSoal) {
    if (!sudah[s.id]) {
      sudah[s.id] = tanggal
      berubah = true
    }
  }
  if (berubah) tulis(KUNCI.jelajah, sudah)
  return sudah
}

export function belumPernahMuncul(daftarSoal) {
  const sudah = muatJelajah()
  return daftarSoal.filter((s) => !sudah[s.id])
}

// ---------- cadangan: ekspor & impor ----------
export function eksporCadangan() {
  const data = {
    versi: VERSI_DATA,
    dibuat: new Date().toISOString(),
    streak: muatStreak(),
    progres: muatProgres(),
    setelan: muatSetelan(),
    salah: muatBankSalah(),
    riwayatSimulasi: muatRiwayatSimulasi(),
    jelajah: muatJelajah(),
  }
  return data
}

export function unduhCadangan() {
  const data = eksporCadangan()
  const teks = JSON.stringify(data, null, 2)
  const blob = new Blob([teks], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  const tgl = new Date().toISOString().slice(0, 10)
  a.href = url
  a.download = `cadangan-cpns-2026-${tgl}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
  return { ok: true, nama: a.download }
}

// Impor: terima objek hasil parse JSON atau teks JSON mentah.
// mode 'gabung' = gabungkan dengan data yang ada (default)
// mode 'ganti'  = timpa seluruh data
export function imporCadangan(masukan, mode = 'gabung') {
  let data
  try {
    data = typeof masukan === 'string' ? JSON.parse(masukan) : masukan
  } catch {
    return { ok: false, alasan: 'File cadangan tidak bisa dibaca (bukan JSON yang valid).' }
  }

  if (!data || typeof data !== 'object' || !data.versi) {
    return { ok: false, alasan: 'File ini bukan cadangan aplikasi ini.' }
  }
  if (data.versi > VERSI_DATA) {
    return {
      ok: false,
      alasan: 'Cadangan dibuat oleh versi aplikasi yang lebih baru. Perbarui aplikasi dulu.',
    }
  }

  if (mode === 'ganti') {
    if (data.streak) tulis(KUNCI.streak, data.streak)
    if (data.progres) tulis(KUNCI.progres, data.progres)
    if (data.setelan) tulis(KUNCI.setelan, data.setelan)
    if (data.salah) tulis(KUNCI.salah, data.salah)
    if (data.riwayatSimulasi) tulis(KUNCI.riwayatSimulasi, data.riwayatSimulasi)
    if (data.jelajah) tulis(KUNCI.jelajah, data.jelajah)
    return { ok: true, mode }
  }

  // gabung
  if (data.streak) {
    const lama = muatStreak() || {}
    const baru = data.streak
    tulis(KUNCI.streak, {
      ...lama,
      ...baru,
      hari: { ...(lama.hari || {}), ...(baru.hari || {}) },
      freeze: { ...(lama.freeze || {}), ...(baru.freeze || {}) },
      streakTerpanjang: Math.max(lama.streakTerpanjang || 0, baru.streakTerpanjang || 0),
    })
  }
  if (data.progres) tulis(KUNCI.progres, { ...muatProgres(), ...data.progres })
  if (data.setelan) tulis(KUNCI.setelan, { ...muatSetelan(), ...data.setelan })
  if (data.salah) tulis(KUNCI.salah, { ...muatBankSalah(), ...data.salah })
  if (data.jelajah) tulis(KUNCI.jelajah, { ...muatJelajah(), ...data.jelajah })
  if (data.riwayatSimulasi) {
    const gabung = [...muatRiwayatSimulasi(), ...data.riwayatSimulasi]
    // buang duplikat berdasarkan tanggal + total skor
    const unik = []
    const terlihat = new Set()
    for (const e of gabung) {
      const k = `${e.tanggal}|${e.skor?.total ?? ''}`
      if (!terlihat.has(k)) {
        terlihat.add(k)
        unik.push(e)
      }
    }
    unik.sort((a, b) => String(a.tanggal).localeCompare(String(b.tanggal)))
    tulis(KUNCI.riwayatSimulasi, unik.slice(-50))
  }

  return { ok: true, mode }
}

// ---------- reset ----------
export function resetSemua() {
  for (const k of Object.values(KUNCI)) hapus(k)
  memori.clear()
  return { ok: true }
}

// ---------- info penyimpanan ----------
export function infoPenyimpanan() {
  return {
    tersedia: ADA_STORAGE,
    pesan: ADA_STORAGE
      ? 'Progres tersimpan di perangkat ini.'
      : 'Penyimpanan browser tidak tersedia. Progres hanya bertahan selama tab terbuka.',
  }
}
