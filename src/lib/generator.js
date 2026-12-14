import { acakDariBenih } from './seed.js'

// ---------- utilitas ----------
const pilih = (acak, arr) => arr[Math.floor(acak() * arr.length)]
const antara = (acak, min, max) => min + Math.floor(acak() * (max - min + 1))

function kocok(acak, arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(acak() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const HURUF = ['A', 'B', 'C', 'D', 'E']

// Menyusun ulang pilihan agar jawaban benar tidak selalu di posisi yang sama,
// lalu mengembalikan kunci jawaban yang baru.
function susunPilihan(acak, benar, pengecoh) {
  const semua = kocok(acak, [benar, ...pengecoh])
  const idx = semua.indexOf(benar)
  return { pilihan: semua, jawaban: HURUF[idx] }
}

// ---------- POLA: deret angka (TIU numerik) ----------
const POLA_DERET = [
  {
    nama: 'aritmetika',
    buat(acak) {
      const awal = antara(acak, 2, 12)
      const beda = antara(acak, 2, 9)
      const deret = [0, 1, 2, 3, 4, 5].map((i) => awal + i * beda)
      const jawab = awal + 6 * beda
      const pengecoh = [jawab - beda, jawab + beda, jawab + 2, jawab - 2]
      return {
        deret: deret.join(', ') + ', ...',
        benar: String(jawab),
        pengecoh: pengecoh.map(String),
        pembahasan: `Beda antar suku tetap ${beda}. Suku berikutnya = ${deret[5]} + ${beda} = ${jawab}.`,
      }
    },
  },
  {
    nama: 'geometri',
    buat(acak) {
      const awal = antara(acak, 1, 4)
      const rasio = antara(acak, 2, 3)
      const deret = [0, 1, 2, 3, 4].map((i) => awal * rasio ** i)
      const jawab = awal * rasio ** 5
      const pengecoh = [jawab / rasio, jawab + rasio, jawab - awal, jawab * 2]
      return {
        deret: deret.join(', ') + ', ...',
        benar: String(jawab),
        pengecoh: pengecoh.map((n) => String(Math.round(n))),
        pembahasan: `Rasio tetap ${rasio}. Suku berikutnya = ${deret[4]} × ${rasio} = ${jawab}.`,
      }
    },
  },
  {
    nama: 'kuadrat',
    buat(acak) {
      const mulai = antara(acak, 1, 4)
      const deret = [0, 1, 2, 3, 4].map((i) => (mulai + i) ** 2)
      const jawab = (mulai + 5) ** 2
      const pengecoh = [jawab - 1, jawab + 1, (mulai + 4) ** 2, jawab + mulai]
      return {
        deret: deret.join(', ') + ', ...',
        benar: String(jawab),
        pengecoh: pengecoh.map(String),
        pembahasan: `Deret ini kuadrat bilangan berurutan: ${mulai}², ${mulai + 1}², dst. Suku berikutnya = ${mulai + 5}² = ${jawab}.`,
      }
    },
  },
  {
    nama: 'fibonacci',
    buat(acak) {
      const a = antara(acak, 1, 4)
      const b = antara(acak, 2, 6)
      const deret = [a, b]
      while (deret.length < 6) deret.push(deret.at(-1) + deret.at(-2))
      const jawab = deret.at(-1) + deret.at(-2)
      const pengecoh = [jawab - 1, jawab + 1, jawab + deret.at(-2), jawab - deret.at(-2)]
      return {
        deret: deret.join(', ') + ', ...',
        benar: String(jawab),
        pengecoh: pengecoh.map(String),
        pembahasan: `Setiap suku adalah jumlah dua suku sebelumnya. ${deret.at(-2)} + ${deret.at(-1)} = ${jawab}.`,
      }
    },
  },
]

// ---------- POLA: persentase (TIU numerik) ----------
const POLA_PERSEN = [
  {
    nama: 'diskon',
    buat(acak) {
      const harga = antara(acak, 4, 20) * 25000
      const diskon = pilih(acak, [10, 15, 20, 25])
      const bayar = harga - (harga * diskon) / 100
      const pengecoh = [
        harga - (harga * diskon) / 100 + 5000,
        harga - (harga * (diskon + 5)) / 100,
        harga,
        harga - (harga * diskon) / 100 - 5000,
      ]
      return {
        soal: `Sebuah barang berharga Rp${harga.toLocaleString('id-ID')} diberi diskon ${diskon}%. Berapa rupiah yang harus dibayar?`,
        benar: `Rp${bayar.toLocaleString('id-ID')}`,
        pengecoh: pengecoh.map((n) => `Rp${Math.round(n).toLocaleString('id-ID')}`),
        pembahasan: `Diskon = ${diskon}% × Rp${harga.toLocaleString('id-ID')} = Rp${((harga * diskon) / 100).toLocaleString('id-ID')}. Harga bayar = Rp${harga.toLocaleString('id-ID')} − Rp${((harga * diskon) / 100).toLocaleString('id-ID')} = Rp${bayar.toLocaleString('id-ID')}.`,
      }
    },
  },
  {
    nama: 'kenaikan',
    buat(acak) {
      const awal = antara(acak, 2, 12) * 50000
      const naik = pilih(acak, [10, 20, 25, 40])
      const akhir = awal + (awal * naik) / 100
      const pengecoh = [awal + (awal * (naik + 10)) / 100, awal, akhir - 10000, akhir + 10000]
      return {
        soal: `Gaji Rp${awal.toLocaleString('id-ID')} naik ${naik}%. Berapa gaji setelah kenaikan?`,
        benar: `Rp${akhir.toLocaleString('id-ID')}`,
        pengecoh: pengecoh.map((n) => `Rp${Math.round(n).toLocaleString('id-ID')}`),
        pembahasan: `Kenaikan = ${naik}% × Rp${awal.toLocaleString('id-ID')} = Rp${((awal * naik) / 100).toLocaleString('id-ID')}. Gaji baru = Rp${awal.toLocaleString('id-ID')} + Rp${((awal * naik) / 100).toLocaleString('id-ID')} = Rp${akhir.toLocaleString('id-ID')}.`,
      }
    },
  },
]

// ---------- POLA: perbandingan (TIU numerik) ----------
function polaPerbandingan(acak) {
  const k = antara(acak, 2, 5)
  const a = antara(acak, 2, 9)
  const b = a * k
  const total = a + b
  const pengecoh = [total - a, total + a, total * k, total - 1]
  return {
    soal: `Perbandingan uang Ani dan Budi adalah ${a} : ${b}. Jika jumlah uang mereka Rp${(total * 10000).toLocaleString('id-ID')}, berapa uang Ani?`,
    benar: `Rp${(a * 10000).toLocaleString('id-ID')}`,
    pengecoh: pengecoh.map((n) => `Rp${(n * 10000).toLocaleString('id-ID')}`),
    pembahasan: `Jumlah bagian = ${a} + ${b} = ${total}. Uang Ani = (${a}/${total}) × Rp${(total * 10000).toLocaleString('id-ID')} = Rp${(a * 10000).toLocaleString('id-ID')}.`,
  }
}

// ---------- POLA: silogisme (TIU verbal) ----------
const POLA_SILOGISME = [
  {
    nama: 'modus ponens',
    buat(acak) {
      const subjek = pilih(acak, ['Pegawai', 'Mahasiswa', 'Petani', 'Nelayan'])
      const sifatA = pilih(acak, ['rajin', 'disiplin', 'teliti', 'jujur'])
      const sifatB = pilih(acak, ['naik jabatan', 'lulus cepat', 'panen melimpah', 'dapat bonus'])
      return {
        soal: `Semua ${subjek.toLowerCase()} yang ${sifatA} akan ${sifatB}. Andi adalah ${subjek.toLowerCase()} yang ${sifatA}. Kesimpulan yang tepat adalah...`,
        benar: `Andi akan ${sifatB}`,
        pengecoh: [
          `Andi tidak akan ${sifatB}`,
          `Semua yang ${sifatB} adalah ${subjek.toLowerCase()}`,
          `Andi mungkin akan ${sifatB}`,
          `Tidak dapat disimpulkan`,
        ],
        pembahasan: `Premis umum berlaku untuk semua ${subjek.toLowerCase()} yang ${sifatA}, dan Andi memenuhi syarat itu. Jadi kesimpulannya pasti: Andi akan ${sifatB}.`,
      }
    },
  },
  {
    nama: 'modus tollens',
    buat(acak) {
      const syarat = pilih(acak, ['lulus seleksi', 'membayar iuran', 'hadir rapat', 'mengumpulkan berkas'])
      const akibat = pilih(acak, ['dapat mengikuti tes', 'terdaftar sebagai anggota', 'berhak memberi suara', 'dapat ikut seleksi'])
      return {
        soal: `Jika ${syarat}, maka ${akibat}. Rina tidak ${akibat}. Kesimpulan yang tepat adalah...`,
        benar: `Rina tidak ${syarat}`,
        pengecoh: [
          `Rina ${syarat}`,
          `Rina mungkin ${syarat}`,
          `Rina tidak ${syarat} atau tidak ${akibat}`,
          `Tidak dapat disimpulkan`,
        ],
        pembahasan: `Ini modus tollens: jika P maka Q, dan Q tidak terjadi, maka P juga tidak terjadi. Jadi Rina tidak ${syarat}.`,
      }
    },
  },
]

// ---------- POLA: antonim / sinonim (TIU verbal) ----------
const PASANGAN_KATA = [
  ['abstrak', 'konkret'],
  ['gagal', 'berhasil'],
  ['hemat', 'boros'],
  ['ramai', 'sepi'],
  ['kuat', 'lemah'],
  ['tinggi', 'rendah'],
  ['awal', 'akhir'],
  ['asli', 'palsu'],
  ['longgar', 'ketat'],
  ['sempit', 'luas'],
]

function polaAntonim(acak) {
  const [a, b] = pilih(acak, PASANGAN_KATA)
  const lain = kocok(acak, PASANGAN_KATA.filter((p) => p[0] !== a)).slice(0, 3)
  return {
    soal: `Antonim dari kata "${a}" adalah...`,
    benar: b,
    pengecoh: lain.map((p) => p[0]),
    pembahasan: `"${a}" berlawanan makna dengan "${b}".`,
  }
}

// ---------- POLA: TWK Pancasila ----------
const POLA_TWK = [
  {
    nama: 'sila',
    buat(acak) {
      const kasus = pilih(acak, [
        { perilaku: 'musyawarah memilih ketua RT', sila: 'keempat', lambang: 'kepala banteng' },
        { perilaku: 'menghormati teman yang berbeda agama', sila: 'pertama', lambang: 'bintang' },
        { perilaku: 'gotong royong membersihkan selokan', sila: 'ketiga', lambang: 'pohon beringin' },
        { perilaku: 'menolong korban bencana tanpa membedakan suku', sila: 'kedua', lambang: 'rantai' },
        { perilaku: 'menjaga keseimbangan hak dan kewajiban', sila: 'kelima', lambang: 'padi dan kapas' },
      ])
      const lain = kocok(
        acak,
        ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima'].filter((s) => s !== kasus.sila)
      ).slice(0, 4)
      return {
        soal: `Perilaku "${kasus.perilaku}" mencerminkan pengamalan Pancasila sila ke-...`,
        benar: kasus.sila,
        pengecoh: lain,
        pembahasan: `Perilaku itu sesuai sila ${kasus.sila}, yang dilambangkan ${kasus.lambang}.`,
      }
    },
  },
]

// ---------- POLA: TKP pelayanan publik ----------
const POLA_TKP = [
  {
    nama: 'antrean',
    buat(acak) {
      const situasi = pilih(acak, [
        'Antrean layanan di kantor sangat panjang dan beberapa wajib pajak mulai mengeluh.',
        'Sistem komputer di loket tiba-tiba mati saat masih banyak pemohon menunggu.',
        'Seorang pemohon marah karena berkasnya dinyatakan tidak lengkap untuk kedua kalinya.',
      ])
      return {
        soal: situasi + ' Sikap Anda sebagai petugas adalah...',
        opsi: [
          { teks: 'Menjelaskan kondisi dengan tenang, memberi estimasi waktu, dan menawarkan alternatif layanan yang bisa dilakukan sekarang.', skor: 5 },
          { teks: 'Meminta pemohon bersabar tanpa penjelasan tambahan dan melanjutkan pekerjaan sesuai prosedur.', skor: 3 },
          { teks: 'Menelepon atasan untuk meminta keputusan sambil membiarkan antrean menunggu.', skor: 2 },
          { teks: 'Menutup loket sementara sampai kondisi membaik.', skor: 1 },
          { teks: 'Mengalihkan pemohon ke loket lain meski tidak ada kewenangan di sana.', skor: 2 },
        ],
        pembahasan:
          'Dalam pelayanan publik, skor tertinggi diberikan pada respons yang tetap mengutamakan kepastian dan kenyamanan pemohon: memberi informasi jelas, estimasi, dan solusi yang masih dalam kewenangan.',
      }
    },
  },
]

// ---------- POLA: SKB kebijakan publik ----------
const POLA_SKB = [
  {
    nama: 'siklus kebijakan',
    buat(acak) {
      const tahap = pilih(acak, [
        { tanya: 'penyusunan agenda', lanjut: 'formulasi kebijakan', sebelum: 'identifikasi masalah' },
        { tanya: 'implementasi', lanjut: 'evaluasi', sebelum: 'adopsi kebijakan' },
        { tanya: 'evaluasi', lanjut: 'revisi atau penghentian kebijakan', sebelum: 'implementasi' },
      ])
      return {
        soal: `Dalam siklus kebijakan publik, tahap yang langsung mengikuti tahap ${tahap.tanya} adalah...`,
        benar: tahap.lanjut,
        pengecoh: [tahap.sebelum, 'identifikasi masalah', 'penganggaran', 'pengawasan'],
        pembahasan: `Siklus kebijakan berjalan berurutan: identifikasi masalah → penyusunan agenda → formulasi → adopsi → implementasi → evaluasi. Setelah ${tahap.tanya} adalah ${tahap.lanjut}.`,
      }
    },
  },
]

// ---------- POLA: psikotes deret huruf ----------
function polaDeretHuruf(acak) {
  const lompat = antara(acak, 2, 4)
  const mulai = antara(acak, 0, 6)
  const abjad = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const deret = [0, 1, 2, 3, 4].map((i) => abjad[mulai + i * lompat])
  const jawab = abjad[mulai + 5 * lompat]
  const pengecoh = kocok(acak, abjad.split('').filter((h) => h !== jawab)).slice(0, 4)
  return {
    soal: `Lanjutkan deret huruf berikut: ${deret.join(', ')}, ...`,
    benar: jawab,
    pengecoh,
    pembahasan: `Setiap huruf melompat ${lompat} posisi dalam abjad. Setelah ${deret[4]} adalah ${jawab}.`,
  }
}

// ---------- katalog pola per subtes ----------
const KATALOG = {
  twk: POLA_TWK,
  tiu: [
    ...POLA_DERET.map((p) => ({ nama: `deret-${p.nama}`, buat: p.buat })),
    ...POLA_PERSEN.map((p) => ({ nama: `persen-${p.nama}`, buat: p.buat })),
    { nama: 'perbandingan', buat: polaPerbandingan },
    ...POLA_SILOGISME.map((p) => ({ nama: `silogisme-${p.nama}`, buat: p.buat })),
    { nama: 'antonim', buat: polaAntonim },
  ],
  tkp: POLA_TKP,
  skb: POLA_SKB,
  psikotes: [{ nama: 'deret-huruf', buat: polaDeretHuruf }],
}

// ---------- API utama ----------
// Menghasilkan satu soal baru dari pola yang cocok dengan subtes.
// `benih` membuat hasilnya deterministik: benih sama → soal sama.
export function buatSoal(subtes, benih, nomor = 0) {
  const daftar = KATALOG[subtes]
  if (!daftar || daftar.length === 0) return null

  const acak = acakDariBenih(`${benih}|${subtes}|${nomor}`)
  const pola = pilih(acak, daftar)
  const hasil = pola.buat(acak)

  const id = `gen-${subtes}-${pola.nama}-${nomor}-${Math.floor(acak() * 1e6)}`

  // TKP tidak punya satu jawaban benar: pilihan membawa skor masing-masing
  if (subtes === 'tkp') {
    const opsi = kocok(acak, hasil.opsi)
    return {
      id,
      subtes,
      soal: hasil.soal,
      pilihan: opsi.map((o) => o.teks),
      skor: opsi.map((o) => o.skor),
      jawaban: null,
      pembahasan: hasil.pembahasan,
      sumber: 'generator',
    }
  }

  const { pilihan, jawaban } = susunPilihan(acak, hasil.benar, hasil.pengecoh)
  return {
    id,
    subtes,
    soal: hasil.soal || hasil.deret,
    pilihan,
    jawaban,
    pembahasan: hasil.pembahasan,
    sumber: 'generator',
  }
}

// Membuat beberapa soal sekaligus, dipakai seed.js untuk melengkapi
// kuota harian ketika bank soal statis tidak cukup.
export function buatBanyakSoal(subtes, jumlah, benih, mulaiNomor = 0) {
  const hasil = []
  for (let i = 0; i < jumlah; i++) {
    const q = buatSoal(subtes, benih, mulaiNomor + i)
    if (q) hasil.push(q)
  }
  return hasil
}

export function polaTersedia(subtes) {
  return (KATALOG[subtes] || []).map((p) => p.nama)
}
