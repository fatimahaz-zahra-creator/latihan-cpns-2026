import { useMemo, useState } from 'react'
import { SUBTES, tanggalHariIni } from '../lib/seed.js'
import { campurSoal } from '../lib/generator.js'
import { catatSalah, belumPernahMuncul } from '../lib/storage.js'
import { bankSoal } from '../data/index.js'

const LABEL = {
  twk: 'TWK',
  tiu: 'TIU',
  tkp: 'TKP',
  skb: 'SKB',
  psikotes: 'Psikotes',
}

const UKURAN = [10, 25, 50]

export default function Jelajah() {
  const hariIni = tanggalHariIni()
  const [subtes, setSubtes] = useState('semua')
  const [ukuran, setUkuran] = useState(10)
  const [hanyaBaru, setHanyaBaru] = useState(true)
  const [sesi, setSesi] = useState(null)
  const [indeks, setIndeks] = useState(0)
  const [jawaban, setJawaban] = useState({})
  const [selesai, setSelesai] = useState(false)

  // ---------- kumpulan soal yang tersedia ----------
  const kandidat = useMemo(() => {
    const daftarSubtes = subtes === 'semua' ? SUBTES : [subtes]
    let kumpulan = []
    for (const s of daftarSubtes) {
      const soal = bankSoal[s] || []
      kumpulan = kumpulan.concat(soal.map((q) => ({ ...q, subtes: s })))
    }
    if (hanyaBaru) kumpulan = belumPernahMuncul(kumpulan)
    return kumpulan
  }, [subtes, hanyaBaru])

  const tersedia = kandidat.length
  const bisaMulai = tersedia > 0

  function mulai() {
    const diambil = campurSoal(kandidat, subtes, Math.min(ukuran, tersedia), {
      tanggal: `${hariIni}:jelajah`,
    })
    if (diambil.length === 0) return
    setSesi(diambil)
    setIndeks(0)
    setJawaban({})
    setSelesai(false)
  }

  function pilih(pilihan) {
    const soal = sesi[indeks]
    if (jawaban[soal.id]) return
    setJawaban((j) => ({ ...j, [soal.id]: pilihan }))
    if (pilihan !== soal.jawaban) catatSalah(soal, pilihan, hariIni)
  }

  function lanjut() {
    if (indeks + 1 >= sesi.length) setSelesai(true)
    else setIndeks(indeks + 1)
  }

  function ulang() {
    setSesi(null)
    setSelesai(false)
    setJawaban({})
    setIndeks(0)
  }

  const rekap = useMemo(() => {
    if (!sesi || !selesai) return null
    let benar = 0
    for (const soal of sesi) if (jawaban[soal.id] === soal.jawaban) benar++
    return {
      benar,
      total: sesi.length,
      persen: Math.round((benar / sesi.length) * 100),
    }
  }, [sesi, selesai, jawaban])

  // ---------- layar pengaturan ----------
  if (!sesi) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-6 space-y-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Jelajah soal</h1>
          <p className="mt-1 text-sm text-slate-600">
            Bebas tanpa tekanan — streak harian tidak terpengaruh.
          </p>
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-700">Subtes</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              onClick={() => setSubtes('semua')}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                subtes === 'semua'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              Semua
            </button>
            {SUBTES.map((s) => (
              <button
                key={s}
                onClick={() => setSubtes(s)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                  subtes === s
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {LABEL[s]}
              </button>
            ))}
          </div>

          <p className="mt-5 text-sm font-medium text-slate-700">Jumlah soal</p>
          <div className="mt-2 flex gap-2">
            {UKURAN.map((n) => (
              <button
                key={n}
                onClick={() => setUkuran(n)}
                className={`rounded-lg px-4 py-1.5 text-sm font-medium ${
                  ukuran === n
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {n} soal
              </button>
            ))}
          </div>

          <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3">
            <input
              type="checkbox"
              checked={hanyaBaru}
              onChange={(e) => setHanyaBaru(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-slate-900"
            />
            <span>
              <span className="block text-sm font-medium text-slate-800">
                Hanya soal yang belum pernah muncul
              </span>
              <span className="mt-0.5 block text-xs text-slate-500">
                Melewati soal yang sudah kamu jawab di sesi mana pun.
              </span>
            </span>
          </label>

          <p className="mt-3 text-xs text-slate-500">
            Tersedia: {tersedia} soal
            {tersedia > 0 && tersedia < ukuran && ` (kurang dari ${ukuran})`}
          </p>

          <button
            onClick={mulai}
            disabled={!bisaMulai}
            className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white disabled:bg-slate-300"
          >
            {bisaMulai ? 'Mulai jelajah' : 'Tidak ada soal yang cocok'}
          </button>

          {!bisaMulai && hanyaBaru && (
            <p className="mt-2 text-xs text-amber-700">
              Semua soal di pilihan ini sudah pernah muncul. Matikan filter di atas
              untuk mengulang.
            </p>
          )}
        </section>
      </div>
    )
  }

  // ---------- layar rekap ----------
  if (selesai) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-6 space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">Rekap jelajah</h1>
          <p className="mt-3 text-4xl font-bold text-slate-900">
            {rekap.benar}
            <span className="text-lg font-medium text-slate-500">
              /{rekap.total}
            </span>
          </p>
          <p className="mt-1 text-sm text-slate-600">{rekap.persen}% benar</p>

          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-emerald-500"
              style={{ width: `${rekap.persen}%` }}
            />
          </div>

          <div className="mt-6 space-y-3">
            {sesi.map((soal, i) => {
              const dipilih = jawaban[soal.id]
              const tepat = dipilih === soal.jawaban
              return (
                <div
                  key={soal.id}
                  className={`rounded-xl border p-3 text-sm ${
                    tepat
                      ? 'border-emerald-200 bg-emerald-50'
                      : 'border-rose-200 bg-rose-50'
                  }`}
                >
                  <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                    {LABEL[soal.subtes]}
                  </p>
                  <p className="mt-1 font-medium text-slate-900">
                    {i + 1}. {soal.soal}
                  </p>
                  <p className="mt-1 text-xs text-slate-700">
                    Jawabanmu: <span className="font-semibold">{dipilih}</span>
                    {!tepat && (
                      <>
                        {' · '}Benar:{' '}
                        <span className="font-semibold">{soal.jawaban}</span>
                      </>
                    )}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{soal.pembahasan}</p>
                </div>
              )
            })}
          </div>

          <div className="mt-6 flex gap-2">
            <button
              onClick={ulang}
              className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700"
            >
              Ganti pengaturan
            </button>
            <button
              onClick={mulai}
              className="flex-1 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Jelajah lagi
            </button>
          </div>
        </section>
      </div>
    )
  }

  // ---------- layar soal ----------
  const soal = sesi[indeks]
  const dipilih = jawaban[soal.id]
  const sudah = !!dipilih
  const progres = ((indeks + 1) / sesi.length) * 100

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 space-y-4">
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>
          {LABEL[soal.subtes]} · soal {indeks + 1} dari {sesi.length}
        </span>
        <button onClick={ulang} className="text-slate-500 underline">
          Keluar
        </button>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-slate-900 transition-all"
          style={{ width: `${progres}%` }}
        />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-slate-900">{soal.soal}</p>

        <div className="mt-4 space-y-2">
          {soal.pilihan.map((p) => {
            const benar = p === soal.jawaban
            const iniDipilih = dipilih === p
            let gaya = 'border-slate-200 hover:bg-slate-50'
            if (sudah && benar) gaya = 'border-emerald-400 bg-emerald-50'
            else if (sudah && iniDipilih) gaya = 'border-rose-400 bg-rose-50'
            else if (sudah) gaya = 'border-slate-200 opacity-60'
            return (
              <button
                key={String(p)}
                disabled={sudah}
                onClick={() => pilih(p)}
                className={`w-full rounded-lg border px-3 py-2 text-left text-sm ${gaya}`}
              >
                {p}
              </button>
            )
          })}
        </div>

        {sudah && (
          <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700">
            <span className="font-semibold">Pembahasan: </span>
            {soal.pembahasan}
          </p>
        )}

        <button
          onClick={lanjut}
          disabled={!sudah}
          className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white disabled:bg-slate-300"
        >
          {indeks + 1 >= sesi.length ? 'Lihat rekap' : 'Soal berikutnya'}
        </button>
      </section>
    </div>
  )
}
