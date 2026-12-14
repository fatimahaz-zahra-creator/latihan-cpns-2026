// Generator variasi soal dari pola yang sama.
// Tujuan: soal tidak terasa "hafalan" karena angka/konteksnya berubah,
// tapi pola dan pembahasannya tetap satu sumber.
// Deterministik: benih sama -> variasi sama (stabil sepanjang hari).

import { buatRng, benihHarian } from './seed.js'

// ---------- util ----------
function pilih(rng, arr) {
  return arr[Math.floor(rng() * arr.length)]
}

function bulat(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min
}

function acakDigit(rng, n) {
  let s = ''
  for (let i = 0; i < n; i++) s += bulat(rng, 0, 9)
  return s
}

// ---------- pola TWK: persentase ----------
// Pola asli: "Dari 250 peserta, 40% lulus. Berapa yang lulus?"
// Variasi: angka peserta dan persentase diubah, hasil selalu bulat.
const polaPersen = {
  id: 'twk-persen',
  subtes: 'twk',
  buat(rng) {
    const persen = pilih(rng, [20, 25, 40, 50, 60, 75, 80])
    const basis = bulat(rng, 4, 20) * 20 // kelipatan 20 -> hasil bulat
    const hasil = (basis * persen) / 100
    return {
      soal: `Dari ${basis} peserta seleksi, ${persen}% dinyatakan lulus. Berapa peserta yang lulus?`,
      pilihan: susunPilihan(rng, hasil, [hasil + 10, hasil - 10, hasil * 2, Math.round(hasil / 2)]),
      jawaban: hasil,
      pembahasan: `${persen}% dari ${basis} = ${persen}/100 x ${basis} = ${hasil}.`,
    }
  },
}

// ---------- pola TIU: deret aritmetika ----------
const polaDeret = {
  id: 'tiu-deret-aritmetika',
  subtes: 'tiu',
  buat(rng) {
    const awal = bulat(rng, 2, 15)
    const beda = bulat(rng, 2, 9)
    const deret = [awal, awal + beda, awal + 2 * beda, awal + 3 * beda]
    const jawab = awal + 4 * beda
    return {
      soal: `Lanjutkan deret berikut: ${deret.join(', ')}, ...`,
      pilihan: susunPilihan(rng, jawab, [jawab + beda, jawab - beda, jawab + 2, jawab - 2]),
      jawaban: jawab,
      pembahasan: `Beda antar suku tetap ${beda}. Suku berikutnya = ${deret[3]} + ${beda} = ${jawab}.`,
    }
  },
}

// ---------- pola TIU: deret geometri ----------
const polaGeometri = {
  id: 'tiu-deret-geometri',
  subtes: 'tiu',
  buat(rng) {
    const awal = bulat(rng, 1, 5)
    const rasio = pilih(rng, [2, 3])
    const deret = [awal, awal * rasio, awal * rasio ** 2, awal * rasio ** 3]
    const jawab = awal * rasio ** 4
    return {
      soal: `Lanjutkan deret berikut: ${deret.join(', ')}, ...`,
      pilihan: susunPilihan(rng, jawab, [jawab * rasio, jawab / rasio, jawab + rasio, jawab - rasio]),
      jawaban: jawab,
      pembahasan: `Setiap suku dikali ${rasio}. Suku berikutnya = ${deret[3]} x ${rasio} = ${jawab}.`,
    }
  },
}

// ---------- pola TIU: perbandingan ----------
const polaPerbandingan = {
  id: 'tiu-perbandingan',
  subtes: 'tiu',
  buat(rng) {
    const a = bulat(rng, 2, 6)
    const b = a + bulat(rng, 1, 4)
    const total = (a + b) * bulat(rng, 3, 12)
    const bagianA = (total * a) / (a + b)
    return {
      soal: `Perbandingan uang Ani dan Budi adalah ${a} : ${b}. Jika jumlah uang mereka Rp${total}.000, berapa uang Ani?`,
      pilihan: susunPilihan(rng, bagianA, [
        (total * b) / (a + b),
        bagianA + 10,
        bagianA - 10,
        total / 2,
      ]),
      jawaban: bagianA,
      pembahasan: `Jumlah bagian = ${a} + ${b} = ${a + b}. Uang Ani = ${a}/${a + b} x ${total} = ${bagianA} (ribu rupiah).`,
    }
  },
}

// ---------- pola TIU: kecepatan ----------
const polaKecepatan = {
  id: 'tiu-kecepatan',
  subtes: 'tiu',
  buat(rng) {
    const v = pilih(rng, [40, 50, 60, 70, 80])
    const t = bulat(rng, 2, 5)
    const s = v * t
    return {
      soal: `Sebuah kendaraan melaju dengan kecepatan tetap ${v} km/jam selama ${t} jam. Berapa jarak yang ditempuh?`,
      pilihan: susunPilihan(rng, s, [s + v, s - v, v + t, s / 2]),
      jawaban: s,
      pembahasan: `Jarak = kecepatan x waktu = ${v} x ${t} = ${s} km.`,
    }
  },
}

// ---------- pola SKB: kebijakan publik ----------
// Soal konsep, tidak diacak angkanya; hanya urutan pilihan yang diacak.
const polaKebijakan = {
  id: 'skb-kebijakan',
  subtes: 'skb',
  buat(rng) {
    const bank = [
      {
        soal: 'Prinsip utama good governance yang menuntut keterbukaan pemerintah terhadap informasi publik adalah ...',
        benar: 'Transparansi',
        salah: ['Akuntabilitas', 'Efisiensi', 'Sentralisasi'],
        pembahasan:
          'Transparansi berarti keterbukaan informasi. Akuntabilitas soal pertanggungjawaban, efisiensi soal penggunaan sumber daya.',
      },
      {
        soal: 'Dalam siklus kebijakan publik, tahap setelah agenda setting adalah ...',
        benar: 'Formulasi kebijakan',
        salah: ['Evaluasi kebijakan', 'Implementasi kebijakan', 'Legitimasi kebijakan'],
        pembahasan:
          'Urutan umum: agenda setting, formulasi, adopsi/legitimasi, implementasi, evaluasi.',
      },
      {
        soal: 'Asas yang menyatakan bahwa pajak harus dipungut sesuai kemampuan wajib pajak disebut ...',
        benar: 'Asas ability to pay',
        salah: ['Asas domisili', 'Asas sumber', 'Asas kebangsaan'],
        pembahasan:
          'Ability to pay menekankan kemampuan ekonomis wajib pajak; asas domisili dan sumber soal lokasi objek pajak.',
      },
    ]
    const item = pilih(rng, bank)
    return {
      soal: item.soal,
      pilihan: susunPilihanTeks(rng, item.benar, item.salah),
      jawaban: item.benar,
      pembahasan: item.pembahasan,
    }
  },
}

// ---------- pola Psikotes: penalaran logis ----------
const polaLogika = {
  id: 'psikotes-logika',
  subtes: 'psikotes',
  buat(rng) {
    const bank = [
      {
        soal: 'Semua pegawai DJBC wajib memahami ketentuan kepabeanan. Rina pegawai DJBC. Kesimpulan yang tepat adalah ...',
        benar: 'Rina wajib memahami ketentuan kepabeanan',
        salah: [
          'Rina mungkin tidak memahami ketentuan kepabeanan',
          'Semua yang memahami kepabeanan adalah pegawai DJBC',
          'Rina bukan pegawai DJBC',
        ],
        pembahasan: 'Silogisme modus ponens: semua A adalah B, Rina adalah A, maka Rina adalah B.',
      },
      {
        soal: 'Jika hari ini hujan, maka jalanan basah. Ternyata jalanan tidak basah. Kesimpulan yang tepat adalah ...',
        benar: 'Hari ini tidak hujan',
        salah: ['Hari ini hujan', 'Jalanan akan basah nanti', 'Tidak dapat disimpulkan'],
        pembahasan: 'Modus tollens: jika P maka Q, dan bukan Q, maka bukan P.',
      },
    ]
    const item = pilih(rng, bank)
    return {
      soal: item.soal,
      pilihan: susunPilihanTeks(rng, item.benar, item.salah),
      jawaban: item.benar,
      pembahasan: item.pembahasan,
    }
  },
}

// ---------- penyusun pilihan ----------
// Angka: buang duplikat & nilai negatif, acak posisi, kembalikan array angka
function susunPilihan(rng, benar, pengecoh) {
  const unik = []
  for (const n of [benar, ...pengecoh]) {
    if (n > 0 && !unik.includes(n)) unik.push(n)
  }
  while (unik.length < 4) {
    const tambahan = benar + bulat(rng, 1, 9)
    if (!unik.includes(tambahan)) unik.push(tambahan)
  }
  return acakUrutan(rng, unik.slice(0, 4))
}

// Teks: acak posisi pilihan
function susunPilihanTeks(rng, benar, salah) {
  return acakUrutan(rng, [benar, ...salah])
}

function acakUrutan(rng, arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// ---------- registri pola ----------
export const POLA = [
  polaPersen,
  polaDeret,
  polaGeometri,
  polaPerbandingan,
  polaKecepatan,
  polaKebijakan,
  polaLogika,
]

// ---------- API utama ----------
// Hasilkan satu variasi soal dari pola tertentu.
// polaId opsional; kalau kosong, dipilih acak dari pola subtes tersebut.
export function variasiSoal(subtes, { polaId, tanggal, perangkat, nomor = 0 } = {}) {
  const kandidat = POLA.filter((p) => p.subtes === subtes)
  if (kandidat.length === 0) return null

  const seed = benihHarian(`${subtes}:${nomor}`, tanggal, perangkat)
  const rng = buatRng(seed)

  const pola = polaId
    ? kandidat.find((p) => p.id === polaId) || pilih(rng, kandidat)
    : pilih(rng, kandidat)

  const hasil = pola.buat(rng)
  return {
    ...hasil,
    id: `${pola.id}-${seed}`,
    polaId: pola.id,
    subtes,
    tipe: 'variasi',
  }
}

// Hasilkan n variasi untuk satu subtes, pola dirotasi supaya beragam
export function variasiBatch(subtes, n, opsi = {}) {
  const kandidat = POLA.filter((p) => p.subtes === subtes)
  if (kandidat.length === 0) return []

  const hasil = []
  for (let i = 0; i < n; i++) {
    const pola = kandidat[i % kandidat.length]
    const soal = variasiSoal(subtes, { ...opsi, polaId: pola.id, nomor: i })
    if (soal) hasil.push(soal)
  }
  return hasil
}

// Campur soal statis dari bank dengan variasi, supaya set harian tidak monoton.
// bank: array soal statis subtes tersebut.
export function campurSoal(bank, subtes, jumlah, opsi = {}) {
  const variasi = variasiBatch(subtes, Math.ceil(jumlah / 2), opsi)
  const statis = (bank || []).slice(0, jumlah - variasi.length)
  return [...variasi, ...statis].slice(0, jumlah)
}
