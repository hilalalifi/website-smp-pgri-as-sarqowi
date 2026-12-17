// Konstanta situs — HANYA fakta yang sudah diverifikasi.
// Yang belum diketahui sengaja ditulis sebagai placeholder "[ISI DULU]",
// bukan dikarang. Lihat DATA_YANG_DIBUTUHKAN.md.

export const SITE = {
  name: 'SMP PGRI AS SARQOWI',
  tagline:
    'Terwujudnya Insan Islami Cerdas, Kreatif, Inovatif, Bermartabat dan Berakhlakul Karimah Melalui Pembelajaran Mendalam',
  domain: 'https://smp.assarqowi.ponpes.id',
  npsn: '69855694',
  status: 'Swasta',
  naungan: 'Kementerian Pendidikan Dasar dan Menengah',
  tanggalOperasional: '2 September 2014',
  skOperasional: '420/062/421101/2014',
  address:
    'Jl. Pidek Sonokembang RT 01 RW 04, Desa Sepanjang, Kec. Gondanglegi, Kab. Malang, Jawa Timur',
  addressShort: 'Jl. Pidek Sonokembang, Gondanglegi, Kab. Malang',
  kepalaSekolah: 'Jainul Arifin, S.Pd.',
  email: 'smppgriassarqowi@gmail.com',
  // Nomor WhatsApp pesantren — dicantumkan di situs SMP atas keputusan Muhammad 5 Des 2026.
  whatsapp: '0823-3535-6582',
  whatsappUrl: 'https://wa.me/6282335356582',
  jamLayanan: 'Senin–Jumat 07.00–15.00, Sabtu 08.00–12.00',
  mapsUrl: 'https://maps.app.goo.gl/ptZVmnf5JmqXrCyy9',
  // Embed Google Maps (tanpa API key) — sama seperti situs Apps Script v8.
  mapsEmbed:
    'https://maps.google.com/maps?q=Jl.%20Pidek%20Sonokembang%2C%20Sepanjang%2C%20Gondanglegi%2C%20Kab.%20Malang&t=&z=15&ie=UTF8&iwloc=&output=embed',
  // Jadwal pelajaran Semester Ganjil TA 2026/2027 (file di Drive, seperti v8).
  jadwalUrl:
    'https://drive.google.com/file/d/1NC4Y2LobrPuAVouvoPt25m_AFu9CN-gf/view',
  pesantrenUrl: 'https://assarqowi.ponpes.id',
  yayasanUrl: 'https://ydis.assarqowi.ponpes.id',
  social: {
    instagram: 'https://www.instagram.com/smppgriassarqowi/',
    tiktok: 'https://www.tiktok.com/@smpassarqowi01',
  },
};

export const NAV_LINKS = [
  { href: '/', label: 'Beranda' },
  { href: '/profil/', label: 'Profil' },
  { href: '/akademik/', label: 'Akademik' },
  { href: '/#kesiswaan', label: 'Kesiswaan' },
  { href: '/#informasi', label: 'Informasi' },
  { href: '/#kontak', label: 'Kontak' },
] as const;

export const GURU_NOTE =
  'Daftar guru di atas sesuai dokumen “Daftar Guru SMP PGRI AS SARQOWI” dari folder Drive sekolah. Foto sudah tersedia untuk kepala sekolah, Dina Maria Munika, Rosita, Muhammad Hilal, Nur Hasanah, Muhammad Al Barizi Syarifuddin, Eka Putri Vania, Muhammad Syahrul Faizin, dan Abdul Wahid Purnama; guru lainnya masih memakai inisial sampai fotonya ditambahkan ke folder Drive.';
