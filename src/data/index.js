import { soalTWK } from './soal-twk.js'
import { soalTIU } from './soal-tiu.js'
import { soalTKP } from './soal-tkp.js'
import { soalSKB } from './soal-skb.js'
import { soalPsikotes } from './soal-psikotes.js'

const normal = (q, s) => {
  const mentah = q.pilihan || q.opsi || []
  const teks = mentah.map((o) => (typeof o === 'string' ? o : o?.teks ?? ''))
  return {
    ...q,
    subtes: q.subtes || s,
    pilihan: teks,
    skor: q.skor || mentah.map((o) => o?.skor ?? 0),
    jawaban:
      typeof q.jawaban === 'number' ? teks[q.jawaban] : q.jawaban,
  }
}

// ---------- kumpulan soal per subtes ----------
export const BANK = {
  twk: soalTWK.map((q) => normal(q, 'twk')),
  tiu: soalTIU.map((q) => normal(q, 'tiu')),
  tkp: soalTKP.map((q) => normal(q, 'tkp')),
  skb: soalSKB.map((q) => normal(q, 'skb')),
  psikotes: soalPsikotes.map((q) => normal(q, 'psikotes')),
}

export const SUBTES = ['twk', 'tiu', 'tkp', 'skb', 'psikotes']

export const LABEL_SUBTES = {
  twk: 'TWK',
  tiu: 'TIU',
  tkp: 'TKP',
  skb: 'SKB',
  psikotes: 'Psikotes',
}

// jumlah soal yang dibutuhkan tiap subtes dalam satu simulasi CAT BKN
export const KOMPOSISI_SIMULASI = {
  twk: 30,
  tiu: 35,
  tkp: 45,
}

export const DURASI_SIMULASI_MENIT = 100

export const AMBANG = {
  umum: { twk: 65, tiu: 80, tkp: 166, total: 311 },
  cumlaude: { total: 311, tiuMinimal: 85 },
}

// ---------- indeks datar untuk pencarian cepat ----------
export const SEMUA_SOAL = SUBTES.flatMap((s) =>
  (BANK[s] || []).map((q) => ({ ...q, subtes: q.subtes || s }))
)

const PETA_ID = new Map(SEMUA_SOAL.map((q) => [q.id, q]))

export function soalById(id) {
  return PETA_ID.get(id) || null
}

// ---------- penyaringan ----------
export function soalSubtes(subtes) {
  return SEMUA_SOAL.filter((q) => q.subtes === subtes)
}

export function soalBelumMuncul(subtes, pernahMuncul = []) {
  const sudah = new Set(pernahMuncul)
  return soalSubtes(subtes).filter((q) => !sudah.has(q.id))
}

// ---------- validasi bank soal ----------
// Dipanggil sekali saat aplikasi dimuat di mode dev supaya salah ketik
// pada data soal langsung kelihatan, bukan jadi bug diam-diam.
export function validasiBank() {
  const masalah = []
  const idTerpakai = new Set()

  for (const s of SUBTES) {
    const daftar = BANK[s]
    if (!Array.isArray(daftar) || daftar.length === 0) {
      masalah.push(`Subtes ${s}: bank soal kosong atau tidak berupa array.`)
      continue
    }

    for (const q of daftar) {
      const tanda = `${s}/${q.id ?? '(tanpa id)'}`

      if (!q.id) masalah.push(`${tanda}: id kosong.`)
      else if (idTerpakai.has(q.id)) masalah.push(`${tanda}: id duplikat.`)
      else idTerpakai.add(q.id)

      if (!q.soal || typeof q.soal !== 'string') {
        masalah.push(`${tanda}: teks soal kosong.`)
      }

      if (!Array.isArray(q.pilihan) || q.pilihan.length !== 5) {
        masalah.push(`${tanda}: pilihan harus 5 opsi.`)
      }

      if (!['A', 'B', 'C', 'D', 'E'].includes(q.jawaban)) {
        masalah.push(`${tanda}: jawaban harus A–E.`)
      }

      if (!q.pembahasan || typeof q.pembahasan !== 'string') {
        masalah.push(`${tanda}: pembahasan kosong.`)
      }

      // TKP memakai skor 1–5 per opsi, bukan satu jawaban benar
      if (s === 'tkp') {
        const skor = q.skor || (q.opsi || []).map((o) => o?.skor ?? 0)
        if (!Array.isArray(skor) || skor.length !== 5) {
          masalah.push(`${tanda}: skor TKP harus 5 angka (1–5).`)
        } else if (skor.some((n) => n < 1 || n > 5)) {
          masalah.push(`${tanda}: skor TKP di luar rentang 1–5.`)
        }
      } else if (!q.pilihan.includes(q.jawaban)) {
        masalah.push(`${tanda}: jawaban tidak ada di daftar pilihan.`)
      }
      }
    }
  }

  return masalah
}

// ---------- statistik ringkas untuk halaman Progres ----------
export function statistikBank() {
  const per = {}
  for (const s of SUBTES) per[s] = (BANK[s] || []).length
  return { per, total: SEMUA_SOAL.length }
}
