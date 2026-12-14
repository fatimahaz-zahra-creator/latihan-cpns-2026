import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import HariIni from './pages/HariIni.jsx'
import Latihan from './pages/Latihan.jsx'
import Simulasi from './pages/Simulasi.jsx'
import Jelajah from './pages/Jelajah.jsx'
import Progres from './pages/Progres.jsx'

const menu = [
  { path: '/', label: 'Hari Ini', icon: '📅' },
  { path: '/latihan', label: 'Latihan', icon: '✍️' },
  { path: '/simulasi', label: 'Simulasi', icon: '⏱️' },
  { path: '/jelajah', label: 'Jelajah', icon: '🧭' },
  { path: '/progres', label: 'Progres', icon: '📈' },
]

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-djbc-biru text-white shadow-md">
        <div className="mx-auto max-w-5xl px-4 py-3">
          <h1 className="text-lg font-bold leading-tight">
            Latihan CPNS 2026
          </h1>
          <p className="text-xs text-blue-100">
            Penelaah Teknis Kebijakan · DJBC Kemenkeu
          </p>
        </div>
      </header>

      <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl overflow-x-auto">
          {menu.map((m) => (
            <NavLink
              key={m.path}
              to={m.path}
              end={m.path === '/'}
              className={({ isActive }) =>
                'flex-1 whitespace-nowrap px-3 py-3 text-center text-sm font-medium transition ' +
                (isActive
                  ? 'border-b-2 border-djbc-emas text-djbc-biru'
                  : 'border-b-2 border-transparent text-slate-500 hover:text-djbc-biru')
              }
            >
              <span className="mr-1">{m.icon}</span>
              {m.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-4 py-5">
        <Routes>
          <Route path="/" element={<HariIni />} />
          <Route path="/latihan" element={<Latihan />} />
          <Route path="/simulasi" element={<Simulasi />} />
          <Route path="/jelajah" element={<Jelajah />} />
          <Route path="/progres" element={<Progres />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="mx-auto max-w-5xl px-4 pb-8 pt-4 text-center text-xs text-slate-400">
        Data tersimpan di browser ini saja
      </footer>
    </div>
  )
}
