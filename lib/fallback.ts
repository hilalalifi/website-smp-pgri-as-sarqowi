// Data fallback — dibundel bersama situs, dipakai bila Supabase belum
// dikonfigurasi (env kosong) atau tabel terkait masih kosong.
//
// SEMUA data di sini adalah data ASLI sekolah, disalin kata demi kata dari
// Google Sheets DB_Website_SMP_PGRI (terverifikasi terhadap Sheet live
// 3 Des 2026) dan folder Drive "Database Web SMP".
//
// PENGECUALIAN: berita TIDAK punya fallback. Bila Supabase belum terhubung,
// daftar berita tampil kosong dengan empty state "Belum ada berita yang
// diterbitkan" — 3 artikel contoh dari DUMMY situs Apps Script lama TIDAK
// pernah ditampilkan sebagai berita resmi.
//
// Foto fallback memakai salinan lokal di public/images/ (berkas yang sama
// dengan yang diunggah ke bucket Supabase smp-assets). Bila Supabase
// terhubung, URL foto berasal dari tabel (bucket smp-assets).

import type { Galeri, Guru, Profil } from './types';

export const FALLBACK_PROFIL: Profil = {
  Visi: `Terwujudnya Insan Islami Cerdas, Kreatif, Inovatif, Bermartabat dan Berakhlakul Karimah Melalui Pembelajaran Mendalam.

Indikator:
1. Terwujudnya pengembangan kurikulum yang berkualitas.
2. Terwujudnya proses pembelajaran aktif.
3. Terwujudnya lulusan yang cerdas dan berkompetitif, beriman dan bertakwa, serta berbudi pekerti luhur.
4. Terwujudnya kegiatan pengembangan diri.
5. Terwujudnya sarana dan prasarana serta media pendidikan seimbang dengan perkembangan iptek.
6. Terwujudnya optimalisasi tenaga kependidikan yang berkompeten, berdedikasi tinggi.
7. Terwujudnya manajemen pendidikan yang tanggap dan tangguh, serta optimalisasi partisipasi stakeholder.
8. Terwujudnya pengelolaan sumber dana dan biaya pendidikan yang memadai.`,
  Misi: `1. Menanamkan Nilai Islam & Akhlakul Karimah — Membentuk karakter peserta didik yang taat beribadah, berbudi pekerti luhur, dan berakhlakul karimah melalui pengintegrasian kebiasaan dan budaya pondok pesantren dalam kehidupan sehari-hari.
2. Menyelenggarakan Pembelajaran Mendalam (Deep Learning) — Melaksanakan proses belajar mengajar yang berpusat pada siswa, bermakna, serta berbasis olah pikir dan olah rasa untuk melahirkan insan yang cerdas secara intelektual, emosional, dan spiritual.
3. Mengembangkan Kreativitas dan Inovasi — Mewujudkan lingkungan belajar yang mendorong peserta didik untuk berpikir kritis, kreatif, dan inovatif dalam memecahkan masalah serta siap menghadapi tantangan zaman tanpa kehilangan jati diri keislaman.
4. Membangun Martabat & Kemandirian Santri — Membina kedisiplinan, rasa percaya diri, dan kepemimpinan peserta didik guna membentuk generasi yang bermartabat, berdaya saing tinggi, dan berprinsip teguh.
5. Sinergi Budaya Pesantren dan IPTEK — Memadukan penguasaan ilmu pengetahuan dan teknologi (IPTEK) dengan pendalaman iman dan takwa (IMTAK) secara seimbang melalui kurikulum terpadu berbasis pesantren.`,
  Tujuan: `1. Pembentukan Karakter & Akhlakul Karimah
– Terwujudnya pembiasaan ibadah harian (seperti shalat berjamaah, tadarus Al-Qur'an, dan dzikir) yang diikuti oleh 100% peserta didik sebagai bagian dari budaya pesantren.
– Terbentuknya lingkungan sekolah dan pesantren yang menerapkan nilai-nilai akhlakul karimah, kedisiplinan, dan kesopanan dalam interaksi harian.
2. Kualitas Pembelajaran Mendalam (Deep Learning)
– Terlaksananya proses pembelajaran berbasis deep learning (pemahaman mendalam, reflektif, dan kolaboratif) pada semua mata pelajaran guna meningkatkan ketuntasan hasil belajar siswa.
– Mendorong peningkatan prestasi akademik peserta didik sehingga mampu bersaing di jenjang pendidikan berikutnya.
3. Pengembangan Kreativitas & Inovasi
– Terfasilitasinya wadah pengembangan bakat, minat, dan ide-ide kreatif siswa melalui kegiatan ekstrakurikuler, riset sederhana, serta program kewirausahaan santri.
– Mampu menghasilkan produk karya kreatif atau inovasi berbasis sains/teknologi tepat guna yang diintegrasikan dengan nilai-nilai keislaman setiap tahunnya.
4. Kemandirian & Martabat Santri
– Terbentuknya karakter santri yang mandiri, memiliki jiwa kepemimpinan, dan percaya diri melalui pengelolaan organisasi siswa/santri serta pembiasaan hidup bermasyarakat di pesantren.
– Terwujudnya lulusan yang memiliki ketahanan moral (moral resilience) yang kuat, tidak mudah terpengaruh dampak negatif globalisasi, dan selalu menjaga nama baik almamater.
5. Integrasi IPTEK & IMTAK
– Terwujudnya kurikulum terpadu yang menyelaraskan ilmu pengetahuan umum (IPTEK) dengan pendalaman kitab kuning/ilmu agama (IMTAK).
– Meningkatnya literasi digital dan literasi keilmuan Islam pada peserta didik secara seimbang dan bertanggung jawab.`,
  Sambutan: `Assalamu’alaikum warahmatullahi wabarakatuh. Selamat datang di rumah kedua bagi putra-putri kita, SMP PGRI As Sarqowi. Setiap orang tua tentu mendambakan anak yang tidak hanya cerdas secara akademik, tetapi juga memiliki akhlak mulia dan fondasi agama yang kuat. Berdiri sejak tahun 2014 di Desa Sepanjang, Kecamatan Gondanglegi, SMP PGRI As Sarqowi hadir menjawab harapan tersebut dengan memadukan kurikulum pendidikan nasional dan nilai-nilai kepesantrenan yang terintegrasi langsung bersama Pondok Pesantren Sirojul Ulum As-Sarqowi. Dengan suasana belajar yang hangat dan kekeluargaan, setiap anak kami bimbing secara personal agar potensi serta karakternya tumbuh utuh. Mari bersinergi bersama kami — pintu sekolah dan pesantren kami selalu terbuka bagi Bapak/Ibu yang ingin menitipkan masa depan putra-putrinya di tempat yang aman, nyaman, dan penuh keberkahan. Wassalamu’alaikum warahmatullahi wabarakatuh. — Jainul Arifin, S.Pd., Kepala SMP PGRI As Sarqowi`,
  Sejarah: `Berdiri sejak tahun 2014 di Desa Sepanjang, Kecamatan Gondanglegi, SMP PGRI As Sarqowi memadukan kurikulum pendidikan nasional dan nilai-nilai kepesantrenan yang terintegrasi langsung bersama Pondok Pesantren Sirojul Ulum As-Sarqowi. Sekolah mulai beroperasi pada 2 September 2014 berdasarkan SK Operasional 420/062/421101/2014, sebagai sekolah swasta di bawah naungan Kementerian Pendidikan Dasar dan Menengah.`,
  'Foto Kepsek':
    'https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/kepsek-baru.jpg',
  'Hero Banner': '/images/hero.jpg',
  Logo: '/images/logo.png',
  'Jam Layanan': 'Senin–Jumat 07.00–15.00, Sabtu 08.00–12.00',
  Instagram: 'https://www.instagram.com/smppgriassarqowi/',
  TikTok: 'https://www.tiktok.com/@smpassarqowi01',
};

/** Berita TIDAK punya fallback — selalu [] bila Supabase belum terhubung. */
export const FALLBACK_BERITA: [] = [];

export const FALLBACK_GURU: Guru[] = [
  { id: 1, nama: 'Jainul Arifin, S.Pd.', jabatan: 'Kepala Sekolah', foto_url: '/images/guru-jainul-arifin.jpg', urutan: 1 },
  { id: 2, nama: 'Dina Maria Munika, S.Si', jabatan: 'Matematika', foto_url: '/images/guru-dina-maria-munika.jpg', urutan: 2 },
  { id: 3, nama: 'Rosita, S.Pd', jabatan: 'IPS', foto_url: '/images/guru-rosita.jpg', urutan: 3 },
  { id: 4, nama: 'Muhammad Hilal, M.Phil', jabatan: 'Bahasa Inggris', foto_url: '/images/guru-muhammad-hilal.jpg', urutan: 4 },
  { id: 5, nama: 'Nur Hasanah, S.Pd.I', jabatan: 'PAI', foto_url: '/images/guru-nur-hasanah.jpg', urutan: 5 },
  { id: 6, nama: 'Muhammad Al Barizi Syarifuddin, S.H', jabatan: 'Bahasa Jawa', foto_url: '/images/guru-muhammad-al-barizi-syarifuddin.png', urutan: 6 },
  { id: 7, nama: 'Eka Putri Vania, S.Pd', jabatan: 'Bahasa Indonesia', foto_url: '/images/guru-eka-putri-vania.png', urutan: 7 },
  { id: 8, nama: 'Uslifatul Hikmah', jabatan: 'Kitab Kuning', foto_url: null, urutan: 8 },
  { id: 9, nama: 'Muhammad Syahrul Faizin, S.Kom', jabatan: 'IPA', foto_url: '/images/guru-muhammad-syahrul-faizin.jpg', urutan: 9 },
  { id: 10, nama: 'Lisnawati Handayani', jabatan: 'PKN', foto_url: null, urutan: 10 },
  { id: 11, nama: 'Abdul Wahid Purnama', jabatan: 'PJOK', foto_url: '/images/guru-abdul-wahid-purnama.jpg', urutan: 11 },
  { id: 12, nama: 'Su’adah', jabatan: 'Bahasa Arab', foto_url: null, urutan: 12 },
  { id: 13, nama: 'Ahmad Zaky', jabatan: "Baca Tulis Al-Qur'an", foto_url: null, urutan: 13 },
];

export const FALLBACK_GALERI: Galeri[] = [
  { id: 1, judul: 'Pembelajaran Interaktif di Kelas', kategori: 'Pembelajaran', foto_url: '/images/galeri-pembelajaran.jpg', urutan: 1 },
  { id: 2, judul: 'Upacara Hari Santri', kategori: 'Kegiatan', foto_url: '/images/galeri-upacara-hari-santri.jpg', urutan: 2 },
  { id: 3, judul: 'Wisuda dan Pelepasan Siswa', kategori: 'Kegiatan', foto_url: '/images/galeri-wisuda.jpg', urutan: 3 },
  { id: 4, judul: 'Lomba Agustusan', kategori: 'Lomba', foto_url: '/images/galeri-lomba-agustusan.jpg', urutan: 4 },
  { id: 5, judul: 'Lomba Makan Kerupuk Agustusan', kategori: 'Lomba', foto_url: '/images/galeri-lomba-kerupuk.jpg', urutan: 5 },
  { id: 6, judul: 'Workshop Review KOSP — MKK Korwil Gondanglegi', kategori: 'Workshop', foto_url: '/images/galeri-workshop-kosp.jpg', urutan: 6 },
  { id: 7, judul: 'Papan Nama Sekolah', kategori: 'Sekolah', foto_url: '/images/galeri-papan-nama.jpg', urutan: 7 },
];

/**
 * Fasilitas — CONTOH AWAL, bukan data asli sekolah.
 * Di UI selalu diberi label contoh (lihat app/page.tsx). Jangan pernah
 * menampilkan daftar ini sebagai fakta resmi sarana sekolah.
 * Data asli fasilitas masih menunggu (lihat DATA_YANG_DIBUTUHKAN.md).
 */
export const FASILITAS_CONTOH = [
  { nama: 'Ruang Kelas', desc: 'Ruang belajar yang nyaman untuk kegiatan pembelajaran sehari-hari.', icon: '🏫' },
  { nama: 'Perpustakaan', desc: 'Koleksi buku pelajaran dan bacaan untuk mendukung literasi siswa.', icon: '📚' },
  { nama: 'Laboratorium Komputer', desc: 'Sarana praktik teknologi informasi dan komunikasi.', icon: '💻' },
  { nama: 'Musholla', desc: 'Tempat ibadah dan pembinaan keagamaan peserta didik.', icon: '🕌' },
  { nama: 'Lapangan Olahraga', desc: 'Area olahraga dan upacara untuk kegiatan siswa.', icon: '⚽' },
  { nama: 'Ruang UKS', desc: 'Layanan kesehatan dasar bagi peserta didik di sekolah.', icon: '🩺' },
];

/** Ekstrakurikuler — data ASLI (dokumen Daftar Guru + jadwal Semester Ganjil TA 2026/2027). */
export const EKSKUL = [
  { nama: 'Al-Qur’an dan Tahfidz Juz 30', desc: 'Menghafal dan mempelajari Al-Qur’an Juz 30, dibina oleh Ahmad Ainul Zaky, Abdul Wahid Purnama, dan Muhammad Syahrul Faizin.', icon: '📖' },
  { nama: 'Pagar Nusa', desc: 'Pencak silat dan pembinaan kedisiplinan, dengan kegiatan ekstra setiap Sabtu.', icon: '🥋' },
  { nama: 'Pramuka', desc: 'Membina kemandirian, kedisiplinan, dan kerja sama.', icon: '⛺' },
  { nama: 'Hadroh dan Al-Banjari', desc: 'Seni musik Islami dan shalawat.', icon: '🥁' },
];
