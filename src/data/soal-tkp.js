// Struktur TKP berbeda dari TWK/TIU:
// - tidak ada field `jawaban`
// - setiap opsi punya `skor` 1..5
// - skor tertinggi = jawaban paling ideal
export const soalTKP = [
  // ===== PELAYANAN PUBLIK =====
  {
    id: 'tkp-01',
    subtes: 'tkp',
    aspek: 'Pelayanan Publik',
    soal: 'Seorang wajib pajak/importir datang ke kantor Anda menjelang jam tutup dengan dokumen yang belum lengkap. Ia tampak panik karena barangnya tertahan. Sikap Anda...',
    opsi: [
      { teks: 'Meminta ia pulang dan kembali besok pagi', skor: 2 },
      { teks: 'Menjelaskan kekurangan dokumen dengan rinci, lalu membantunya menyiapkan yang masih bisa diselesaikan hari ini', skor: 5 },
      { teks: 'Menerima dokumen apa adanya agar ia tenang', skor: 1 },
      { teks: 'Menyarankan ia memakai jasa pihak ketiga', skor: 1 },
      { teks: 'Menyuruhnya menunggu tanpa penjelasan sambil menyelesaikan pekerjaan lain', skor: 2 },
    ],
    pembahasan:
      'Skor 5: pelayanan publik yang baik adalah solutif dan transparan — menjelaskan kekurangan sekaligus membantu sejauh kewenangan. Menerima dokumen tidak lengkap (skor 1) melanggar prosedur, sedangkan menolak tanpa solusi (skor 2) tidak membantu.',
  },
  {
    id: 'tkp-02',
    subtes: 'tkp',
    aspek: 'Pelayanan Publik',
    soal: 'Anda menerima keluhan tertulis dari masyarakat yang menurut Anda kurang berdasar. Tindakan Anda...',
    opsi: [
      { teks: 'Mengabaikannya karena tidak berdasar', skor: 1 },
      { teks: 'Membalas dengan tegas bahwa keluhan itu salah', skor: 2 },
      { teks: 'Mencatat, memverifikasi, dan memberi jawaban tertulis beserta penjelasannya', skor: 5 },
      { teks: 'Meneruskannya ke rekan lain tanpa memeriksa', skor: 2 },
      { teks: 'Menunggu sampai ada keluhan serupa', skor: 1 },
    ],
    pembahasan:
      'Skor 5: semua keluhan wajib ditindaklanjuti secara prosedural, termasuk yang tampak tidak berdasar. Jawaban tertulis dengan penjelasan menjaga akuntabilitas dan mencegah keluhan berulang.',
  },
  {
    id: 'tkp-03',
    subtes: 'tkp',
    aspek: 'Pelayanan Publik',
    soal: 'Antrean layanan di loket Anda sangat panjang sementara sistem komputer lambat. Yang Anda lakukan...',
    opsi: [
      { teks: 'Menyalahkan sistem kepada pengantre', skor: 1 },
      { teks: 'Meminta pengantre bersabar tanpa penjelasan', skor: 2 },
      { teks: 'Menginformasikan kendala dan estimasi waktu, lalu melayani secepat mungkin sesuai prosedur', skor: 5 },
      { teks: 'Menutup loket sampai sistem normal', skor: 1 },
      { teks: 'Meminta bantuan rekan untuk membagi antrean', skor: 4 },
    ],
    pembahasan:
      'Skor 5: komunikasi proaktif tentang kendala dan estimasi waktu adalah inti pelayanan prima. Meminta bantuan rekan (skor 4) juga baik, tetapi tidak sekuat kombinasi transparansi dan tetap melayani.',
  },
  {
    id: 'tkp-04',
    subtes: 'tkp',
    aspek: 'Pelayanan Publik',
    soal: 'Seorang pengguna jasa menawarkan uang agar urusannya dipercepat. Sikap Anda...',
    opsi: [
      { teks: 'Menerima karena jumlahnya kecil', skor: 1 },
      { teks: 'Menolak dengan sopan dan menjelaskan bahwa proses berjalan sesuai antrean', skor: 5 },
      { teks: 'Menolak sambil memarahinya', skor: 3 },
      { teks: 'Menerima lalu melaporkannya', skor: 1 },
      { teks: 'Diam saja dan tetap memproses seperti biasa', skor: 2 },
    ],
    pembahasan:
      'Skor 5: menolak dengan sopan sekaligus mengedukasi adalah respons ideal — menjaga integritas tanpa merusak hubungan layanan. Menolak dengan marah (skor 3) benar secara nilai tapi kurang tepat secara sikap.',
  },
  {
    id: 'tkp-05',
    subtes: 'tkp',
    aspek: 'Pelayanan Publik',
    soal: 'Anda mengetahui prosedur layanan di unit Anda sudah usang dan menyulitkan masyarakat. Tindakan Anda...',
    opsi: [
      { teks: 'Mengikuti saja karena sudah aturan', skor: 2 },
      { teks: 'Mengeluh ke rekan kerja', skor: 1 },
      { teks: 'Menyusun usulan perbaikan berbasis data dan menyampaikannya ke atasan', skor: 5 },
      { teks: 'Mengubah prosedur sendiri tanpa izin', skor: 1 },
      { teks: 'Menunggu ada instruksi perubahan', skor: 2 },
    ],
    pembahasan:
      'Skor 5: inisiatif perbaikan yang disertai data dan melalui jalur resmi adalah bentuk profesionalisme. Mengubah prosedur sendiri (skor 1) melanggar kewenangan meski niatnya baik.',
  },
  // ===== JEJARING KERJA =====
  {
    id: 'tkp-06',
    subtes: 'tkp',
    aspek: 'Jejaring Kerja',
    soal: 'Anda ditugaskan bekerja sama dengan unit lain yang memiliki budaya kerja sangat berbeda. Yang Anda lakukan...',
    opsi: [
      { teks: 'Meminta dipindahkan ke tim lain', skor: 1 },
      { teks: 'Memaksakan cara kerja unit Anda', skor: 1 },
      { teks: 'Mempelajari cara kerja mereka dan mencari titik temu', skor: 5 },
      { teks: 'Bekerja sendiri agar tidak benturan', skor: 2 },
      { teks: 'Mengikuti semua keinginan mereka', skor: 3 },
    ],
    pembahasan:
      'Skor 5: kolaborasi lintas unit menuntut adaptasi dua arah. Mempelajari dan mencari titik temu lebih efektif daripada memaksakan atau menyerah sepenuhnya.',
  },
  {
    id: 'tkp-07',
    subtes: 'tkp',
    aspek: 'Jejaring Kerja',
    soal: 'Rekan kerja Anda dari unit lain sering terlambat memberi data yang Anda butuhkan. Sikap Anda...',
    opsi: [
      { teks: 'Melaporkannya ke atasan langsung', skor: 3 },
      { teks: 'Mengerjakan bagiannya sendiri', skor: 2 },
      { teks: 'Berdiskusi empat mata untuk mencari penyebab dan menyepakati tenggat', skor: 5 },
      { teks: 'Membiarkan pekerjaan tertunda', skor: 1 },
      { teks: 'Mengeluh ke rekan satu tim', skor: 1 },
    ],
    pembahasan:
      'Skor 5: komunikasi langsung dan solutif adalah langkah pertama yang tepat. Eskalasi ke atasan (skor 3) sah dilakukan bila komunikasi langsung gagal, bukan sebagai langkah awal.',
  },
  {
    id: 'tkp-08',
    subtes: 'tkp',
    aspek: 'Jejaring Kerja',
    soal: 'Anda diminta mewakili kantor dalam forum lintas instansi. Persiapan Anda...',
    opsi: [
      { teks: 'Datang apa adanya dan berimprovisasi', skor: 2 },
      { teks: 'Mempelajari materi, menyiapkan data pendukung, dan berkoordinasi dengan pihak terkait', skor: 5 },
      { teks: 'Menolak karena bukan bidang Anda', skor: 1 },
      { teks: 'Mengirim bawahan tanpa arahan', skor: 1 },
      { teks: 'Membaca agenda saja sebelum berangkat', skor: 3 },
    ],
    pembahasan:
      'Skor 5: representasi institusi menuntut kesiapan materi dan koordinasi. Persiapan minimal (skor 3) kurang memadai untuk forum lintas instansi.',
  },
  {
    id: 'tkp-09',
    subtes: 'tkp',
    aspek: 'Jejaring Kerja',
    soal: 'Dalam rapat, usulan Anda ditolak mayoritas peserta. Yang Anda lakukan...',
    opsi: [
      { teks: 'Meninggalkan rapat', skor: 1 },
      { teks: 'Memaksa agar usulan dipertimbangkan ulang', skor: 2 },
      { teks: 'Menerima keputusan dan mendukung pelaksanaannya', skor: 4 },
      { teks: 'Menerima keputusan sambil mencatat masukan untuk perbaikan usulan berikutnya', skor: 5 },
      { teks: 'Diam dan tidak berpendapat lagi', skor: 2 },
    ],
    pembahasan:
      'Skor 5: sikap demokratis plus pembelajaran berkelanjutan. Menerima saja (skor 4) sudah baik, tetapi mencatat masukan menunjukkan orientasi perbaikan.',
  },
  {
    id: 'tkp-10',
    subtes: 'tkp',
    aspek: 'Jejaring Kerja',
    soal: 'Anda baru dipindahkan ke tim dengan anggota yang sudah lama bekerja bersama. Cara Anda beradaptasi...',
    opsi: [
      { teks: 'Langsung mengusulkan perubahan besar', skor: 2 },
      { teks: 'Mengamati, bertanya, lalu berkontribusi sesuai kebutuhan tim', skor: 5 },
      { teks: 'Menunggu diberi tugas', skor: 2 },
      { teks: 'Menjaga jarak agar tidak salah langkah', skor: 1 },
      { teks: 'Mendekati pimpinan tim agar cepat diterima', skor: 2 },
    ],
    pembahasan:
      'Skor 5: adaptasi terbaik adalah memahami dulu sebelum mengubah. Mengusulkan perubahan besar di awal (skor 2) sering memicu resistensi.',
  },
  // ===== SOSIAL BUDAYA =====
  {
    id: 'tkp-11',
    subtes: 'tkp',
    aspek: 'Sosial Budaya',
    soal: 'Anda ditugaskan di daerah dengan adat istiadat yang sangat berbeda dari asal Anda. Sikap Anda...',
    opsi: [
      { teks: 'Menjalankan kebiasaan asal Anda', skor: 1 },
      { teks: 'Mempelajari dan menghormati adat setempat selama tidak bertentangan dengan aturan', skor: 5 },
      { teks: 'Bergaul hanya dengan perantau dari daerah asal', skor: 1 },
      { teks: 'Menghindari acara adat', skor: 2 },
      { teks: 'Mengikuti adat hanya bila diminta atasan', skor: 3 },
    ],
    pembahasan:
      'Skor 5: menghormati budaya lokal adalah wujud toleransi dan kunci keberhasilan penempatan. Mengikuti hanya bila diminta (skor 3) bersifat reaktif, bukan inisiatif.',
  },
  {
    id: 'tkp-12',
    subtes: 'tkp',
    aspek: 'Sosial Budaya',
    soal: 'Rekan kerja Anda merayakan hari besar keagamaan yang berbeda dari Anda. Tindakan Anda...',
    opsi: [
      { teks: 'Mengucapkan selamat dan menjaga suasana kerja tetap kondusif', skor: 5 },
      { teks: 'Tidak peduli', skor: 2 },
      { teks: 'Menegur karena berbeda keyakinan', skor: 1 },
      { teks: 'Ikut merayakan secara penuh', skor: 3 },
      { teks: 'Diam saja agar tidak salah', skor: 2 },
    ],
    pembahasan:
      'Skor 5: toleransi ditunjukkan dengan sikap positif tanpa harus mengikuti ibadah pihak lain. Ikut merayakan penuh (skor 3) bisa menimbulkan kerancuan bagi sebagian orang.',
  },
  {
    id: 'tkp-13',
    subtes: 'tkp',
    aspek: 'Sosial Budaya',
    soal: 'Dalam tim Anda ada anggota yang berbicara dengan logat daerah yang sulit dipahami. Sikap Anda...',
    opsi: [
      { teks: 'Memintanya berbicara lebih jelas terus-menerus', skor: 2 },
      { teks: 'Menghindari berkomunikasi dengannya', skor: 1 },
      { teks: 'Mendengarkan dengan sabar dan memastikan pemahaman bersama', skor: 5 },
      { teks: 'Meminta ia memakai bahasa formal selalu', skor: 3 },
      { teks: 'Mengalihkan komunikasi lewat rekan lain', skor: 1 },
    ],
    pembahasan:
      'Skor 5: kesabaran dan memastikan pemahaman bersama adalah inti komunikasi inklusif. Meminta bahasa formal (skor 3) wajar dalam forum resmi, tapi tidak boleh jadi syarat bergaul.',
  },
  {
    id: 'tkp-14',
    subtes: 'tkp',
    aspek: 'Sosial Budaya',
    soal: 'Anda melihat rekan kerja diperlakukan tidak adil karena latar belakang daerahnya. Tindakan Anda...',
    opsi: [
      { teks: 'Diam agar tidak terlibat', skor: 1 },
      { teks: 'Menegur pelaku secara terbuka di depan umum', skor: 3 },
      { teks: 'Menegur secara pribadi dan melaporkan bila berlanjut', skor: 5 },
      { teks: 'Menghibur korban tanpa berbuat apa-apa', skor: 2 },
      { teks: 'Menyebarkan kejadian itu di media sosial', skor: 1 },
    ],
    pembahasan:
      'Skor 5: menegur secara pribadi menjaga martabat semua pihak sekaligus menghentikan perilaku. Menegur di depan umum (skor 3) berisiko memperkeruh suasana.',
  },
  {
    id: 'tkp-15',
    subtes: 'tkp',
    aspek: 'Sosial Budaya',
    soal: 'Kantor Anda mengadakan kegiatan bakti sosial di lingkungan yang berbeda budaya. Peran Anda...',
    opsi: [
      { teks: 'Hadir hanya untuk absensi', skor: 2 },
      { teks: 'Berperan aktif sekaligus belajar dari warga setempat', skor: 5 },
      { teks: 'Menyumbang dana tanpa hadir', skor: 3 },
      { teks: 'Menolak karena di luar jam kerja', skor: 1 },
      { teks: 'Hadir tapi hanya mengamati', skor: 2 },
    ],
    pembahasan:
      'Skor 5: keterlibatan aktif plus sikap belajar menunjukkan kepedulian sosial yang tulus. Sumbangan tanpa kehadiran (skor 3) tetap baik, tapi kurang membangun relasi.',
  },
  // ===== TEKNOLOGI INFORMASI =====
  {
    id: 'tkp-16',
    subtes: 'tkp',
    aspek: 'Teknologi Informasi',
    soal: 'Kantor Anda menerapkan sistem aplikasi baru yang belum Anda kuasai. Sikap Anda...',
    opsi: [
      { teks: 'Menunggu pelatihan resmi', skor: 3 },
      { teks: 'Tetap memakai cara lama', skor: 1 },
      { teks: 'Mempelajari mandiri lewat panduan dan mencoba fitur-fiturnya', skor: 5 },
      { teks: 'Meminta rekan mengerjakan bagian Anda', skor: 1 },
      { teks: 'Mengeluh karena sistem merepotkan', skor: 1 },
    ],
    pembahasan:
      'Skor 5: inisiatif belajar mandiri mempercepat adaptasi teknologi. Menunggu pelatihan (skor 3) tidak salah, tapi kurang proaktif.',
  },
  {
    id: 'tkp-17',
    subtes: 'tkp',
    aspek: 'Teknologi Informasi',
    soal: 'Anda menerima email yang meminta data internal kantor dengan alasan mendesak dari alamat tak dikenal. Tindakan Anda...',
    opsi: [
      { teks: 'Mengirim karena tampak mendesak', skor: 1 },
      { teks: 'Mengabaikan email', skor: 2 },
      { teks: 'Memverifikasi identitas pengirim melalui jalur resmi sebelum bertindak', skor: 5 },
      { teks: 'Meneruskan ke seluruh rekan kerja', skor: 1 },
      { teks: 'Membalas dengan meminta bukti', skor: 3 },
    ],
    pembahasan:
      'Skor 5: verifikasi lewat jalur resmi adalah prosedur baku menghadapi permintaan data. Membalas langsung (skor 3) masih berisiko karena mengonfirmasi alamat aktif.',
  },
  {
    id: 'tkp-18',
    subtes: 'tkp',
    aspek: 'Teknologi Informasi',
    soal: 'Sistem di kantor Anda error saat jam sibuk dan pekerjaan menumpuk. Yang Anda lakukan...',
    opsi: [
      { teks: 'Berhenti bekerja sampai sistem pulih', skor: 2 },
      { teks: 'Melaporkan ke tim TI sambil mengerjakan tugas lain yang tidak bergantung sistem', skor: 5 },
      { teks: 'Mencoba memperbaiki sistem sendiri', skor: 1 },
      { teks: 'Menyalahkan tim TI', skor: 1 },
      { teks: 'Menunggu instruksi atasan', skor: 2 },
    ],
    pembahasan:
      'Skor 5: pelaporan cepat plus manajemen prioritas menjaga produktivitas. Memperbaiki sendiri (skor 1) berisiko memperparah kerusakan.',
  },
  {
    id: 'tkp-19',
    subtes: 'tkp',
    aspek: 'Teknologi Informasi',
    soal: 'Anda menemukan cara otomatisasi sederhana yang bisa mempersingkat pekerjaan rutin tim. Tindakan Anda...',
    opsi: [
      { teks: 'Menyimpannya sendiri agar terlihat unggul', skor: 1 },
      { teks: 'Membagikan dan mengajarkan cara itu ke tim', skor: 5 },
      { teks: 'Memakainya sendiri tanpa memberi tahu', skor: 2 },
      { teks: 'Melaporkan ke atasan tanpa berbagi ke tim', skor: 3 },
      { teks: 'Tidak memakainya karena di luar prosedur', skor: 2 },
    ],
    pembahasan:
      'Skor 5: berbagi pengetahuan meningkatkan kinerja kolektif. Melapor tanpa berbagi (skor 3) kurang memberdayakan tim.',
  },
  {
    id: 'tkp-20',
    subtes: 'tkp',
    aspek: 'Teknologi Informasi',
    soal: 'Anda ditugaskan membuat laporan dengan data besar yang sulit diolah manual. Sikap Anda...',
    opsi: [
      { teks: 'Mengerjakan manual semampunya', skor: 2 },
      { teks: 'Meminta tenggat diperpanjang', skor: 2 },
      { teks: 'Mempelajari alat bantu pengolahan data yang tersedia dan memakainya', skor: 5 },
      { teks: 'Meminta rekan mengerjakan', skor: 1 },
      { teks: 'Membuat laporan dengan data seadanya', skor: 1 },
    ],
    pembahasan:
      'Skor 5: memanfaatkan alat bantu adalah solusi tepat untuk volume data besar. Meminta perpanjangan (skor 2) bisa diterima, tapi bukan penyelesaian akar masalah.',
  },
  // ===== PROFESIONALISME =====
  {
    id: 'tkp-21',
    subtes: 'tkp',
    aspek: 'Profesionalisme',
    soal: 'Anda mendapat tugas tambahan yang menumpuk di tengah tenggat pekerjaan utama. Yang Anda lakukan...',
    opsi: [
      { teks: 'Mengerjakan semuanya sekaligus', skor: 2 },
      { teks: 'Menyusun prioritas dan berkoordinasi dengan atasan bila beban tidak realistis', skor: 5 },
      { teks: 'Menolak tugas tambahan', skor: 1 },
      { teks: 'Mengerjakan yang mudah dulu', skor: 3 },
      { teks: 'Meminta rekan mengerjakan sebagian', skor: 2 },
    ],
    pembahasan:
      'Skor 5: prioritas plus komunikasi ke atasan adalah pengelolaan beban kerja yang profesional. Mengerjakan yang mudah dulu (skor 3) belum tentu sesuai urgensi.',
  },
  {
    id: 'tkp-22',
    subtes: 'tkp',
    aspek: 'Profesionalisme',
    soal: 'Anda melakukan kesalahan yang berdampak pada pekerjaan tim. Tindakan Anda...',
    opsi: [
      { teks: 'Menyembunyikannya agar tidak diketahui', skor: 1 },
      { teks: 'Menyalahkan prosedur yang tidak jelas', skor: 1 },
      { teks: 'Mengakui, memperbaiki, dan melaporkan ke atasan', skor: 5 },
      { teks: 'Memperbaiki diam-diam tanpa melapor', skor: 3 },
      { teks: 'Menunggu sampai ada yang menyadari', skor: 1 },
    ],
    pembahasan:
      'Skor 5: mengakui kesalahan dan melapor adalah wujud akuntabilitas. Memperbaiki tanpa melapor (skor 3) baik niatnya, tapi menutup peluang perbaikan sistem.',
  },
  {
    id: 'tkp-23',
    subtes: 'tkp',
    aspek: 'Profesionalisme',
    soal: 'Atasan memberi tugas yang menurut Anda tidak sesuai dengan uraian jabatan. Sikap Anda...',
    opsi: [
      { teks: 'Menolak karena bukan kewajiban', skor: 2 },
      { teks: 'Menerima dan mengerjakan sebaik mungkin selama tidak melanggar aturan', skor: 5 },
      { teks: 'Mengerjakan asal-asalan', skor: 1 },
      { teks: 'Meminta tambahan honor dulu', skor: 1 },
      { teks: 'Meneruskan ke rekan lain', skor: 2 },
    ],
    pembahasan:
      'Skor 5: dalam organisasi, kesediaan mengerjakan tugas tambahan yang sah menunjukkan profesionalisme. Penolakan (skor 2) baru wajar bila tugas itu melanggar hukum atau etika.',
  },
  {
    id: 'tkp-24',
    subtes: 'tkp',
    aspek: 'Profesionalisme',
    soal: 'Anda menemukan data penting yang seharusnya dirahasiakan tersebar di grup percakapan kantor. Tindakan Anda...',
    opsi: [
      { teks: 'Ikut menyebarkannya', skor: 1 },
      { teks: 'Diam saja', skor: 1 },
      { teks: 'Mengingatkan grup dan melaporkan ke pihak berwenang di kantor', skor: 5 },
      { teks: 'Menghapus pesan sendiri saja', skor: 2 },
      { teks: 'Menyimpan bukti tanpa melapor', skor: 3 },
    ],
    pembahasan:
      'Skor 5: mengingatkan sekaligus melapor mencegah penyebaran lebih lanjut dan menjaga kerahasiaan data. Menyimpan bukti saja (skor 3) tidak menghentikan kebocoran.',
  },
  {
    id: 'tkp-25',
    subtes: 'tkp',
    aspek: 'Profesionalisme',
    soal: 'Anda ditawari mengikuti pelatihan di luar jam kerja yang menunjang karier. Sikap Anda...',
    opsi: [
      { teks: 'Menolak karena mengganggu waktu pribadi', skor: 2 },
      { teks: 'Mengikuti bila dibiayai penuh', skor: 3 },
      { teks: 'Mengikuti dengan mengatur waktu agar tetap seimbang', skor: 5 },
      { teks: 'Mengikuti hanya agar terlihat rajin', skor: 2 },
      { teks: 'Mengabaikan tawaran', skor: 1 },
    ],
    pembahasan:
      'Skor 5: pengembangan diri yang terencana dan seimbang adalah sikap profesional. Motivasi demi penilaian (skor 2) tidak berkelanjutan.',
  },
  {
    id: 'tkp-26',
    subtes: 'tkp',
    aspek: 'Profesionalisme',
    soal: 'Rekan kerja Anda sering meminta Anda menyelesaikan pekerjaannya dengan alasan sibuk. Yang Anda lakukan...',
    opsi: [
      { teks: 'Selalu mengerjakannya', skor: 2 },
      { teks: 'Menolak semua permintaannya', skor: 2 },
      { teks: 'Membantu sebatas kemampuan sambil mendorongnya menyelesaikan sendiri', skor: 5 },
      { teks: 'Melaporkannya ke atasan', skor: 3 },
      { teks: 'Membiarkan pekerjaannya terbengkalai', skor: 1 },
    ],
    pembahasan:
      'Skor 5: membantu secara terbatas sambil mendorong kemandirian menjaga relasi dan akuntabilitas. Melapor (skor 3) lebih tepat bila pola itu sudah mengganggu kinerja tim.',
  },
  {
    id: 'tkp-27',
    subtes: 'tkp',
    aspek: 'Profesionalisme',
    soal: 'Anda diminta menyelesaikan pekerjaan dengan tenggat yang sangat ketat dan sumber daya terbatas. Sikap Anda...',
    opsi: [
      { teks: 'Mengatakan tidak mungkin tanpa mencoba', skor: 1 },
      { teks: 'Mengerjakan dengan menyusun rencana efisien dan melaporkan kendala secara berkala', skor: 5 },
      { teks: 'Bekerja lembur tanpa memberi tahu atasan', skor: 3 },
      { teks: 'Meminta perpanjangan sebelum mencoba', skor: 2 },
      { teks: 'Mengerjakan seadanya', skor: 1 },
    ],
    pembahasan:
      'Skor 5: perencanaan efisien plus pelaporan berkala memberi atasan gambaran realistis. Lembur tanpa laporan (skor 3) berisiko menutupi masalah.',
  },
  {
    id: 'tkp-28',
    subtes: 'tkp',
    aspek: 'Profesionalisme',
    soal: 'Anda melihat rekan kerja menerima hadiah dari pihak yang sedang mengurus izin di kantor Anda. Tindakan Anda...',
    opsi: [
      { teks: 'Diam karena bukan urusan Anda', skor: 1 },
      { teks: 'Ikut menerima bila ditawari', skor: 1 },
      { teks: 'Mengingatkan rekan dan melaporkan sesuai mekanisme yang berlaku', skor: 5 },
      { teks: 'Menyebarkan kabar itu ke rekan lain', skor: 2 },
      { teks: 'Menegur di depan umum', skor: 3 },
    ],
    pembahasan:
      'Skor 5: mengingatkan secara pribadi dan melapor lewat mekanisme resmi adalah langkah yang tepat. Menegur di depan umum (skor 3) berisiko menimbulkan konflik tanpa penyelesaian.',
  },
  {
    id: 'tkp-29',
    subtes: 'tkp',
    aspek: 'Profesionalisme',
    soal: 'Anda merasa keputusan atasan kurang tepat secara teknis. Sikap Anda...',
    opsi: [
      { teks: 'Menjalankan saja tanpa berpendapat', skor: 2 },
      { teks: 'Menolak menjalankan', skor: 1 },
      { teks: 'Menyampaikan pertimbangan teknis dengan data secara sopan melalui jalur yang tepat', skor: 5 },
      { teks: 'Membicarakan ketidaksetujuan ke rekan lain', skor: 1 },
      { teks: 'Menjalankan sambil mengeluh', skor: 2 },
    ],
    pembahasan:
      'Skor 5: menyampaikan pertimbangan berbasis data lewat jalur yang tepat menghormati hierarki sekaligus profesionalisme. Diam saja (skor 2) melewatkan peluang perbaikan.',
  },
  {
    id: 'tkp-30',
    subtes: 'tkp',
    aspek: 'Profesionalisme',
    soal: 'Anda baru saja menyelesaikan tugas besar dengan hasil memuaskan. Sikap Anda...',
    opsi: [
      { teks: 'Menceritakannya ke semua orang', skor: 2 },
      { teks: 'Mengevaluasi proses, mencatat pelajaran, dan berbagi praktik baik ke tim', skor: 5 },
      { teks: 'Diam saja', skor: 3 },
      { teks: 'Meminta penghargaan khusus', skor: 1 },
      { teks: 'Langsung mengambil tugas baru', skor: 3 },
    ],
    pembahasan:
      'Skor 5: refleksi dan berbagi praktik baik memperkuat kapasitas tim. Diam saja (skor 3) tidak salah, tapi melewatkan nilai tambah dari pengalaman itu.',
  },
]
