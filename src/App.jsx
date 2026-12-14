import { useEffect, useMemo, useState } from 'react'
import HariIni from './pages/HariIni.jsx'
import Latihan from './pages/Latihan.jsx'
import Simulasi from './pages/Simulasi.jsx'
import Jelajah from './pages/Jelajah.jsx'
import Progres from './pages/Progres.jsx'
import { tanggalHariIni } from './lib/seed.js'
import { baca, tulis } from './lib/storage.js'

const TAB = [
  { kunci: 'HariIni', label: 'HariIni', Ikon: IkonHariIni },
  { kunci: 'latihan', label: 'Latihan', Ikon: IkonLatihan },
  { kunci: 'simulasi', label: 'Simulasi', Ikon: IkonSimulasi },
  { kunci: 'jelajah', label: 'Jelajah', Ikon: IkonJelajah },
  { kunci: 'progres', label: 'Progres', Ikon: IkonProgres },
]

// ---------- ikon garis sederhana, tanpa dependensi ----------
function IkonHariIni(p) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </svg>
  )
}
function IkonLatihan(p) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}>
      <path d="M4 19.5V6a2 2 0 0 1 2-2h13v16H6a2 2 0 0 1-2-2z" />
      <path d="M8 8h7M8 12h5" />
    </svg>
  )
}
function IkonSimulasi(p) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l3 2M9 2h6" />
    </svg>
  )
}
function IkonJelajah(p) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}
function IkonProgres(p) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}>
      <path d="M4 19h16M7 19v-6M12 19V6M17 19v-9" />
    </svg>
  )
}

export default function App() {
  const [tab, setTab] = useState('HariIni')
  const [versi, setVersi] = useState(0)

  // tanggal berubah saat aplikasi dibiarkan terbuka melewati tengah malam
  const [hariIni, setHariIni] = useState(tanggalHariIni())
  useEffect(() => {
    const cek = setInterval(() => {
      const t = tanggalHariIni()
      if (t !== hariIni) setHariIni(t)
    }, 60 * 1000)
    return () => clearInterval(cek)
  }, [hariIni])

  // dipakai halaman untuk memaksa baca ulang setelah menyimpan progres
  const segarkan = () => setVersi((v) => v + 1)

  const Halaman = useMemo(() => {
    switch (tab) {
      case 'latihan':
        return Latihan
      case 'simulasi':
        return Simulasi
      case 'jelajah':
        return Jelajah
      case 'progres':
        return Progres
      default:
        return HariIni
    }
  }, [tab])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-2xl pb-24">
        <Halaman
          key={`${tab}-${hariIni}-${versi}`}
          hariIni={hariIni}
          segarkan={segarkan}
          pindahTab={setTab}
        />
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-2xl">
          {TAB.map(({ kunci, label, Ikon }) => {
            const aktif = tab === kunci
            return (
              <button
                key={kunci}
                onClick={() => setTab(kunci)}
                aria-current={aktif ? 'page' : undefined}
                className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium transition-colors ${
                  aktif ? 'text-slate-900' : 'text-slate-400'
                }`}
              >
                <Ikon className="h-5 w-5" />
                {label}
              </button>
            )
          })}
        </div>
        <div className="h-[env(safe-area-inset-bottom)]" />
      </nav>
    </div>
  )
}
