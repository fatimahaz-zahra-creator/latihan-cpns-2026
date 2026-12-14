import { useMemo, useState, useEffect, useRef } from 'react'
import { tanggalHariIni } from '../lib/seed.js'
import { campurSoal } from '../lib/generator.js'
import { catatSalah, tambahRiwayatSimulasi } from '../lib/storage.js'
import { bankSoal } from '../data/index.js'

const KOMPOSISI = [
  { subtes: 'twk', label: 'TWK', jumlah: 30 },
  { subtes: 'tiu', label: 'TIU', jumlah: 35 },
  { subtes: 'tkp', label: 'TKP', jumlah: 45 },
]

const DURASI = 100 * 60 // 100 menit dalam detik

// Ambang batas jalur umum
const AMBANG = { twk: 65, tiu: 85, tkp: 166, total: 311 }

export default function Simulasi() {
  const hariIni = tanggalHariIni()
  const [fase, setFase] = useState('siap') // 'siap' | 'jalan' | 'hasil'
  const [subtesAktif, setSubtesAktif] = useState('twk')
  const [indeksSubtes, setIndeksSubtes] = useState({ twk: 0, tiu: 0, tkp: 0 })
  const [jawaban, setJawaban] = useState({})
  const [sisa, setSisa] = useState(DURASI)
  const [hasil, setHasil] = useState(null)
  const timerRef = useRef(null)

  // ---------- set soal 110 ----------
  const setSoal = useMemo(() => {
    const hasil = {}
    for (const k of KOMPOSISI) {
      hasil[k.subtes] = campurSoal(bankSoal[k.subtes] || [], k.subtes, k.jumlah, {
        tanggal: `${hariIni}:sim`,
      })
    }
    return hasil
  }, [hariIni])

  // ---------- timer ----------
  useEffect(() => {
    if (fase !== 'jalan') return
    timerRef.current = setInterval(() => {
      setSisa((s) => {
        if (s <= 1) {
          clearInterval(timerRef.current)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [fase])

  // waktu habis -> otomatis selesai
  useEffect(() => {
    if (fase === 'jalan' && sisa === 0) selesaikan()
  }, [sisa, fase])

  function mulai() {
    setJawaban({})
    setIndeksSubtes({ twk: 0, tiu: 0, tkp: 0 })
    setSubtesAktif('twk')
    setSisa(DURASI)
    setHasil(null)
    setFase('jalan')
  }

  function pilih(pilihan) {
    const soal = daftarAktif[indeksSubtes[subtesAktif]]
    if (!soal) return
    setJawaban((j) => ({ ...j, [soal.id]: pilihan }))
  }

  function pindahSubtes(s) {
    setSubtesAktif(s)
  }

  function pindahNomor(n) {
    setIndeksSubtes((i) => ({ ...i, [subtesAktif]: n }))
  }

  function selesaikan() {
    clearInterval(timerRef.current)

    const skor = {}
    for (const k of KOMPOSISI) {
      let benar = 0
      for (const soal of setSoal[k.subtes]) {
        const dipilih = jawaban[soal.id]
        if (dipilih === soal.jawaban) benar++
        else if (dipilih && dipilih !== soal.jawaban) {
          catatSalah(soal, dipilih, hariIni)
        }
      }
      skor[k.subtes] = benar
    }
    const total = skor.twk + skor.tiu + skor.tkp
    const lulus =
      skor.twk >= AMBANG.twk &&
      skor.tiu >= AMBANG.tiu &&
      skor.tkp >= AMBANG.tkp &&
      total >= AMBANG.total

    const entri = {
      tanggal: hariIni,
      skor: { ...skor, total },
      lulus,
      durasiDetik: DURASI - sisa,
    }
    tambahRiwayatSimulasi(entri)
    setHasil(entri)
    setFase('hasil')
  }

  const daftarAktif = setSoal[subtesAktif] || []
  const nomorAktif = indeksSubtes[subtesAktif] || 0
  const soalAktif = daftarAktif[nomorAktif]

  const menit = String(Math.floor(sisa / 60)).padStart(2, '0')
  const detik = String(sisa % 60).padStart(2, '0')
  const kritis = sisa <= 300

  // ---------- layar siap ----------
  if (fase === 'siap') {
    return (
      <div className="mx-auto max-w-2xl px-4 py-6 space-y-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Simulasi CAT BKN</h1>
          <p className="mt-1 text-sm text-slate-600">
            110 soal · 100 menit · tanpa jeda antar subtes.
          </p>
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500">
                <th className="pb-2 font-medium">Subtes</th>
                <th className="pb-2 text-right font-medium">Soal</th>
                <th className="pb-2 text-right font-medium">Ambang</th>
              </tr>
            </thead>
            <tbody className="text-slate-800">
              {KOMPOSISI.map((k) => (
                <tr key={k.subtes} className="border-t border-slate-100">
                  <td className="py-2">{k.label}</td>
                  <td className="py-2 text-right">{k.jumlah}</td>
                  <td className="py-2 text-right">{AMBANG[k.subtes]}</td>
                </tr>
              ))}
              <tr className="border-t border-slate-200 font-semibold">
                <td className="py-2">Total</td>
                <td className="py-2 text-right">110</td>
                <td className="py-2 text-right">{AMBANG.total}</td>
              </tr>
            </tbody>
          </table>

          <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
            Jalur cumlaude: total kumulatif 311 dengan TIU minimal 85 — dua syarat terpisah.
          </p>

          <button
            onClick={mulai}
            className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
          >
            Mulai simulasi
          </button>
        </section>
      </div>
    )
  }

  // ---------- layar hasil ----------
  if (fase === 'hasil' && hasil) {
    const baris = [
      { label: 'TWK', nilai: hasil.skor.twk, ambang: AMBANG.twk },
      { label: 'TIU', nilai: hasil.skor.tiu, ambang: AMBANG.tiu },
      { label: 'TKP', nilai: hasil.skor.tkp, ambang: AMBANG.tkp },
    ]
    return (
      <div className="mx-auto max-w-2xl px-4 py-6 space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">Hasil simulasi</h1>

          <p
            className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
              hasil.lulus
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            {hasil.lulus ? 'Memenuhi ambang jalur umum' : 'Belum memenuhi ambang'}
          </p>

          <div className="mt-4 space-y-3">
            {baris.map((b) => {
              const persen = Math.min(100, (b.nilai / b.ambang) * 100)
              const lewat = b.nilai >= b.ambang
              return (
                <div key={b.label}>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-800">{b.label}</span>
                    <span className={lewat ? 'text-emerald-700' : 'text-rose-700'}>
                      {b.nilai} / {b.ambang}
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${
                        lewat ? 'bg-emerald-500' : 'bg-rose-400'
                      }`}
                      style={{ width: `${persen}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-5 flex items-baseline justify-between border-t border-slate-200 pt-4">
            <span className="text-sm font-medium text-slate-700">Total</span>
            <span className="text-2xl font-bold text-slate-900">
              {hasil.skor.total}
              <span className="text-sm font-medium text-slate-500">
                {' '}/ {AMBANG.total}
              </span>
            </span>
          </div>

          <p className="mt-2 text-xs text-slate-500">
            Waktu terpakai: {Math.floor(hasil.durasiDetik / 60)} menit.
          </p>

          <button
            onClick={() => setFase('siap')}
            className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
          >
            Kembali
          </button>
        </section>
      </div>
    )
  }

  // ---------- layar ujian ----------
  return (
    <div className="mx-auto max-w-5xl px-3 py-4">
      {/* header CAT */}
      <div className="flex items-center justify-between rounded-t-xl bg-slate-900 px-4 py-2 text-white">
        <div className="flex gap-1">
          {KOMPOSISI.map((k) => (
            <button
              key={k.subtes}
              onClick={() => pindahSubtes(k.subtes)}
              className={`rounded px-3 py-1 text-xs font-semibold ${
                subtesAktif === k.subtes
                  ? 'bg-white text-slate-900'
                  : 'bg-slate-700 text-slate-200'
              }`}
            >
              {k.label}
            </button>
          ))}
        </div>
        <div
          className={`rounded px-3 py-1 font-mono text-sm font-bold ${
            kritis ? 'bg-rose-600' : 'bg-slate-700'
          }`}
        >
          {menit}:{detik}
        </div>
      </div>

      <div className="grid gap-3 rounded-b-xl border border-slate-200 bg-white p-3 lg:grid-cols-[1fr_180px]">
        {/* soal */}
        <div>
          <p className="text-xs text-slate-500">
            Soal {nomorAktif + 1} dari {daftarAktif.length}
          </p>
          <p className="mt-2 text-sm font-medium text-slate-900">{soalAktif?.soal}</p>

          <div className="mt-4 space-y-2">
            {(soalAktif?.pilihan || []).map((p) => {
              const dipilih = jawaban[soalAktif.id] === p
              return (
                <button
                  key={String(p)}
                  onClick={() => pilih(p)}
                  className={`w-full rounded-lg border px-3 py-2 text-left text-sm ${
                    dipilih
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {p}
                </button>
              )
            })}
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => pindahNomor(Math.max(0, nomorAktif - 1))}
              disabled={nomorAktif === 0}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-40"
            >
              Sebelumnya
            </button>
            <button
              onClick={() =>
                pindahNomor(Math.min(daftarAktif.length - 1, nomorAktif + 1))
              }
              disabled={nomorAktif >= daftarAktif.length - 1}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
            >
              Berikutnya
            </button>
            <button
              onClick={selesaikan}
              className="ml-auto rounded-lg border border-rose-300 px-4 py-2 text-sm font-medium text-rose-700"
            >
              Selesai
            </button>
          </div>
        </div>

        {/* navigasi nomor */}
        <aside className="border-t border-slate-200 pt-3 lg:border-l lg:border-t-0 lg:pl-3 lg:pt-0">
          <p className="text-xs font-medium text-slate-500">Navigasi</p>
          <div className="mt-2 grid grid-cols-8 gap-1 lg:grid-cols-5">
            {daftarAktif.map((s, i) => {
              const dijawab = !!jawaban[s.id]
              const aktif = i === nomorAktif
              return (
                <button
                  key={s.id}
                  onClick={() => pindahNomor(i)}
                  className={`h-7 rounded text-xs font-medium ${
                    aktif
                      ? 'bg-slate-900 text-white'
                      : dijawab
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {i + 1}
                </button>
              )
            })}
          </div>
          <p className="mt-3 text-[11px] text-slate-500">
            Terjawab: {daftarAktif.filter((s) => jawaban[s.id]).length}/
            {daftarAktif.length}
          </p>
        </aside>
      </div>
    </div>
  )
}
