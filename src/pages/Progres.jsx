import { useMemo, useState } from 'react'
import { SUBTES, tanggalHariIni } from '../lib/seed.js'
import { bacaRiwayat, bacaRiwayatSimulasi, bacaSoalSalah } from '../lib/storage.js'

const LABEL = {
  twk: 'TWK',
  tiu: 'TIU',
  tkp: 'TKP',
  skb: 'SKB',
  psikotes: 'Psikotes',
}

const AMBANG = { twk: 65, tiu: 85, tkp: 166 }

// ---------- grafik garis sederhana tanpa dependensi ----------
function Kurva({ data, warna = '#0f172a', tinggi = 120 }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-[120px] items-center justify-center rounded-lg bg-slate-50 text-xs text-slate-400">
        Belum ada data
      </div>
    )
  }
  const W = 300
  const H = tinggi
  const pad = 6
  const maks = Math.max(...data.map((d) => d.nilai), 100)
  const xs = (i) =>
    data.length === 1 ? W / 2 : pad + (i * (W - pad * 2)) / (data.length - 1)
  const ys = (v) => H - pad - (v / maks) * (H - pad * 2)

  const titik = data.map((d, i) => `${xs(i)},${ys(d.nilai)}`).join(' ')

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img">
      <polyline
        points={titik}
        fill="none"
        stroke={warna}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {data.map((d, i) => (
        <circle key={i} cx={xs(i)} cy={ys(d.nilai)} r="2.5" fill={warna} />
      ))}
    </svg>
  )
}

export default function Progres() {
  const hariIni = tanggalHariIni()
  const [tab, setTab] = useState('kurva')

  const riwayat = useMemo(() => bacaRiwayat() || [], [])
  const simulasi = useMemo(() => bacaRiwayatSimulasi() || [], [])
  const soalSalah = useMemo(() => bacaSoalSalah() || [], [])

  // ---------- data kurva per subtes ----------
  const kurva = useMemo(() => {
    const hasil = {}
    for (const s of SUBTES) {
      hasil[s] = riwayat
        .filter((r) => r.subtes === s && typeof r.persen === 'number')
        .slice(-20)
        .map((r) => ({ tanggal: r.tanggal, nilai: r.persen }))
    }
    return hasil
  }, [riwayat])

  // ---------- agregat per subtes ----------
  const agregat = useMemo(() => {
    const hasil = {}
    for (const s of SUBTES) {
      const baris = riwayat.filter((r) => r.subtes === s)
      const total = baris.reduce((a, r) => a + (r.benar || 0), 0)
      const soal = baris.reduce((a, r) => a + (r.total || 0), 0)
      const persen = soal > 0 ? Math.round((total / soal) * 100) : 0
      const terakhir = baris.length ? baris[baris.length - 1].persen : null
      hasil[s] = { persen, terakhir, sesi: baris.length }
    }
    return hasil
  }, [riwayat])

  // ---------- rekomendasi perbaikan ----------
  const rekomendasi = useMemo(() => {
    const daftar = SUBTES.map((s) => ({
      subtes: s,
      label: LABEL[s],
      persen: agregat[s].persen,
      sesi: agregat[s].sesi,
    }))
      .filter((d) => d.sesi > 0)
      .sort((a, b) => a.persen - b.persen)
      .slice(0, 3)

    return daftar.map((d) => {
      let saran = ''
      if (d.persen < 50) {
        saran = `Fondasi ${d.label} masih lemah. Mulai dari Jelajah 10 soal per sesi, baca pembahasan sampai paham polanya, baru naik ke 25.`
      } else if (d.persen < 70) {
        saran = `Sudah ada dasar ${d.label}. Fokus ke soal yang salah di bank soal salah, lalu ulangi Latihan ${d.label} 20 soal untuk mengunci pola.`
      } else if (d.persen < 85) {
        saran = `${d.label} sudah cukup kuat. Pertahankan dengan Latihan 10 soal tiap dua hari, dan kejar sisa kesalahan yang berulang.`
      } else {
        saran = `${d.label} sudah di atas 85%. Jaga ritme saja, dan alihkan energi ke subtes lain yang lebih lemah.`
      }
      return { ...d, saran }
    })
  }, [agregat])

  // ---------- ringkasan simulasi ----------
  const simulasiTerakhir = simulasi.length
    ? simulasi[simulasi.length - 1]
    : null
  const trenSimulasi = simulasi.slice(-10).map((s) => ({
    tanggal: s.tanggal,
    nilai: s.skor?.total ?? 0,
  }))

  const totalSesi = riwayat.length + simulasi.length
  const akurasiGlobal = useMemo(() => {
    const benar = riwayat.reduce((a, r) => a + (r.benar || 0), 0)
    const soal = riwayat.reduce((a, r) => a + (r.total || 0), 0)
    return soal > 0 ? Math.round((benar / soal) * 100) : 0
  }, [riwayat])

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 space-y-5">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Progres</h1>
        <p className="mt-1 text-sm text-slate-600">
          {totalSesi} sesi tercatat · akurasi latihan {akurasiGlobal}%
        </p>
      </div>

      {/* tab */}
      <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
        {[
          ['kurva', 'Kurva'],
          ['saran', 'Rekomendasi'],
          ['salah', `Soal salah (${soalSalah.length})`],
        ].map(([k, t]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              tab === k ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* ---------- KURVA ---------- */}
      {tab === 'kurva' && (
        <div className="space-y-4">
          {SUBTES.map((s) => (
            <section
              key={s}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-semibold text-slate-800">
                  {LABEL[s]}
                </p>
                <p className="text-xs text-slate-500">
                  {agregat[s].sesi} sesi · rata-rata {agregat[s].persen}%
                </p>
              </div>
              <Kurva data={kurva[s]} />
            </section>
          ))}

          {simulasi.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-semibold text-slate-800">
                  Skor simulasi
                </p>
                <p className="text-xs text-slate-500">
                  {simulasi.length} kali · terakhir{' '}
                  {simulasiTerakhir?.skor?.total ?? 0}
                </p>
              </div>
              <Kurva data={trenSimulasi} warna="#059669" />
              <p className="mt-1 text-xs text-slate-500">
                Ambang jalur umum: total 311.
              </p>
            </section>
          )}
        </div>
      )}

      {/* ---------- REKOMENDASI ---------- */}
      {tab === 'saran' && (
        <div className="space-y-3">
          {rekomendasi.length === 0 && (
            <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-500 shadow-sm">
              Belum ada data latihan. Kerjakan beberapa sesi dulu di Hari Ini atau
              Latihan, lalu rekomendasi akan muncul di sini.
            </p>
          )}
          {rekomendasi.map((r, i) => (
            <section
              key={r.subtes}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-800">
                  {i + 1}. {r.label}
                </p>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                    r.persen < 50
                      ? 'bg-rose-100 text-rose-700'
                      : r.persen < 70
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-emerald-100 text-emerald-700'
                  }`}
                >
                  {r.persen}%
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-slate-900"
                  style={{ width: `${r.persen}%` }}
                />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {r.saran}
              </p>
            </section>
          ))}

          {/* posisi terhadap ambang, hanya untuk TWK/TIU/TKP */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold text-slate-800">
              Jarak ke ambang jalur cumlaude
            </p>
            <table className="mt-2 w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-500">
                  <th className="pb-1 font-medium">Subtes</th>
                  <th className="pb-1 text-right font-medium">Rata-rata</th>
                  <th className="pb-1 text-right font-medium">Ambang</th>
                  <th className="pb-1 text-right font-medium">Selisih</th>
                </tr>
              </thead>
              <tbody>
                {['twk', 'tiu', 'tkp'].map((s) => {
                  const nilai = agregat[s].persen
                  const selisih = nilai - AMBANG[s]
                  return (
                    <tr key={s} className="border-t border-slate-100">
                      <td className="py-1.5">{LABEL[s]}</td>
                      <td className="py-1.5 text-right">{nilai}%</td>
                      <td className="py-1.5 text-right">{AMBANG[s]}%</td>
                      <td
                        className={`py-1.5 text-right font-semibold ${
                          selisih >= 0 ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {selisih >= 0 ? '+' : ''}
                        {selisih}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
              Ambang di sini dinyatakan sebagai persentase agar bisa dibandingkan
              dengan latihan. Skor resmi memakai jumlah benar, bukan persen.
            </p>
          </section>
        </div>
      )}

      {/* ---------- SOAL SALAH ---------- */}
      {tab === 'salah' && (
        <div className="space-y-3">
          {soalSalah.length === 0 && (
            <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-500 shadow-sm">
              Belum ada soal salah yang tercatat. Bagus.
            </p>
          )}
          {soalSalah.map((s, i) => (
            <section
              key={s.id || i}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                  {LABEL[s.subtes] || s.subtes}
                </span>
                <span className="text-[11px] text-slate-400">
                  {s.terakhirSalah || s.tanggal || ''}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-slate-900">{s.soal}</p>
              <p className="mt-1 text-xs text-rose-700">
                Jawabanmu: {s.dipilih}
              </p>
              <p className="text-xs text-emerald-700">
                Benar: {s.jawaban}
              </p>
              <p className="mt-1 text-xs text-slate-600">{s.pembahasan}</p>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
