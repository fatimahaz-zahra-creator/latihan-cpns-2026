// src/lib/generator.js
// Generator soal: membuat soal baru dari pola yang sama, supaya soal
// berganti tiap hari dan berbeda tiap perangkat tanpa bank soal raksasa.
// Semua acak bersifat deterministik (benih -> hasil sama).

import { buatRng } from './seed.js'

// ---------- helper ----------

function pilih(rng, arr) {
  return arr[Math.floor(rng() * arr.length)]
}

function acakInt(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1))
}

function kocok(rng, arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function opsiBenar(rng, jawaban, pengganggu) {
  const opsi = kocok(rng, [jawaban, ...pengganggu]).slice(0, 4)
  return { opsi, kunci: opsi.indexOf(jawaban) }
}

// ---------- TWK ----------

const PANCASILA = [
  'Ketuhanan Yang Maha Esa',
  'Kemanusiaan yang adil dan beradab',
  'Persatuan Indonesia',
  'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan',
  'Keadilan sosial bagi seluruh rakyat Indonesia',
]

function soalTwk(rng, n) {
  const jenis = n % 3

  if (jenis === 0) {
    const i = acakInt(rng, 0, 4)
    const jawaban = PANCASILA[i]
    const { opsi, kunci } = opsiBenar(
      rng,
      jawaban,
      PANCASILA.filter((_, k) => k !== i)
    )
    return {
      id: `twk-gen-${n}-${i}`,
      subtes: 'twk',
      aspek: 'Pancasila',
      soal: `Sila ke-${i + 1} dalam Pancasila berbunyi…`,
      opsi,
      kunci,
      pembahasan: `Sila ke-${i + 1} berbunyi "${jawaban}".`,
    }
  }

  if (jenis === 1) {
    const pasal = pilih(rng, [
      { nomor: '27 ayat (2)', isi: 'hak atas pekerjaan dan penghidupan yang layak' },
      { nomor: '28', isi: 'kemerdekaan berserikat dan berkumpul, mengeluarkan pikiran' },
      { nomor: '29 ayat (2)', isi: 'kemerdekaan memeluk agama dan beribadat' },
      { nomor: '31 ayat (1)', isi: 'hak mendapat pendidikan' },
    ])
    const { opsi, kunci } = opsiBenar(rng, pasal.isi, [
      'hak atas pekerjaan dan penghidupan yang layak',
      'kemerdekaan berserikat dan berkumpul, mengeluarkan pikiran',
      'kemerdekaan memeluk agama dan beribadat',
      'hak mendapat pendidikan',
    ].filter((x) => x !== pasal.isi))
    return {
      id: `twk-gen-${n}-pasal-${pasal.nomor.replace(/\W/g, '')}`,
      subtes: 'twk',
      aspek: 'Nasionalisme',
      soal: `Hak yang dijamin dalam Pasal ${pasal.nomor} UUD 1945 adalah…`,
      opsi,
      kunci,
      pembahasan: `Pasal ${pasal.nomor} UUD 1945 menjamin ${pasal.isi}.`,
    }
  }

  const lembaga = pilih(rng, [
    { nama: 'BPK', tugas: 'memeriksa pengelolaan dan tanggung jawab keuangan negara' },
    { nama: 'KY', tugas: 'menjaga kehormatan, keluhuran martabat, serta perilaku hakim' },
    { nama: 'KPU', tugas: 'menyelenggarakan pemilihan umum' },
    { nama: 'KPK', tugas: 'memberantas tindak pidana korupsi' },
  ])
  const { opsi, kunci } = opsiBenar(rng, lembaga.tugas, [
    'memeriksa pengelolaan dan tanggung jawab keuangan negara',
    'menjaga kehormatan, keluhuran martabat, serta perilaku hakim',
    'menyelenggarakan pemilihan umum',
    'memberantas tindak pidana korupsi',
  ].filter((x) => x !== lembaga.tugas))
  return {
    id: `twk-gen-${n}-lembaga-${lembaga.nama}`,
    subtes: 'twk',
    aspek: 'Bela Negara',
    soal: `Tugas ${lembaga.nama} adalah…`,
    opsi,
    kunci,
    pembahasan: `${lembaga.nama} bertugas ${lembaga.tugas}.`,
  }
}

// ---------- TIU ----------

function soalTiu(rng, n) {
  const jenis = n % 4

  if (jenis === 0) {
    // deret aritmetika
    const a = acakInt(rng, 2, 9)
    const b = acakInt(rng, 2, 7)
    const deret = [a, a + b, a + 2 * b, a + 3 * b]
    const jawaban = a + 4 * b
    const { opsi, kunci } = opsiBenar(rng, jawaban, [
      jawaban + b,
      jawaban - 1,
      jawaban + 2,
    ])
    return {
      id: `tiu-gen-${n}-deret-${a}-${b}`,
      subtes: 'tiu',
      aspek: 'Numerik',
      soal: `Lanjutkan deret berikut: ${deret.join(', ')}, …`,
      opsi,
      kunci,
      pembahasan: `Deret bertambah ${b} setiap suku, jadi suku berikutnya \\(${deret[3]} + ${b} = ${jawaban}\\).`,
    }
  }

  if (jenis === 1) {
    // deret geometri
    const a = acakInt(rng, 1, 4)
    const r = acakInt(rng, 2, 3)
    const deret = [a, a * r, a * r * r, a * r * r * r]
    const jawaban = a * r ** 4
    const { opsi, kunci } = opsiBenar(rng, jawaban, [
      jawaban * r,
      jawaban + r,
      jawaban - a,
    ])
    return {
      id: `tiu-gen-${n}-geo-${a}-${r}`,
      subtes: 'tiu',
      aspek: 'Numerik',
      soal: `Lanjutkan deret berikut: ${deret.join(', ')}, …`,
      opsi,
      kunci,
      pembahasan: `Rasio deret adalah ${r}, jadi suku berikutnya \\(${deret[3]} \\times ${r} = ${jawaban}\\).`,
    }
  }

  if (jenis === 2) {
    // persentase
    const harga = acakInt(rng, 4, 20) * 10000
    const diskon = pilih(rng, [10, 15, 20, 25])
    const jawaban = harga - (harga * diskon) / 100
    const { opsi, kunci } = opsiBenar(rng, jawaban, [
      harga - (harga * (diskon + 5)) / 100,
      harga,
      jawaban + 5000,
    ])
    return {
      id: `tiu-gen-${n}-diskon-${harga}-${diskon}`,
      subtes: 'tiu',
      aspek: 'Numerik',
      soal: `Sebuah barang berharga Rp${harga.toLocaleString('id-ID')} diberi diskon ${diskon}%. Harga yang harus dibayar adalah…`,
      opsi: opsi.map((v) => `Rp${Number(v).toLocaleString('id-ID')}`),
      kunci,
      pembahasan: `Diskon \\(${diskon}\\% \\times ${harga.toLocaleString('id-ID')} = ${((harga * diskon) / 100).toLocaleString('id-ID')}\\), sehingga harga bayar Rp${jawaban.toLocaleString('id-ID')}.`,
    }
  }

  // perbandingan / kecepatan
  const jarak = acakInt(rng, 2, 9) * 10
  const waktu = acakInt(rng, 2, 5)
  const jawaban = jarak / waktu
  const { opsi, kunci } = opsiBenar(rng, jawaban, [
    jawaban + waktu,
    jarak * waktu,
    jawaban - 2,
  ])
  return {
    id: `tiu-gen-${n}-kecepatan-${jarak}-${waktu}`,
    subtes: 'tiu',
    aspek: 'Numerik',
    soal: `Sebuah kendaraan menempuh ${jarak} km dalam ${waktu} jam. Kecepatan rata-ratanya adalah…`,
    opsi: opsi.map((v) => `${v} km/jam`),
    kunci,
    pembahasan: `Kecepatan \\(= \\frac{${jarak}}{${waktu}} = ${jawaban}\\) km/jam.`,
  }
}

// ---------- TKP ----------

const TKP_POLA = [
  {
    aspek: 'Pelayanan Publik',
    soal: 'Seorang pemohon datang menjelang jam layanan tutup dengan berkas belum lengkap. Sikap Anda…',
    opsi: [
      { teks: 'Menjelaskan kekurangan berkas dan memberi daftar perbaikan agar besok bisa langsung selesai', nilai: 5 },
      { teks: 'Menerima berkas dan memproses sebagian supaya pemohon tidak kecewa', nilai: 4 },
      { teks: 'Meminta pemohon datang kembali besok tanpa penjelasan rinci', nilai: 2 },
      { teks: 'Menyarankan pemohon mengurus sendiri lewat kanal lain', nilai: 1 },
    ],
  },
  {
    aspek: 'Jejaring Kerja',
    soal: 'Anda butuh data dari unit lain untuk laporan yang tenggatnya besok. Yang Anda lakukan…',
    opsi: [
      { teks: 'Menghubungi penanggung jawab data, menjelaskan tenggat, dan menawarkan format data yang dibutuhkan', nilai: 5 },
      { teks: 'Mengirim permintaan resmi lalu menunggu', nilai: 3 },
      { teks: 'Mengisi bagian yang kosong dengan asumsi pribadi', nilai: 1 },
      { teks: 'Meminta atasan menegur unit tersebut', nilai: 2 },
    ],
  },
  {
    aspek: 'Integritas',
    soal: 'Rekan menawarkan "jalan pintas" agar berkas Anda cepat selesai tanpa prosedur. Sikap Anda…',
    opsi: [
      { teks: 'Menolak dan tetap mengikuti prosedur, sambil mencari cara mempercepat yang sah', nilai: 5 },
      { teks: 'Menolak dengan tegas tanpa menjelaskan alasan', nilai: 4 },
      { teks: 'Menerima karena tidak merugikan siapa pun', nilai: 1 },
      { teks: 'Diam saja dan tidak melaporkan', nilai: 2 },
    ],
  },
]

function soalTkp(rng, n) {
  const pola = TKP_POLA[n % TKP_POLA.length]
  const opsi = kocok(rng, pola.opsi)
  return {
    id: `tkp-gen-${n}-${pola.aspek.replace(/\s/g, '')}`,
    subtes: 'tkp',
    aspek: pola.aspek,
    soal: pola.soal,
    opsi: opsi.map((o) => o.teks),
    nilai: opsi.map((o) => o.nilai),
    pembahasan: `Jawaban terbaik menekankan ${pola.aspek.toLowerCase()} tanpa melanggar prosedur. Skor tertinggi diberikan pada pilihan yang paling solutif dan berintegritas.`,
  }
}

// ---------- SKB (kebijakan publik + DJBC) ----------

const SKB_POLA = [
  {
    aspek: 'Kebijakan Publik',
    soal: 'Tahap dalam siklus kebijakan publik yang dilakukan setelah agenda setting adalah…',
    jawaban: 'formulasi kebijakan',
    pengganggu: ['implementasi kebijakan', 'evaluasi kebijakan', 'legitimasi kebijakan'],
    pembahasan: 'Urutan siklus kebijakan: agenda setting → formulasi → adopsi/legitimasi → implementasi → evaluasi.',
  },
  {
    aspek: 'Kepabeanan',
    soal: 'Dokumen yang digunakan untuk memberitahukan barang impor kepada Direktorat Jenderal Bea dan Cukai adalah…',
    jawaban: 'Pemberitahuan Impor Barang (PIB)',
    pengganggu: ['Surat Persetujuan Ekspor (SPE)', 'Manifest', 'Bill of Lading'],
    pembahasan: 'PIB diserahkan importir untuk pengeluaran barang impor dari kawasan pabean.',
  },
  {
    aspek: 'Cukai',
    soal: 'Barang kena cukai di Indonesia meliputi…',
    jawaban: 'hasil tembakau, minuman mengandung etil alkohol, dan etil alkohol',
    pengganggu: [
      'hasil tembakau dan minuman ringan',
      'kendaraan bermotor dan bahan bakar',
      'produk tekstil dan alas kaki',
    ],
    pembahasan: 'Sesuai UU Cukai, BKC terdiri atas hasil tembakau, MMEA, dan etil alkohol.',
  },
]

function soalSkb(rng, n) {
  const pola = SKB_POLA[n % SKB_POLA.length]
  const { opsi, kunci } = opsiBenar(rng, pola.jawaban, pola.pengganggu)
  return {
    id: `skb-gen-${n}-${pola.aspek.replace(/\s/g, '')}`,
    subtes: 'skb',
    aspek: pola.aspek,
    soal: pola.soal,
    opsi,
    kunci,
    pembahasan: pola.pembahasan,
  }
}

// ---------- Psikotes ----------

const PSIKOTES_POLA = [
  {
    aspek: 'Ketelitian',
    soal: 'Manakah pasangan angka yang identik?',
    buat: (rng) => {
      const dasar = `${acakInt(rng, 100, 999)}-${acakInt(rng, 100, 999)}`
      return {
        jawaban: dasar,
        pengganggu: [
          dasar.replace(/-/, ' '),
          dasar.split('-').reverse().join('-'),
          dasar.replace(/\d$/, (d) => String((Number(d) + 1) % 10)),
        ],
      }
    },
    pembahasan: 'Perhatikan setiap digit dan tanda baca; hanya satu pasangan yang benar-benar identik.',
  },
  {
    aspek: 'Logika',
    soal: 'Semua pegawai DJBC memakai seragam. Sebagian pegawai DJBC bertugas di pelabuhan. Kesimpulan yang pasti benar…',
    jawaban: 'Sebagian yang memakai seragam bertugas di pelabuhan',
    pengganggu: [
      'Semua yang bertugas di pelabuhan memakai seragam',
      'Semua pegawai di pelabuhan adalah pegawai DJBC',
      'Tidak ada pegawai DJBC yang tidak memakai seragam di pelabuhan',
    ],
    pembahasan: 'Dari "semua A adalah B" dan "sebagian A adalah C" hanya bisa disimpulkan sebagian B adalah C.',
  },
]

function soalPsikotes(rng, n) {
  const pola = PSIKOTES_POLA[n % PSIKOTES_POLA.length]
  if (pola.buat) {
    const { jawaban, pengganggu } = pola.buat(rng)
    const { opsi, kunci } = opsiBenar(rng, jawaban, pengganggu)
    return {
      id: `psi-gen-${n}-${pola.aspek}`,
      subtes: 'psikotes',
      aspek: pola.aspek,
      soal: pola.soal,
      opsi,
      kunci,
      pembahasan: pola.pembahasan,
    }
  }
  const { opsi, kunci } = opsiBenar(rng, pola.jawaban, pola.pengganggu)
  return {
    id: `psi-gen-${n}-${pola.aspek}`,
    subtes: 'psikotes',
    aspek: pola.aspek,
    soal: pola.soal,
    opsi,
    kunci,
    pembahasan: pola.pembahasan,
  }
}

// ---------- API utama ----------

export const SUBTES = ['twk', 'tiu', 'tkp', 'skb', 'psikotes']

const PEMBUAT = {
  twk: soalTwk,
  tiu: soalTiu,
  tkp: soalTkp,
  skb: soalSkb,
  psikotes: soalPsikotes,
}

export function polaTersedia(subtes) {
  return Boolean(PEMBUAT[subtes])
}

// Satu soal baru. `nomor` dipakai agar variasi tidak berulang persis.
export function buatSoal(subtes, benih = 1, nomor = 0) {
  const buat = PEMBUAT[subtes]
  if (!buat) return null
  const rng = buatRng((benih + nomor * 7919) >>> 0)
  return buat(rng, nomor)
}

// Banyak soal sekaligus, id dijamin unik.
export function buatBanyakSoal(subtes, jumlah, benih = 1) {
  const hasil = []
  const terpakai = new Set()
  let nomor = 0
  let percobaan = 0
  while (hasil.length < jumlah && percobaan < jumlah * 20) {
    const soal = buatSoal(subtes, benih, nomor)
    nomor++
    percobaan++
    if (!soal) break
    if (terpakai.has(soal.id)) continue
    terpakai.add(soal.id)
    hasil.push(soal)
  }
  return hasil
}

// Menggabungkan soal bank statis + soal generator, lalu mengocoknya
// secara deterministik supaya urutan tetap sama untuk benih yang sama.
export function campurSoal(bank, subtes, jumlah, benih = 1) {
  const dariBank = (bank?.[subtes] || []).slice(0, jumlah)
  const kurang = Math.max(0, jumlah - dariBank.length)
  const dariGenerator = kurang > 0 ? buatBanyakSoal(subtes, kurang, benih) : []
  const rng = buatRng((benih ^ 0x9e3779b9) >>> 0)
  return kocok(rng, [...dariBank, ...dariGenerator])
}

// Alias yang dipakai HariIni.jsx: variasi soal untuk beberapa subtes sekaligus.
// `rencana` berbentuk { twk: 3, tiu: 3, tkp: 3, skb: 3, psikotes: 3 }.
export function variasiBatch(bank, rencana, benih = 1) {
  const hasil = {}
  for (const [subtes, jumlah] of Object.entries(rencana || {})) {
    hasil[subtes] = campurSoal(bank, subtes, jumlah, benih)
  }
  return hasil
}
