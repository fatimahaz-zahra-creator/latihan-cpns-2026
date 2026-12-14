// Target: Tes Kesamaptaan Jasmani (TKK) April 2027
// Asumsi jadwal: kerja Senin-Jumat, berangkat 07.00, pulang ~17.30
// Latihan hari kerja HANYA pagi (05.00-05.45), akhir pekan lebih panjang.
// Minggu 1-3 = fase bebas (tanpa target, tidak memutus streak).

export const targetTKK = {
  tanggal: '2027-04-01',
  catatan:
    'Tanggal pasti TKK mengikuti pengumuman resmi. Program ini disusun agar selesai sebelum April 2027.',
  butir: [
    { nama: 'Lari 12 menit', satuan: 'meter', targetPutra: 2000, targetPutri: 1500 },
    { nama: 'Pull up / chinning', satuan: 'kali', targetPutra: 8, targetPutri: 0 },
    { nama: 'Push up', satuan: 'kali', targetPutra: 25, targetPutri: 15 },
    { nama: 'Sit up', satuan: 'kali', targetPutra: 30, targetPutri: 20 },
    { nama: 'Shuttle run', satuan: 'detik', targetPutra: 20, targetPutri: 22 },
  ],
}

// Tiap minggu: { minggu, fase, fokus, sesi: [{ hari, waktu, jenis, durasi, isi }] }
export const programKebugaran = [
  // ===== FASE BEBAS: MINGGU 1-3 =====
  {
    minggu: 1,
    fase: 'bebas',
    fokus: 'Adaptasi — tidak ada target, tidak memutus streak',
    sesi: [
      { hari: 'Senin', waktu: 'pagi', jenis: 'Jalan santai', durasi: 20, isi: 'Jalan kaki santai 20 menit, fokus pernapasan.' },
      { hari: 'Rabu', waktu: 'pagi', jenis: 'Mobilitas', durasi: 15, isi: 'Peregangan seluruh tubuh dan mobilitas pinggul-bahu.' },
      { hari: 'Sabtu', waktu: 'pagi', jenis: 'Jalan santai', durasi: 30, isi: 'Jalan kaki 30 menit di luar ruangan.' },
    ],
  },
  {
    minggu: 2,
    fase: 'bebas',
    fokus: 'Adaptasi — mulai kenali ritme pagi',
    sesi: [
      { hari: 'Selasa', waktu: 'pagi', jenis: 'Jalan cepat', durasi: 20, isi: 'Jalan cepat 20 menit, tempo bisa bicara tapi tidak bernyanyi.' },
      { hari: 'Kamis', waktu: 'pagi', jenis: 'Kekuatan ringan', durasi: 15, isi: 'Bodyweight: squat, push up dinding, plank 20 detik.' },
      { hari: 'Minggu', waktu: 'pagi', jenis: 'Jalan santai', durasi: 40, isi: 'Jalan kaki 40 menit, boleh sambil mendengarkan materi SKB.' },
    ],
  },
  {
    minggu: 3,
    fase: 'bebas',
    fokus: 'Adaptasi — uji kebiasaan bangun pagi',
    sesi: [
      { hari: 'Senin', waktu: 'pagi', jenis: 'Jalan cepat', durasi: 25, isi: 'Jalan cepat 25 menit tanpa henti.' },
      { hari: 'Rabu', waktu: 'pagi', jenis: 'Kekuatan ringan', durasi: 20, isi: 'Squat 3x10, push up 3x5, plank 3x20 detik.' },
      { hari: 'Jumat', waktu: 'pagi', jenis: 'Mobilitas', durasi: 15, isi: 'Peregangan ringan sebelum akhir pekan.' },
      { hari: 'Sabtu', waktu: 'pagi', jenis: 'Jalan cepat', durasi: 35, isi: 'Jalan cepat 35 menit, sisipkan 3 kali jalan lebih cepat 1 menit.' },
    ],
  },
  // ===== FASE DASAR: MINGGU 4-7 =====
  {
    minggu: 4,
    fase: 'dasar',
    fokus: 'Membangun basis aerobik + kekuatan dasar',
    sesi: [
      { hari: 'Senin', waktu: 'pagi', jenis: 'Lari ringan', durasi: 25, isi: 'Jalan-lari bergantian: 2 menit lari, 1 menit jalan, ulangi 8 kali.' },
      { hari: 'Selasa', waktu: 'pagi', jenis: 'Kekuatan', durasi: 25, isi: 'Squat 3x12, push up 3x8, sit up 3x12, plank 3x30 detik.' },
      { hari: 'Kamis', waktu: 'pagi', jenis: 'Lari ringan', durasi: 20, isi: 'Lari santai 20 menit tanpa berhenti, tempo lambat.' },
      { hari: 'Jumat', waktu: 'pagi', jenis: 'Kekuatan', durasi: 20, isi: 'Push up 3x8, sit up 3x12, latihan gantung di pull up bar 3x15 detik.' },
      { hari: 'Sabtu', waktu: 'pagi', jenis: 'Lari panjang', durasi: 35, isi: 'Lari-jalan 35 menit, utamakan durasi daripada kecepatan.' },
    ],
  },
  {
    minggu: 5,
    fase: 'dasar',
    fokus: 'Menambah volume lari + mulai pull up',
    sesi: [
      { hari: 'Senin', waktu: 'pagi', jenis: 'Lari ringan', durasi: 28, isi: 'Lari 3 menit, jalan 1 menit, ulangi 7 kali.' },
      { hari: 'Selasa', waktu: 'pagi', jenis: 'Kekuatan', durasi: 25, isi: 'Squat 3x15, push up 3x10, sit up 3x15, plank 3x40 detik.' },
      { hari: 'Kamis', waktu: 'pagi', jenis: 'Lari ringan', durasi: 25, isi: 'Lari santai 25 menit tanpa berhenti.' },
      { hari: 'Jumat', waktu: 'pagi', jenis: 'Kekuatan', durasi: 20, isi: 'Pull up negatif 3x3, push up 3x10, sit up 3x15.' },
      { hari: 'Sabtu', waktu: 'pagi', jenis: 'Lari panjang', durasi: 40, isi: 'Lari-jalan 40 menit, catat jarak tempuh.' },
    ],
  },
  {
    minggu: 6,
    fase: 'dasar',
    fokus: 'Konsistensi + perbaikan teknik push up dan sit up',
    sesi: [
      { hari: 'Senin', waktu: 'pagi', jenis: 'Lari ringan', durasi: 30, isi: 'Lari 4 menit, jalan 1 menit, ulangi 6 kali.' },
      { hari: 'Selasa', waktu: 'pagi', jenis: 'Kekuatan', durasi: 25, isi: 'Push up 4x10, sit up 4x15, squat 3x15, plank 3x45 detik.' },
      { hari: 'Kamis', waktu: 'pagi', jenis: 'Lari ringan', durasi: 28, isi: 'Lari santai 28 menit, jaga tempo stabil.' },
      { hari: 'Jumat', waktu: 'pagi', jenis: 'Kekuatan', durasi: 20, isi: 'Pull up negatif 3x4, push up 3x12, sit up 3x18.' },
      { hari: 'Sabtu', waktu: 'pagi', jenis: 'Lari panjang', durasi: 45, isi: 'Lari-jalan 45 menit, target jarak 5 km.' },
    ],
  },
  {
    minggu: 7,
    fase: 'dasar',
    fokus: 'Uji tengah — cek capaian awal',
    sesi: [
      { hari: 'Senin', waktu: 'pagi', jenis: 'Lari ringan', durasi: 30, isi: 'Lari santai 30 menit tanpa berhenti.' },
      { hari: 'Selasa', waktu: 'pagi', jenis: 'Kekuatan', durasi: 25, isi: 'Push up 4x12, sit up 4x18, pull up negatif 3x4.' },
      { hari: 'Kamis', waktu: 'pagi', jenis: 'Lari ringan', durasi: 25, isi: 'Lari santai 25 menit, tempo ringan.' },
      { hari: 'Sabtu', waktu: 'pagi', jenis: 'Tes mini', durasi: 40, isi: 'Tes mini: lari 12 menit (catat meter), push up 1 set maksimal, sit up 1 set maksimal. Catat di halaman Progres.' },
    ],
  },
  // ===== FASE INTENSIF: MINGGU 8-11 =====
  {
    minggu: 8,
    fase: 'intensif',
    fokus: 'Interval + latihan spesifik butir tes',
    sesi: [
      { hari: 'Senin', waktu: 'pagi', jenis: 'Interval', durasi: 30, isi: 'Pemanasan 5 menit, lalu 6x400 m dengan jeda jalan 90 detik, pendinginan 5 menit.' },
      { hari: 'Selasa', waktu: 'pagi', jenis: 'Kekuatan', durasi: 30, isi: 'Push up 4x15, sit up 4x20, pull up 4x3, plank 3x60 detik.' },
      { hari: 'Kamis', waktu: 'pagi', jenis: 'Lari tempo', durasi: 30, isi: 'Lari 30 menit dengan 10 menit di tengah pada tempo lebih cepat.' },
      { hari: 'Jumat', waktu: 'pagi', jenis: 'Kekuatan', durasi: 25, isi: 'Push up 4x15, sit up 4x20, shuttle run 5x10 m.' },
      { hari: 'Sabtu', waktu: 'pagi', jenis: 'Lari panjang', durasi: 50, isi: 'Lari 50 menit, target jarak 6-7 km.' },
    ],
  },
  {
    minggu: 9,
    fase: 'intensif',
    fokus: 'Menambah intensitas interval',
    sesi: [
      { hari: 'Senin', waktu: 'pagi', jenis: 'Interval', durasi: 32, isi: 'Pemanasan 5 menit, 8x400 m dengan jeda jalan 75 detik, pendinginan 5 menit.' },
      { hari: 'Selasa', waktu: 'pagi', jenis: 'Kekuatan', durasi: 30, isi: 'Push up 5x15, sit up 5x20, pull up 4x4, plank 3x60 detik.' },
      { hari: 'Kamis', waktu: 'pagi', jenis: 'Lari tempo', durasi: 32, isi: 'Lari 32 menit dengan 12 menit tempo cepat di tengah.' },
      { hari: 'Jumat', waktu: 'pagi', jenis: 'Kekuatan', durasi: 25, isi: 'Push up 4x18, sit up 4x22, shuttle run 6x10 m.' },
      { hari: 'Sabtu', waktu: 'pagi', jenis: 'Lari panjang', durasi: 55, isi: 'Lari 55 menit, target jarak 7 km.' },
    ],
  },
  {
    minggu: 10,
    fase: 'intensif',
    fokus: 'Simulasi butir tes secara berurutan',
    sesi: [
      { hari: 'Senin', waktu: 'pagi', jenis: 'Interval', durasi: 32, isi: 'Pemanasan 5 menit, 8x400 m dengan jeda jalan 60 detik, pendinginan 5 menit.' },
      { hari: 'Selasa', waktu: 'pagi', jenis: 'Kekuatan', durasi: 30, isi: 'Push up 5x18, sit up 5x22, pull up 4x5.' },
      { hari: 'Kamis', waktu: 'pagi', jenis: 'Lari tempo', durasi: 30, isi: 'Lari 30 menit dengan 15 menit tempo cepat di tengah.' },
      { hari: 'Sabtu', waktu: 'pagi', jenis: 'Simulasi TKK', durasi: 50, isi: 'Simulasi berurutan: lari 12 menit, push up, sit up, shuttle run. Catat semua hasil.' },
    ],
  },
  {
    minggu: 11,
    fase: 'intensif',
    fokus: 'Puncak volume, lalu mulai turun',
    sesi: [
      { hari: 'Senin', waktu: 'pagi', jenis: 'Interval', durasi: 30, isi: 'Pemanasan 5 menit, 6x400 m dengan jeda jalan 60 detik, pendinginan 5 menit.' },
      { hari: 'Selasa', waktu: 'pagi', jenis: 'Kekuatan', durasi: 28, isi: 'Push up 4x18, sit up 4x22, pull up 3x5.' },
      { hari: 'Kamis', waktu: 'pagi', jenis: 'Lari tempo', durasi: 28, isi: 'Lari 28 menit dengan 12 menit tempo cepat.' },
      { hari: 'Sabtu', waktu: 'pagi', jenis: 'Simulasi TKK', durasi: 45, isi: 'Simulasi penuh semua butir tes. Bandingkan dengan minggu 10.' },
    ],
  },
  // ===== FASE TAPER: MINGGU 12 =====
  {
    minggu: 12,
    fase: 'taper',
    fokus: 'Mengurangi beban, jaga kebugaran, istirahat cukup',
    sesi: [
      { hari: 'Senin', waktu: 'pagi', jenis: 'Lari ringan', durasi: 20, isi: 'Lari santai 20 menit, tempo sangat ringan.' },
      { hari: 'Selasa', waktu: 'pagi', jenis: 'Kekuatan ringan', durasi: 20, isi: 'Push up 3x12, sit up 3x15, pull up 2x4. Tanpa memaksimalkan.' },
      { hari: 'Kamis', waktu: 'pagi', jenis: 'Lari ringan', durasi: 15, isi: 'Lari santai 15 menit + 2 kali sprint 50 m.' },
      { hari: 'Jumat', waktu: 'pagi', jenis: 'Mobilitas', durasi: 15, isi: 'Peregangan dan mobilitas ringan. Tidur cukup sebelum tes.' },
    ],
  },
]

// Tantangan kebugaran harian — dipakai untuk streak
// Streak hanya menyala bila kelima subtes + tantangan kebugaran selesai.
export const tantanganHarian = [
  { id: 'kb-01', nama: 'Jalan 10 menit', deskripsi: 'Jalan kaki 10 menit di luar ruangan atau di tempat.' },
  { id: 'kb-02', nama: 'Push up 10 kali', deskripsi: 'Boleh dipecah 2 set x 5 kali.' },
  { id: 'kb-03', nama: 'Sit up 15 kali', deskripsi: 'Jaga punggung bawah tetap menempel.' },
  { id: 'kb-04', nama: 'Plank 30 detik', deskripsi: 'Boleh dipecah 2 set x 15 detik.' },
  { id: 'kb-05', nama: 'Squat 15 kali', deskripsi: 'Lutut tidak melewati ujung kaki.' },
  { id: 'kb-06', nama: 'Naik tangga 3 lantai', deskripsi: 'Ganti lift dengan tangga hari ini.' },
  { id: 'kb-07', nama: 'Peregangan 5 menit', deskripsi: 'Fokus leher, bahu, pinggang, dan hamstring.' },
]

// Aturan yang dipakai streak.js
export const aturanKebugaran = {
  mingguBebas: [1, 2, 3],
  sesiPagiHariKerja: '05.00-05.45',
  sesiAkhirPekan: '06.00-07.30',
  catatan:
    'Minggu 1-3 tidak dihitung sebagai bolos. Mulai minggu 4, sesi pagi hari kerja wajib diselesaikan sebelum berangkat kerja.',
}
