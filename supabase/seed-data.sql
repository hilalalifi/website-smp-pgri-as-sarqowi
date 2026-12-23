-- ==========================================================================
-- seed-data.sql — DATA ASLI website SMP PGRI AS SARQOWI.
--
-- Sumber: Sheet live (template-sheets, terverifikasi 3 Des 2026):
--   Profil_Sekolah.csv (11 baris), Berita_Pengumuman.csv (2 berita),
--   Guru_Staf.csv (13 guru), Galeri.csv (7 foto). PPDB.csv hanya header,
--   jadi tabel ppdb_registrations TIDAK di-seed.
-- Teks Visi/Misi/Tujuan/Sambutan/Sejarah dan isi berita disalin kata demi
-- kata dari CSV (termasuk ejaan yang sudah diperbaiki: Inovatif,
-- Bermartabat, pembelajaran, bertakwa, akhlakul karimah).
--
-- PENTING — SEBELUM MENJALANKAN:
--   1. URL foto di bawah memakai ref prbnetgagviszdxqxlcw = proyek Supabase
--      "website-pesantren-sirojul-ulum" (dipakai BERSAMA situs pesantren,
--      keputusan 3 Des 2026 — batas 2 proyek Free berlaku per akun).
--      Bila situs SMP suatu hari pindah ke proyek Supabase sendiri, ganti
--      ref itu di seluruh file ini dengan ref proyek baru.
--   2. Unggah dulu semua file foto ke bucket smp-assets (publik).
--      Daftar file: ../assets-to-upload/README.md (22 file: hero.jpg,
--      kepsek.jpg, logo.png, jadwal.jpg, 9 foto guru, 7 foto galeri,
--      2 gambar berita).
--      JANGAN ubah nama file saat mengunggah — nama di bawah ini harus sama.
--
-- IDEMPOTENT: aman dijalankan 2x tanpa duplikasi — memakai
-- INSERT ... ON CONFLICT DO NOTHING (profil: ON CONFLICT (key);
-- berita/guru/galeri mengandalkan unique index judul/nama di
-- supabase-setup.sql). TIDAK ADA baris [CONTOH] di file ini.
--
-- JANGAN PERNAH menaruh service_role key di file ini / repo GitHub.
-- ==========================================================================

-- --------------------------------------------------------------------------
-- 1. PROFIL — 11 baris (key/value). Foto Kepsek / Hero Banner / Logo
--    memakai URL bucket smp-assets (bukan lagi tautan Drive).
-- --------------------------------------------------------------------------
INSERT INTO public.profil (key, value)
VALUES ($$Visi$$, $$Terwujudnya Insan Islami Cerdas, Kreatif, Inovatif, Bermartabat dan Berakhlakul Karimah Melalui Pembelajaran Mendalam.

Indikator:
1. Terwujudnya pengembangan kurikulum yang berkualitas.
2. Terwujudnya proses pembelajaran aktif.
3. Terwujudnya lulusan yang cerdas dan berkompetitif, beriman dan bertakwa, serta berbudi pekerti luhur.
4. Terwujudnya kegiatan pengembangan diri.
5. Terwujudnya sarana dan prasarana serta media pendidikan seimbang dengan perkembangan iptek.
6. Terwujudnya optimalisasi tenaga kependidikan yang berkompeten, berdedikasi tinggi.
7. Terwujudnya manajemen pendidikan yang tanggap dan tangguh, serta optimalisasi partisipasi stakeholder.
8. Terwujudnya pengelolaan sumber dana dan biaya pendidikan yang memadai.$$)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.profil (key, value)
VALUES ($$Misi$$, $$1. Menanamkan Nilai Islam & Akhlakul Karimah — Membentuk karakter peserta didik yang taat beribadah, berbudi pekerti luhur, dan berakhlakul karimah melalui pengintegrasian kebiasaan dan budaya pondok pesantren dalam kehidupan sehari-hari.
2. Menyelenggarakan Pembelajaran Mendalam (Deep Learning) — Melaksanakan proses belajar mengajar yang berpusat pada siswa, bermakna, serta berbasis olah pikir dan olah rasa untuk melahirkan insan yang cerdas secara intelektual, emosional, dan spiritual.
3. Mengembangkan Kreativitas dan Inovasi — Mewujudkan lingkungan belajar yang mendorong peserta didik untuk berpikir kritis, kreatif, dan inovatif dalam memecahkan masalah serta siap menghadapi tantangan zaman tanpa kehilangan jati diri keislaman.
4. Membangun Martabat & Kemandirian Santri — Membina kedisiplinan, rasa percaya diri, dan kepemimpinan peserta didik guna membentuk generasi yang bermartabat, berdaya saing tinggi, dan berprinsip teguh.
5. Sinergi Budaya Pesantren dan IPTEK — Memadukan penguasaan ilmu pengetahuan dan teknologi (IPTEK) dengan pendalaman iman dan takwa (IMTAK) secara seimbang melalui kurikulum terpadu berbasis pesantren.$$)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.profil (key, value)
VALUES ($$Tujuan$$, $$1. Pembentukan Karakter & Akhlakul Karimah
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
– Meningkatnya literasi digital dan literasi keilmuan Islam pada peserta didik secara seimbang dan bertanggung jawab.$$)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.profil (key, value)
VALUES ($$Sambutan$$, $$Assalamu’alaikum warahmatullahi wabarakatuh. Selamat datang di rumah kedua bagi putra-putri kita, SMP PGRI As Sarqowi. Setiap orang tua tentu mendambakan anak yang tidak hanya cerdas secara akademik, tetapi juga memiliki akhlak mulia dan fondasi agama yang kuat. Berdiri sejak tahun 2014 di Desa Sepanjang, Kecamatan Gondanglegi, SMP PGRI As Sarqowi hadir menjawab harapan tersebut dengan memadukan kurikulum pendidikan nasional dan nilai-nilai kepesantrenan yang terintegrasi langsung bersama Pondok Pesantren Sirojul Ulum As-Sarqowi. Dengan suasana belajar yang hangat dan kekeluargaan, setiap anak kami bimbing secara personal agar potensi serta karakternya tumbuh utuh. Mari bersinergi bersama kami — pintu sekolah dan pesantren kami selalu terbuka bagi Bapak/Ibu yang ingin menitipkan masa depan putra-putrinya di tempat yang aman, nyaman, dan penuh keberkahan. Wassalamu’alaikum warahmatullahi wabarakatuh. — Jainul Arifin, S.Pd., Kepala SMP PGRI As Sarqowi$$)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.profil (key, value)
VALUES ($$Sejarah$$, $$Berdiri sejak tahun 2014 di Desa Sepanjang, Kecamatan Gondanglegi, SMP PGRI As Sarqowi memadukan kurikulum pendidikan nasional dan nilai-nilai kepesantrenan yang terintegrasi langsung bersama Pondok Pesantren Sirojul Ulum As-Sarqowi. Sekolah mulai beroperasi pada 2 September 2014 berdasarkan SK Operasional 420/062/421101/2014, sebagai sekolah swasta di bawah naungan Kementerian Pendidikan Dasar dan Menengah.$$)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.profil (key, value)
VALUES ($$Foto Kepsek$$, $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/kepsek-baru.jpg$$)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.profil (key, value)
VALUES ($$Hero Banner$$, $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/hero.jpg$$)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.profil (key, value)
VALUES ($$Logo$$, $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/logo.png$$)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.profil (key, value)
VALUES ($$Jam Layanan$$, $$Senin–Jumat 07.00–15.00, Sabtu 08.00–12.00$$)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.profil (key, value)
VALUES ($$Instagram$$, $$https://www.instagram.com/smppgriassarqowi/$$)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.profil (key, value)
VALUES ($$TikTok$$, $$https://www.tiktok.com/@smpassarqowi01$$)
ON CONFLICT (key) DO NOTHING;


-- --------------------------------------------------------------------------
-- 2. BERITA — 4 berita asli, status Publish, isi artikel lengkap.
-- --------------------------------------------------------------------------
INSERT INTO public.berita (tanggal, judul, kategori, isi, gambar_url, status)
VALUES (
  DATE $$2026-11-10$$,
  $$Nobar dan Bedah Film "The Timeliner" Peringati Hari Pahlawan$$,
  $$Kegiatan$$,
  $$Keluarga besar Pondok Pesantren Sirojul Ulum As Sarqowi menggelar acara Nobar dan Bedah Film "The Timeliner" bersama narasumber Ustadz Muhammad Al Barizi, dalam rangka memperingati Hari Pahlawan 10 November 2026.

Suasana malam itu terasa khidmat sekaligus emosional. Para santri, asatidz, dan santriwati tampak antusias menyimak setiap adegan, merenungkan kembali arti pengorbanan, serta belajar mencintai tanah air.

Film pendek ini mengisahkan perjalanan menembus waktu (time travel), di mana para pahlawan masa lalu dihadirkan untuk menyaksikan langsung Indonesia di masa kini. Film ini menyampaikan pesan mendalam agar generasi, khususnya para santri, senantiasa menghargai jasa pahlawan dan menjaga kemerdekaan dengan penuh semangat persatuan.

"Bangsa yang besar adalah bangsa yang menghargai jasa para pahlawannya."

Sumber: Instagram @smppgriassarqowi, 16 November 2026.$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/berita-nobar-hari-pahlawan.jpg$$,
  $$Publish$$
)
ON CONFLICT DO NOTHING;

INSERT INTO public.berita (tanggal, judul, kategori, isi, gambar_url, status)
VALUES (
  DATE $$2026-11-25$$,
  $$Selamat Hari Guru Nasional 2026$$,
  $$Pengumuman$$,
  $$SMP PGRI AS SARQOWI mengucapkan Selamat Hari Guru Nasional 2026 kepada seluruh guru. Dengan tema 'Guru Hebat, Indonesia Kuat', peringatan tahun ini menjadi saat yang tepat untuk mengenang jasa para pendidik yang setiap hari membimbing para siswa dengan sabar dan penuh keteladanan.

Perjalanan setiap santri tidak lepas dari kesabaran para guru dan doa mereka yang terus mengalir tanpa henti. Semoga Allah membalas setiap jerih payah dan kesabaran para guru dengan pahala yang berlipat ganda, serta melimpahkan keberkahan dalam kehidupan mereka di dunia dan akhirat.

Sebagaimana sabda Rasulullah SAW, 'Barangsiapa yang menempuh jalan untuk mencari ilmu, maka Allah akan memudahkan baginya jalan menuju surga.' (HR. Muslim)

Terima kasih atas segala ilmu, bimbingan, dan doa yang tidak pernah berhenti. Semoga Allah SWT senantiasa merahmati para guru kami.$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/berita-hari-guru-2026.jpg$$,
  $$Publish$$
)
ON CONFLICT DO NOTHING;

INSERT INTO public.berita (tanggal, judul, kategori, isi, gambar_url, status)
VALUES (
  DATE $$2026-12-05$$,
  $$Selamat Menjalani Sumatif Akhir Semester (SAS) Ganjil Tahun Ajaran 2026/2027$$,
  $$Pengumuman$$,
  $$Gondanglegi, Malang – Keluarga besar SMP PGRI As Sarqowi mengucapkan selamat menempuh Sumatif Akhir Semester (SAS) Ganjil Tahun Ajaran 2026/2027 kepada seluruh peserta didik.

Berdasarkan jadwal resmi yang telah ditetapkan oleh panitia sekolah, pelaksanaan SAS Ganjil akan berlangsung mulai hari Senin, 07 Desember hingga Sabtu, 12 Desember 2026. Adapun bagi peserta didik yang memerlukan perbaikan nilai, ujian remidi akan dilaksanakan pada tanggal 14 – 19 Desember 2026 sesuai dengan jadwal masing-masing kelas.

Guna membentuk karakter yang religius dan memberikan ketenangan batin sebelum mengerjakan soal, seluruh peserta didik diharapkan hadir tepat waktu. Sesuai dengan agenda rutin sekolah, kegiatan setiap harinya akan diawali dengan Sholat Dhuha dan berdoa bersama pada pukul 07.30 – 07.50 WIB sebelum ujian sesi pertama dimulai.

Momentum evaluasi akhir semester ini bukan sekadar untuk mengukur capaian akademik selama satu semester ke belakang, melainkan juga sebagai sarana melatih kedisiplinan, tanggung jawab, serta integritas.

Kepada seluruh siswa-siswi SMP PGRI Assarqowi:

"Persiapkan diri dengan sebaik-baiknya, jaga kesehatan, junjung tinggi kejujuran dalam setiap pengerjaan soal, dan tetaplah percaya diri. Semoga Allah SWT senantiasa memberikan kemudahan, kelancaran, serta hasil prestasi yang terbaik bagi kalian semua."

Selamat berjuang dan sukses selalu!$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/berita-sas-ganjil-2026-2027-v2.jpg$$,
  $$Publish$$
)
ON CONFLICT DO NOTHING;

INSERT INTO public.berita (tanggal, judul, kategori, isi, gambar_url, status)
VALUES (
  DATE $$2026-12-16$$,
  $$SAS Ganjil 2026/2027 Sudah Usai$$,
  $$Kegiatan$$,
  $$Alhamdulillah, Sumatif Akhir Semester (SAS) Ganjil Tahun Ajaran 2026/2027 di SMP PGRI AS SARQOWI telah selesai dilaksanakan. Rangkaian ujian berlangsung selama enam hari, Senin–Sabtu, 7–12 Desember 2026.

Selama SAS, setiap pagi diawali dengan Sholat Dhuha dan berdoa bersama pukul 07.30–07.50 WIB, kemudian dilanjutkan dengan pengerjaan soal di kelas masing-masing. Para siswa mengikuti ujian dengan tertib dan penuh kesungguhan — fokus, tenang, dan diawali bismillah — sebagaimana tampak dalam dokumentasi foto kegiatan ini.

Terima kasih kepada seluruh siswa, Bapak/Ibu guru, dan orang tua/wali yang telah mendukung kelancaran SAS.

Semoga ikhtiar anak-anak selama satu semester ini berbuah hasil terbaik, dan menjadi bekal untuk melangkah ke semester genap dengan lebih baik. Tetap semangat belajar!$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/berita-dokumentasi-sas-ganjil-2026-2027.jpg$$,
  $$Publish$$
)
ON CONFLICT DO NOTHING;

INSERT INTO public.berita (tanggal, judul, kategori, isi, gambar_url, status)
VALUES (
  DATE $$2026-12-18$$,
  $$Inna Lillahi wa Inna Ilaihi Raji'un — KH. Chofi Berpulang ke Rahmatullah$$,
  $$Berita$$,
  $$إِنَّا لِلَّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ

Keluarga besar SMP PGRI AS SARQOWI berduka cita yang sedalam-dalamnya atas wafatnya guru dan pengasuh kami, KH. Chofi. Beliau telah berpulang ke rahmatullah, meninggalkan duka yang mendalam bagi para santri, alumni, wali santri, dan masyarakat Dusun Sonokembang serta Desa Sepanjang, Gondanglegi.

Jenazah beliau diantar ke peristirahatan terakhir diiringi ratusan pelayat — para santri, alumni, tokoh masyarakat, dan warga sekitar — yang berjalan bersama mengusung jenazah dengan penuh khidmat. Kehadiran begitu banyak pelayat menjadi saksi betapa besar cinta dan penghormatan masyarakat kepada beliau semasa hidupnya.

KH. Chofi lahir di Malang pada 1 Maret 1957. Beliau menempuh pendidikan di Pondok Pesantren Raudlatul Ulum I Ganjaran pada 1971–1989, kemudian meraih gelar sarjana Tarbiyah dari Universitas Sunan Giri pada 1986. Pada 4 Januari 2002, beliau mendirikan Pondok Pesantren Sirojul Ulum As-Sarqowi di atas tanah wakaf di Dusun Sonokembang, dan mengasuhnya dengan penuh keteladanan hingga akhir hayat beliau. Di bawah asuhan beliau, pesantren ini tumbuh dan menaungi Madrasah Diniyah, SMP PGRI As Sarqowi, Madrasah Aliyah, serta TPQ Raudlatul Ulum, di bawah Yayasan Darul Ilmi Sonokembang.

Selain mengasuh pesantren, beliau juga aktif membina masyarakat, di antaranya melalui Ranting NU Sepanjang dan Karang Taruna, serta mendampingi pemberdayaan para petani di sekitar pesantren. Kesederhanaan, keikhlasan, dan keteladanan beliau akan selalu menjadi bekal dan cahaya bagi kami yang ditinggalkan.

اَللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ، وَاخْتِمْ لَهُ بِحُسْنِ الْخَاتِمَةِ

Kami memohon keikhlasan Bapak/Ibu serta seluruh sahabat untuk mendoakan beliau: semoga Allah SWT mengampuni segala dosa dan khilaf beliau, menerima seluruh amal ibadahnya, melapangkan kuburnya, dan menempatkannya di tempat terbaik di sisi-Nya. Kepada keluarga yang ditinggalkan, semoga Allah SWT menganugerahkan kesabaran, ketabahan, dan keikhlasan. Aamiin ya Rabbal 'alamin.

Selamat jalan, Kiai. Ilmu dan keteladanan Panjenengan akan terus hidup dalam langkah para santri.$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/berita-duka-kh-chofi.jpg$$,
  $$Publish$$
)
ON CONFLICT DO NOTHING;


-- --------------------------------------------------------------------------
-- 3. GURU — 13 guru, urutan sesuai Sheet Guru_Staf (1–13).
--    foto_url NULL untuk 4 guru yang belum punya foto: Uslifatul Hikmah,
--    Lisnawati Handayani, Su’adah, Ahmad Zaky.
-- --------------------------------------------------------------------------
INSERT INTO public.guru (nama, jabatan, foto_url, urutan)
VALUES (
  $$Jainul Arifin, S.Pd.$$,
  $$Kepala Sekolah$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/guru-jainul-arifin.jpg$$,
  1
)
ON CONFLICT DO NOTHING;

INSERT INTO public.guru (nama, jabatan, foto_url, urutan)
VALUES (
  $$Dina Maria Munika, S.Si$$,
  $$Matematika$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/guru-dina-maria-munika.jpg$$,
  2
)
ON CONFLICT DO NOTHING;

INSERT INTO public.guru (nama, jabatan, foto_url, urutan)
VALUES (
  $$Rosita, S.Pd$$,
  $$IPS$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/guru-rosita.jpg$$,
  3
)
ON CONFLICT DO NOTHING;

INSERT INTO public.guru (nama, jabatan, foto_url, urutan)
VALUES (
  $$Muhammad Hilal, M.Phil$$,
  $$Bahasa Inggris$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/guru-muhammad-hilal.jpg$$,
  4
)
ON CONFLICT DO NOTHING;

INSERT INTO public.guru (nama, jabatan, foto_url, urutan)
VALUES (
  $$Nur Hasanah, S.Pd.I$$,
  $$PAI$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/guru-nur-hasanah.jpg$$,
  5
)
ON CONFLICT DO NOTHING;

INSERT INTO public.guru (nama, jabatan, foto_url, urutan)
VALUES (
  $$Muhammad Al Barizi Syarifuddin, S.H$$,
  $$Bahasa Jawa$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/guru-muhammad-al-barizi-syarifuddin.png$$,
  6
)
ON CONFLICT DO NOTHING;

INSERT INTO public.guru (nama, jabatan, foto_url, urutan)
VALUES (
  $$Eka Putri Vania, S.Pd$$,
  $$Bahasa Indonesia$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/guru-eka-putri-vania.png$$,
  7
)
ON CONFLICT DO NOTHING;

INSERT INTO public.guru (nama, jabatan, foto_url, urutan)
VALUES (
  $$Uslifatul Hikmah$$,
  $$Kitab Kuning$$,
  NULL,
  8
)
ON CONFLICT DO NOTHING;

INSERT INTO public.guru (nama, jabatan, foto_url, urutan)
VALUES (
  $$Muhammad Syahrul Faizin, S.Kom$$,
  $$IPA$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/guru-muhammad-syahrul-faizin.jpg$$,
  9
)
ON CONFLICT DO NOTHING;

INSERT INTO public.guru (nama, jabatan, foto_url, urutan)
VALUES (
  $$Lisnawati Handayani$$,
  $$PKN$$,
  NULL,
  10
)
ON CONFLICT DO NOTHING;

INSERT INTO public.guru (nama, jabatan, foto_url, urutan)
VALUES (
  $$Abdul Wahid Purnama$$,
  $$PJOK$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/guru-abdul-wahid-purnama.jpg$$,
  11
)
ON CONFLICT DO NOTHING;

INSERT INTO public.guru (nama, jabatan, foto_url, urutan)
VALUES (
  $$Su’adah$$,
  $$Bahasa Arab$$,
  NULL,
  12
)
ON CONFLICT DO NOTHING;

INSERT INTO public.guru (nama, jabatan, foto_url, urutan)
VALUES (
  $$Ahmad Zaky$$,
  $$Baca Tulis Al-Qur'an$$,
  NULL,
  13
)
ON CONFLICT DO NOTHING;


-- --------------------------------------------------------------------------
-- 4. GALERI — 7 foto, urutan sesuai Sheet Galeri (1–7).
-- --------------------------------------------------------------------------
INSERT INTO public.galeri (judul, kategori, foto_url, urutan)
VALUES (
  $$Pembelajaran Interaktif di Kelas$$,
  $$Pembelajaran$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/galeri-pembelajaran.jpg$$,
  1
)
ON CONFLICT DO NOTHING;

INSERT INTO public.galeri (judul, kategori, foto_url, urutan)
VALUES (
  $$Upacara Hari Santri$$,
  $$Kegiatan$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/galeri-upacara-hari-santri.jpg$$,
  2
)
ON CONFLICT DO NOTHING;

INSERT INTO public.galeri (judul, kategori, foto_url, urutan)
VALUES (
  $$Wisuda dan Pelepasan Siswa$$,
  $$Kegiatan$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/galeri-wisuda.jpg$$,
  3
)
ON CONFLICT DO NOTHING;

INSERT INTO public.galeri (judul, kategori, foto_url, urutan)
VALUES (
  $$Lomba Agustusan$$,
  $$Lomba$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/galeri-lomba-agustusan.jpg$$,
  4
)
ON CONFLICT DO NOTHING;

INSERT INTO public.galeri (judul, kategori, foto_url, urutan)
VALUES (
  $$Lomba Makan Kerupuk Agustusan$$,
  $$Lomba$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/galeri-lomba-kerupuk.jpg$$,
  5
)
ON CONFLICT DO NOTHING;

INSERT INTO public.galeri (judul, kategori, foto_url, urutan)
VALUES (
  $$Workshop Review KOSP — MKK Korwil Gondanglegi$$,
  $$Workshop$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/galeri-workshop-kosp.jpg$$,
  6
)
ON CONFLICT DO NOTHING;

INSERT INTO public.galeri (judul, kategori, foto_url, urutan)
VALUES (
  $$Papan Nama Sekolah$$,
  $$Sekolah$$,
  $$https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/galeri-papan-nama.jpg$$,
  7
)
ON CONFLICT DO NOTHING;


-- --------------------------------------------------------------------------
-- SELESAI. ppdb_registrations TIDAK di-seed — isinya hanya berasal dari
-- formulir PPDB situs yang sebenarnya.
-- --------------------------------------------------------------------------