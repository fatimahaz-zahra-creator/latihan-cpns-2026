export default function HariIni() {
  return (
    <section>
      <h2 className="mb-1 text-xl font-bold text-djbc-biru">Hari Ini</h2>
      <p className="mb-4 text-sm text-slate-500">
        15 soal harian: 3 TWK · 3 TIU · 3 TKP · 3 SKB · 3 Psikotes
      </p>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-sm text-slate-600">
          Belum ada set soal untuk hari ini. Bagian ini nanti menampilkan
          tombol mulai, progres 5 subtes, dan status streak.
        </p>
      </div>
    </section>
  )
}
