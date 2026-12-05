'use client';

import { useState } from 'react';
import { useSiteData } from '@/lib/useSiteData';
import { EKSKUL, FASILITAS_CONTOH } from '@/lib/fallback';
import { GURU_NOTE } from '@/lib/site';
import { initials } from '@/lib/utils';

type AkademikTab = 'kurikulum' | 'tenaga-pendidik' | 'sarana-prasarana' | 'ekstrakurikuler';

const TABS: { id: AkademikTab; label: string }[] = [
  { id: 'kurikulum', label: 'Kurikulum' },
  { id: 'tenaga-pendidik', label: 'Tenaga Pendidik' },
  { id: 'sarana-prasarana', label: 'Sarana & Prasarana' },
  { id: 'ekstrakurikuler', label: 'Ekstrakurikuler' },
];

/** Dokumen Kurikulum SMP (DOCX) di bucket smp-assets — tautan unduh di tab Kurikulum. */
const KURIKULUM_DOC_URL =
  'https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/kurikulum-smp-2026-2027.docx';

/** Isi dokumen Kurikulum_SMP.docx — Kurikulum Merdeka (Fase D) TA 2026/2027. */
const KURIKULUM_ALASAN: { judul: string; isi: string }[] = [
  {
    judul: 'Sinergi Pendidikan Umum & Budaya Pesantren',
    isi: 'Berada di lingkungan yang terintegrasi dengan Pondok Pesantren Sirojul Ulum As-Sarqowi (dengan 90% siswa bermukim di asrama), kurikulum kami menanamkan nilai akhlakul karimah secara nyata melalui muatan lokal Aqidah Akhlaq dan Bahasa Jawa.',
  },
  {
    judul: 'Pendekatan Pembelajaran Mendalam (Deep Learning)',
    isi: 'Proses belajar tidak sekadar menghafal buku teks, melainkan berpusat pada siswa melalui eksplorasi, pemecahan masalah nyata, diskusi, serta Game-Based Learning (pembelajaran berbasis permainan edukatif) yang mindful (berkesadaran), meaningful (bermakna), dan joyful (menggembirakan).',
  },
  {
    judul: 'Capaian Numerasi 100% & Sekolah Berkemajuan',
    isi: 'Berdasarkan Rapor Pendidikan, 100% siswa SMP PGRI As Sarqowi telah mencapai standar kompetensi numerasi yang diharapkan (meningkat 18,18% dari tahun sebelumnya), serta berhasil meraih predikat Sekolah Berkemajuan.',
  },
  {
    judul: 'Lingkungan Belajar Asri & Kontekstual',
    isi: 'Terletak di kawasan pedesaan Gondanglegi yang tenang, sejuk, dan jauh dari kebisingan kota, alam sekitar dimanfaatkan langsung sebagai laboratorium hidup untuk pembelajaran berbasis proyek dan lingkungan.',
  },
  {
    judul: 'Rasio Kelas Ideal & Pendampingan Personal',
    isi: 'Jumlah siswa yang proporsional memungkinkan guru memberikan perhatian penuh secara personal, termasuk pendampingan khusus sesuai gaya belajar masing-masing anak (kinestetik, visual, maupun auditori).',
  },
];

const KURIKULUM_TABEL: { komponen: string; fokus: string[] }[] = [
  {
    komponen: 'Intrakurikuler (1.116 JP/Tahun)',
    fokus: [
      'Penguasaan 10 mata pelajaran nasional (PAI, PPKn, B. Indonesia, B. Inggris, Matematika, IPA, IPS, Seni Budaya & Prakarya, PJOK, Informatika) ditambah Muatan Lokal (Bahasa Jawa & Aqidah Akhlaq).',
    ],
  },
  {
    komponen: 'Projek Kokurikuler (360 JP/Tahun)',
    fokus: [
      'Pembelajaran kolaboratif lintas disiplin ilmu untuk menguatkan karakter bernalar kritis, mandiri, dan berakhlak mulia melalui 3 proyek utama: Kreasi Digital dengan Canva, Kampanye Santri Anti-Bullying, dan Gaya Hidup Berkelanjutan (Daur Ulang Limbah).',
    ],
  },
  {
    komponen: 'Program Unggulan & Ekstrakurikuler',
    fokus: [
      'Wajib: Seni Baca Al-Qur’an Metode Yanbu’a, Baca Tulis Kitab Kuning (Pegon Jawa, Fiqih, Aqidah, Nahwu, Tarikh), dan Pencak Silat Pagar Nusa.',
      'Pilihan & Bakat: Pelatihan Jurnalistik (bekerja sama dengan Universitas Al-Qolam), Seni Hadrah Al-Banjari, dan Bimbingan Prestasi.',
    ],
  },
  {
    komponen: 'Pembiasaan Religius Harian',
    fokus: [
      'Pembentukan karakter disiplin dan spiritual melalui Shalat Dhuha bersama, pembacaan Nadhom Imriti & Aqidatul Awam sebelum pelajaran dimulai, serta Shalat Dhuhur berjamaah.',
    ],
  },
];

const KURIKULUM_MITRA: { nama: string; isi: string }[] = [
  {
    nama: 'Universitas Al-Qolam',
    isi: 'Penguatan literasi, pelatihan jurnalistik, kepemimpinan, dan pengembangan kurikulum.',
  },
  {
    nama: 'Puskesmas Gondanglegi',
    isi: 'Pemantauan tumbuh kembang, penyuluhan kesehatan remaja, dan kampanye hidup sehat.',
  },
  {
    nama: 'BNN & Polsek Gondanglegi',
    isi: 'Edukasi dan pendampingan mewujudkan lingkungan sekolah yang aman dan bebas narkotika.',
  },
];

/**
 * Halaman Akademik — bertab seperti halaman Unit Kegiatan di situs yayasan:
 * tombol-tombol pil di atas, isi tab aktif tampil di kartu putih di bawah.
 */
export default function AkademikPage() {
  const [activeTab, setActiveTab] = useState<AkademikTab>('kurikulum');
  const { guru } = useSiteData();

  return (
    <div className="bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">Akademik</h1>
        <p className="mt-2 max-w-3xl text-slate-600">
          Kurikulum, tenaga pendidik, sarana dan prasarana, serta kegiatan ekstrakurikuler SMP
          PGRI AS SARQOWI — pilih tab untuk melihat rinciannya.
        </p>

        {/* Tab akademik */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Akademik">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={activeTab === t.id}
              onClick={() => setActiveTab(t.id)}
              className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
                activeTab === t.id
                  ? 'border-brand bg-brand text-white'
                  : 'border-brand bg-white text-brand hover:bg-brand/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Isi tab aktif */}
        <section className="mt-6 rounded-2xl bg-white p-6 shadow sm:p-8">
          {activeTab === 'kurikulum' && (
            <>
              <h2 className="text-2xl font-extrabold text-navy">Kurikulum</h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">
                SMP PGRI As Sarqowi menerapkan Kurikulum Merdeka (Fase D) Tahun Ajaran 2026/2027
                yang dirancang secara adaptif dan kontekstual. Kami memadukan penguasaan Ilmu
                Pengetahuan dan Teknologi (IPTEK) dengan pendalaman Iman dan Takwa (IMTAK) berbasis
                lingkungan pesantren, sehingga siswa tidak hanya unggul secara akademik, tetapi
                juga memiliki ketahanan moral yang kuat.
              </p>

              <h3 className="mt-8 text-lg font-bold text-navy">
                Mengapa Memilih Kurikulum SMP PGRI As Sarqowi?
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {KURIKULUM_ALASAN.map((a) => (
                  <article
                    key={a.judul}
                    className="rounded-2xl border border-slate-100 bg-canvas p-6"
                  >
                    <h4 className="font-bold leading-snug text-navy">{a.judul}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{a.isi}</p>
                  </article>
                ))}
              </div>

              <h3 className="mt-8 text-lg font-bold text-navy">
                Struktur &amp; Program Pembelajaran Unggulan
              </h3>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[560px] text-left text-sm leading-relaxed">
                  <thead>
                    <tr className="bg-navy text-white">
                      <th className="px-4 py-3 font-bold sm:px-5">Komponen Pembelajaran</th>
                      <th className="px-4 py-3 font-bold sm:px-5">Fokus &amp; Kegiatan Utama</th>
                    </tr>
                  </thead>
                  <tbody>
                    {KURIKULUM_TABEL.map((row) => (
                      <tr key={row.komponen} className="border-t border-slate-200 align-top">
                        <td className="px-4 py-4 font-bold text-navy sm:px-5">{row.komponen}</td>
                        <td className="px-4 py-4 text-slate-700 sm:px-5">
                          {row.fokus.map((par) => (
                            <p key={par.slice(0, 24)} className="mb-2 last:mb-0">
                              {par}
                            </p>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="mt-8 text-lg font-bold text-navy">
                Kemitraan Strategis untuk Ekosistem Belajar Terbaik
              </h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">
                Untuk memperkaya wawasan siswa dan menjamin lingkungan belajar yang aman serta
                sehat, SMP PGRI As Sarqowi menjalin kolaborasi aktif dengan berbagai institusi:
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {KURIKULUM_MITRA.map((m) => (
                  <article
                    key={m.nama}
                    className="rounded-2xl border border-slate-100 bg-canvas p-6"
                  >
                    <h4 className="font-bold leading-snug text-navy">{m.nama}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.isi}</p>
                  </article>
                ))}
              </div>

              <p className="mt-8 max-w-3xl leading-relaxed text-slate-700">
                Ingin mengetahui lebih lanjut mengenai jadwal kegiatan akademik atau pendaftaran
                peserta didik baru? Hubungi kami melalui email{' '}
                <a
                  href="mailto:smppgriassarqowi@gmail.com"
                  className="font-bold text-brand hover:underline"
                >
                  smppgriassarqowi@gmail.com
                </a>{' '}
                atau kunjungi langsung kampus kami di Sonokembang RT 01 RW 04, Desa Sepanjang,
                Kec. Gondanglegi, Kab. Malang.
              </p>
              <a
                href={KURIKULUM_DOC_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand/90"
              >
                Unduh Dokumen Kurikulum (DOCX) &darr;
              </a>
            </>
          )}

          {activeTab === 'tenaga-pendidik' && (
            <>
              <h2 className="text-2xl font-extrabold text-navy">Tenaga Pendidik</h2>
              <p className="mt-2 text-slate-600">
                Guru-guru SMP PGRI AS SARQOWI beserta mata pelajaran yang diampu.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                {guru.map((g) => (
                  <article
                    key={g.id}
                    className="fade-in rounded-2xl border border-slate-100 bg-canvas p-5 text-center"
                  >
                    {g.foto_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={g.foto_url}
                        alt={`Foto ${g.nama}`}
                        className="mx-auto h-20 w-20 rounded-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand text-xl font-extrabold text-white">
                        {initials(g.nama)}
                      </span>
                    )}
                    <h3 className="mt-4 font-bold leading-snug text-navy">{g.nama}</h3>
                    <p className="mt-1 text-sm text-slate-600">{g.jabatan || ''}</p>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">{GURU_NOTE}</p>
            </>
          )}

          {activeTab === 'sarana-prasarana' && (
            <>
              <h2 className="text-2xl font-extrabold text-navy">Sarana &amp; Prasarana</h2>
              <p className="mt-2 text-slate-600">
                Sarana dan prasarana belajar yang tersedia di SMP PGRI AS SARQOWI.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {FASILITAS_CONTOH.map((f) => (
                  <article key={f.nama} className="rounded-2xl border border-slate-100 bg-canvas p-6">
                    <span className="text-2xl" aria-hidden="true">
                      {f.icon}
                    </span>
                    <h3 className="mt-3 font-bold text-navy">{f.nama}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Daftar fasilitas di atas adalah contoh awal — sesuaikan dengan kondisi sarana dan
                prasarana sekolah yang sebenarnya.
              </p>
            </>
          )}

          {activeTab === 'ekstrakurikuler' && (
            <>
              <h2 className="text-2xl font-extrabold text-navy">Ekstrakurikuler</h2>
              <p className="mt-2 text-slate-600">
                Kegiatan pengembangan diri siswa di luar kelas.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {EKSKUL.map((f) => (
                  <article key={f.nama} className="rounded-2xl border border-slate-100 bg-canvas p-6">
                    <span className="text-2xl" aria-hidden="true">
                      {f.icon}
                    </span>
                    <h3 className="mt-3 font-bold text-navy">{f.nama}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Daftar ekstrakurikuler di atas sesuai dokumen “Daftar Guru SMP PGRI AS SARQOWI”
                dan jadwal pelajaran Semester Ganjil TA 2026/2027.
              </p>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
