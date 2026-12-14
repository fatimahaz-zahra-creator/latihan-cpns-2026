// src/data/index.js
// Titik kumpul seluruh bank soal + normalisasi bentuk soal.
// Semua halaman membaca dari sini lewat `bankSoal`.

import * as modTwk from './soal-twk.js'
import * as modTiu from './soal-tiu.js'
import * as modTkp from './soal-tkp.js'
import * as modSkb from './soal-skb.js'
import * as modPsikotes from './soal-psikotes.js'

// ---------- 1. Ambil array soal dari modul, apa pun bentuk ekspornya ----------

function ambilArray(mod, namaCadangan) {
  if (Array.isArray(mod.default)) return mod.default
  if (Array.isArray(mod[namaCadangan])) return mod[namaCadangan]
  for (const nilai of Object.values(mod)) {
    if (Array.isArray(nilai)) return nilai
  }
  return []
}

const mentah = {
  twk: ambilArray(modTwk, 'soalTwk'),
  tiu: ambilArray(modTiu, 'soalTiu'),
  tkp: ambilArray(modTkp, 'soalTkp'),
  skb: ambilArray(modSkb, 'soalSkb'),
  psikotes: ambilArray(modPsikotes, 'soalPsikotes'),
}

// ---------- 2. Normalisasi satu soal ----------
// Menyatukan nama field (soal/pertanyaan, opsi/pilihan), mengubah opsi TKP
// dari { teks, skor } menjadi string, dan mengubah `jawaban` angka menjadi teks.

function normal(q, subtes) {
  const mentahOpsi = q.pilihan || q.opsi || []

  const teks = mentahOpsi.map((o) => {
    if (typeof o === 'string') return o
    if (o && typeof o === 'object') return String(o.teks ?? o.text ?? o.label ?? '')
    return String(o ?? '')
  })

  const skor = q.skor || mentahOpsi.map((o) => {
    if (o && typeof o === 'object') return Number(o.skor ?? o.nilai ?? 0)
    return 0
  })

  const jawaban =
    typeof q.jawaban === 'number' ? teks[q.jawaban] ?? '' : String(q.jawaban ?? '')

  return {
    ...q,
    id: q.id ?? `${subtes}-${Math.random().toString(36).slice(2, 9)}`,
    subtes: q.subtes || subtes,
    soal: q.soal ?? q.pertanyaan ?? q.teks ?? '',
    pilihan: teks,
    skor,
    jawaban,
    pembahasan: q.pembahasan ?? q.penjelasan ?? '',
  }
}

// ---------- 3. Bank soal yang sudah bersih ----------

export const BANK = {
  twk: mentah.twk.map((q) => normal(q, 'twk')),
  tiu: mentah.tiu.map((q) => normal(q, 'tiu')),
  tkp: mentah.tkp.map((q) => normal(q, 'tkp')),
  skb: mentah.skb.map((q) => normal(q, 'skb')),
  psikotes: mentah.psikotes.map((q) => normal(q, 'psikotes')),
}

// Nama yang dipakai HariIni.jsx dan halaman lain
export const bankSoal = BANK

// ---------- 4. Validasi (hanya peringatan, tidak pernah melempar error) ----------

export function validasiBank(bank = BANK) {
  const masalah = []

  for (const [subtes, daftar] of Object.entries(bank)) {
    if (!Array.isArray(daftar) || daftar.length === 0) {
      masalah.push(`${subtes}: bank soal kosong.`)
      continue
    }

    daftar.forEach((q, i) => {
      const tanda = `${subtes}[${i}] (${q.id})`

      if (!q.soal || !String(q.soal).trim()) {
        masalah.push(`${tanda}: teks soal kosong.`)
      }

      if (!Array.isArray(q.pilihan) || q.pilihan.length < 2) {
        masalah.push(`${tanda}: pilihan kurang dari 2.`)
        return
      }

      if (q.pilihan.some((p) => !p || !String(p).trim())) {
        masalah.push(`${tanda}: ada pilihan kosong.`)
      }

      if (subtes === 'tkp') {
        if (!Array.isArray(q.skor) || q.skor.length !== q.pilihan.length) {
          masalah.push(`${tanda}: skor TKP harus sepanjang pilihan.`)
        } else if (q.skor.some((n) => !(n >= 1 && n <= 5))) {
          masalah.push(`${tanda}: skor TKP di luar rentang 1-5.`)
        }
      } else if (!q.pilihan.includes(q.jawaban)) {
        masalah.push(`${tanda}: jawaban "${q.jawaban}" tidak ada di pilihan.`)
      }

      if (!q.pembahasan || !String(q.pembahasan).trim()) {
        masalah.push(`${tanda}: pembahasan kosong.`)
      }
    })
  }

  return masalah
}

// ---------- 5. Jalankan validasi sekali saat modul dimuat ----------
// Dibungkus try/catch supaya satu soal bermasalah tidak mematikan aplikasi.

try {
  const masalah = validasiBank()
  if (masalah.length) {
    console.warn(`Bank soal: ${masalah.length} masalah ditemukan.`)
    console.table(masalah.slice(0, 20))
  } else {
    console.info('Bank soal: semua soal valid.')
  }
} catch (e) {
  console.warn('Validasi bank soal dilewati:', e?.message ?? e)
}
