import { useMemo, useState, useEffect } from 'react'
import { SUBTES, setSoalHarian, tanggalHariIni } from '../lib/seed.js'
import {
  muatStreak,
  simpanStreak,
  stateAwal,
  centang,
  ringkasan,
  bisaFreeze,
  pakaiFreeze,
} from '../lib/streak.js'
import { catatSalah, tandaiMuncul } from '../lib/storage.js'
import { programKebugaran } from '../data/kebugaran.js'
import { BANK as bankSoal } from '../data/index.js'

const LABEL = {
  twk: 'TWK',
  tiu: 'TIU',
  tkp: 'TKP',
  skb: 'SKB',
  psikotes: 'Psikotes',
}

// Ambil teks opsi & kunci dari soal bank (opsi/kunci) maupun generator (pilihan/jawaban)
function opsiSoal(soal) {
  return soal.opsi || soal.pilihan || []
}

function kunciSoal(soal) {
  return soal.kunci ?? soal.jawaban
}

function idSoal(soal, subtes, i) {
  return soal.id ?? soal.idSoal ?? `${subtes}-${i}`
}

export default function HariIni() {
  const hariIni = tanggalHariIni()
  const [streak, setStreak] = useState(() => muatStreak() || stateAwal(hariIni))
  const [aktif, setAktif] = useState('twk')
  const [jawaban, setJawaban] = useState({}) // { soalId: opsi }
  const [pesan, setPesan] = useState(null)

  const setHarian = useMemo(() => setSoalHarian(bankSoal, hariIni), [hariIni])

  // Tandai tiap soal satu per satu (storage menerima satu id string)
  useEffect(() => {
    SUBTES.forEach((s) => {
      ;(setHarian[s] || []).forEach((soal, i) => {
        tandaiMuncul(idSoal(soal, s, i))
      })
    })
  }, [setHarian])

  const ringkas = ringkasan(streak, hariIni)
  const catatan = streak.hari?.[hariIni] || {}

  function simpan(state) {
    setStreak(state)
    simpanStreak(state)
  }

  function pilihJawaban(soal, subtes, i, pilihan) {
    const id = idSoal(soal, subtes, i)
    if (jawaban[id]) return // sudah dijawab, tidak bisa diubah
    setJawaban((j) => ({ ...j, [id]: pilihan }))
    if (pilihan !== kunciSoal(soal)) {
      catatSalah(soal, pilihan)
    }
  }

  function selesaikanSubtes(subtes) {
    const soalSubtes = setHarian[subtes] || []
    const semuaDijawab = soalSubtes.every((s, i) => jawaban[idSoal(s, subtes, i)])
    if (!semuaDijawab) {
      setPesan(`Jawab ketiga soal ${LABEL[subtes]} dulu ya.`)
      return
    }
    simpan(centang(streak, subtes, hariIni))
    setPesan(`${LABEL[subtes]} selesai.`)
    const berikut = SUBTES[SUBTES.indexOf(subtes) + 1]
    if (berikut) setAktif(berikut)
  }

  function centangKebugaran() {
    simpan(centang(streak, 'kebugaran', hariIni))
  }

  function gunakanFreeze() {
    if (!bisaFreeze(streak, hariIni)) {
      setPesan('Freeze minggu ini sudah habis.')
      return
    }
    simpan(pakaiFreeze(streak, hariIni))
    setPesan('Freeze dipakai untuk hari ini.')
  }

  const minggu = ringkas.mingguKe
  const latihan = minggu ? programKebugaran[minggu - 1] : null

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 space-y-6">
      {/* ---------- kartu streak ---------- */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Streak saat ini</p>
            <p className="text-3xl font-bold text-slate-900">
              {ringkas.streakSaatIni}
              <span className="ml-1 text-base font-medium text-slate-500">hari</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500">Terpanjang</p>
            <p className="text-xl font-semibold text-slate-700">
              {ringkas.streakTerpanjang} hari
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-5 gap-2">
          {SUBTES.map((s) => (
            <div
              key={s}
              className={`rounded-lg px-2 py-2 text-center text-xs font-medium ${
                catatan[s]
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {LABEL[s]}
              <div className="mt-1 text-[10px]">
                {catatan[s] ? 'selesai' : 'belum'}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={!!catatan.kebugaran}
              onChange={centangKebugaran}
              className="h-4 w-4"
            />
            Tantangan kebugaran selesai
          </label>
          <span className="text-xs text-slate-500">
            {ringkas.subtesSelesai}/{ringkas.subtesTotal} subtes
          </span>
        </div>

        {ringkas.hariIniLengkap ? (
          <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
            Hari ini lengkap. Streak menyala.
          </p>
        ) : ringkas.hariBebas ? (
          <p className="mt-3 rounded-lg bg-sky-50 px-3 py-2 text-sm text-sky-800">
            Minggu {minggu} masih fase bebas — streak tidak akan putus.
          </p>
        ) : (
          <div className="mt-3 flex items-center justify-between rounded-lg bg-amber-50 px-3 py-2">
            <p className="text-sm text-amber-800">
              Belum lengkap. Sisa {ringkas.subtesTotal - ringkas.subtesSelesai} subtes
              {!catatan.kebugaran && ' + kebugaran'}.
            </p>
            {bisaFreeze(streak, hariIni) && (
              <button
                onClick={gunakanFreeze}
                className="rounded-lg border border-amber-300 px-3 py-1 text-xs font-medium text-amber-900 hover:bg-amber-100"
              >
                Pakai freeze
              </button>
            )}
          </div>
        )}

        <p className="mt-2 text-xs text-slate-500">
          Freeze minggu ini: {ringkas.freezeTersisaMingguIni} tersisa
        </p>
      </section>

      {/* ---------- tantangan kebugaran ---------- */}
      {latihan && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-baseline justify-between">
            <h2 className="font-semibold text-slate-900">
              Kebugaran · Minggu {minggu}
            </h2>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
              fase {latihan.fase}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-700">{latihan.hariIni}</p>
          {latihan.catatan && (
            <p className="mt-1 text-xs text-slate-500">{latihan.catatan}</p>
          )}
        </section>
      )}

      {/* ---------- soal harian ---------- */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {SUBTES.map((s) => (
            <button
              key={s}
              onClick={() => setAktif(s)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                aktif === s
                  ? 'bg-slate-900 text-white'
                  : catatan[s]
                  ? 'bg-emerald-50 text-emerald-800'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {LABEL[s]}
              {catatan[s] && ' ✓'}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-4">
          {(setHarian[aktif] || []).map((soal, i) => {
            const id = idSoal(soal, aktif, i)
            const dipilih = jawaban[id]
            const sudah = !!dipilih
            const kunci = kunciSoal(soal)
            return (
              <div key={id} className="rounded-xl border border-slate-200 p-4">
                <p className="text-sm font-medium text-slate-900">
                  {i + 1}. {soal.soal}
                </p>
                <div className="mt-3 space-y-2">
                  {opsiSoal(soal).map((p) => {
                    const benar = p === kunci
                    const iniDipilih = dipilih === p
                    let gaya = 'border-slate-200 hover:bg-slate-50'
                    if (sudah && benar) gaya = 'border-emerald-400 bg-emerald-50'
                    else if (sudah && iniDipilih) gaya = 'border-rose-400 bg-rose-50'
                    else if (sudah) gaya = 'border-slate-200 opacity-60'
                    return (
                      <button
                        key={String(p)}
                        disabled={sudah}
                        onClick={() => pilihJawaban(soal, aktif, i, p)}
                        className={`w-full rounded-lg border px-3 py-2 text-left text-sm ${gaya}`}
                      >
                        {p}
                      </button>
                    )
                  })}
                </div>
                {sudah && (
                  <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700">
                    <span className="font-semibold">Pembahasan: </span>
                    {soal.pembahasan}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        <button
          onClick={() => selesaikanSubtes(aktif)}
          disabled={!!catatan[aktif]}
          className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white disabled:bg-slate-300"
        >
          {catatan[aktif] ? `${LABEL[aktif]} sudah selesai` : `Selesaikan ${LABEL[aktif]}`}
        </button>
      </section>

      {pesan && (
        <p className="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white">{pesan}</p>
      )}
    </div>
  )
}
