# Data yang Dibutuhkan — Website SMP PGRI AS SARQOWI

Daftar semua yang **belum diketahui** untuk situs ini. Tidak ada satu pun yang
boleh diisi dengan karangan — isi hanya dari dokumen/sumber resmi sekolah,
lalu perbarui Supabase dan deploy ulang.

| # | Data | Lokasi di situs / kode | Status |
|---|------|------------------------|--------|
| 1 | Daftar fasilitas asli sekolah (nama + deskripsi tiap sarana) | Tab "Sarana & Prasarana" (`lib/fallback.ts` → `FASILITAS_CONTOH`; saat ini 6 contoh umum berlabel contoh) | [ISI DULU] |
| 2 | Keputusan PPDB 2027/2028 (tanggal pendaftaran, biaya, jalur, berkas yang diperlukan) | Formulir PPDB + teks ajakan; saat ini formulir hanya mengumpulkan data tanpa menyebut tanggal/biaya | [ISI DULU — jangan dikarang] |
| 3 | Foto 4 guru yang masih kosong: Uslifatul Hikmah, Lisnawati Handayani, Su'adah, Ahmad Zaky | Tabel `guru` (`foto_url` NULL) + bucket `smp-assets` (`guru-uslifatul-hikmah.*`, dst.); kartu guru menampilkan inisial sampai fotonya ada | [ISI DULU] |
| 4 | Potret formal kepala sekolah | Foto saat ini (`kepsek.jpg` / `guru-jainul-arifin.jpg`) adalah close-up dari acara wisuda, bukan foto studio formal | [ISI DULU] |
| 5 | Tahun berdiri: 2005 (dokumen IDENTITAS SEKOLAH, diduga tahun yayasan) vs 2014 (sambutan + SK operasional) | Situs memakai 2014 (2 September 2014, SK 420/062/421101/2014); konflik belum diputuskan | [ISI DULU — putuskan dengan sekolah] |
| 6 | Apakah Ahmad Zaky (Baca Tulis Al-Qur'an) adalah orang yang sama dengan Ahmad Ainul Zaky (pembina tahfidz di jadwal)? | Daftar guru + ekstrakurikuler Tahfidz (menyebut "Ahmad Ainul Zaky") | [ISI DULU — konfirmasi] |
| 7 | Nama pembina ekstrakurikuler Pagar Nusa ("Pak Rizal" di jadwal) dan guru PAI "Muhammad Zaky" di jadwal — keduanya tidak ada di daftar guru resmi | Ekstrakurikuler Pagar Nusa (saat ini tanpa nama pembina); jadwal pelajaran | [ISI DULU — konfirmasi] |

## Data yang SUDAH dipakai (terverifikasi dari sumber yang ada)

- Identitas: SMP PGRI AS SARQOWI, NPSN 69855694, Swasta, naungan Kementerian Pendidikan dan Kebudayaan, operasional 2 September 2014, SK 420/062/421101/2014, Kepala Sekolah Jainul Arifin, S.Pd.
- Alamat: Jl. Pidek Sonokembang RT 01 RW 04, Desa Sepanjang, Kec. Gondanglegi, Kab. Malang, Jawa Timur. Email: smppgriassarqowi@gmail.com. Jam layanan Senin–Jumat 07.00–15.00, Sabtu 08.00–12.00.
- Media sosial: Instagram @smppgriassarqowi, TikTok @smpassarqowi01. Maps: https://maps.app.goo.gl/ptZVmnf5JmqXrCyy9.
- Visi baru (2 Des 2026, dari Visi_misi.docx): "Terwujudnya Insan Islami Cerdas, Kreatif, Inovatif, Bermartabat dan Berakhlakul Karimah Melalui Pembelajaran Mendalam." + 8 indikator; Misi 5 butir; Tujuan 5 kelompok. Ejaan sudah diperbaiki (Inovatif, Bermartabat, pembelajaran, bertakwa, akhlakul karimah).
- Sambutan lengkap Jainul Arifin, S.Pd.; Sejarah sejak 2014.
- 13 guru (9 berfoto, per 3 Des 2026) — lihat `assets-to-upload/README.md`.
- 2 berita asli: "Nobar dan Bedah Film 'The Timeliner' Peringati Hari Pahlawan" (10 Nov 2026) dan "Selamat Hari Guru Nasional 2026" (25 Nov 2026).
- 7 foto galeri asli dari folder Drive "Database Web SMP".
- 4 ekstrakurikuler asli: Al-Qur'an dan Tahfidz Juz 30, Pagar Nusa, Pramuka, Hadroh dan Al-Banjari.
- Jadwal pelajaran Semester Ganjil TA 2026/2027 (Waka Kurikulum Dina Maria M, S.Si, Juli 2026) — ditautkan sebagai file Drive.
- Terintegrasi dengan Pondok Pesantren Sirojul Ulum As-Sarqowi (https://assarqowi.ponpes.id) dan Yayasan Darul Ilmi Sonokembang (https://ydis.assarqowi.ponpes.id).
