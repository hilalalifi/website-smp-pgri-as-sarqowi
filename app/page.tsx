'use client';

import { useEffect, useState } from 'react';
import { TopBar } from '@/components/TopBar';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProfilModal } from '@/components/ProfilModal';
import { BeritaModal } from '@/components/BeritaModal';
import { PpdbModal } from '@/components/PpdbModal';
import { Lightbox } from '@/components/Lightbox';
import { fetchBerita, fetchGaleri, fetchGuru, fetchProfil, isSupabaseConfigured } from '@/lib/supabase';
import { EKSKUL, FALLBACK_BERITA, FALLBACK_GALERI, FALLBACK_GURU, FALLBACK_PROFIL, FASILITAS_CONTOH } from '@/lib/fallback';
import { GURU_NOTE, SITE } from '@/lib/site';
import { formatTanggal, initials } from '@/lib/utils';
import type { Berita, Galeri, Guru, Profil } from '@/lib/types';

type TabId = 'guru' | 'fasilitas' | 'ekskul';

/** Sambutan singkat di section Profil — sama seperti situs v8 (berhenti di akhir kalimat kedua). */
function sambutanSingkat(sambutan: string): string {
  const marker = 'As-Sarqowi.';
  const idx = sambutan.indexOf(marker);
  if (idx === -1) return sambutan;
  return sambutan.slice(0, idx + marker.length);
}

export default function HomePage() {
  const [profil, setProfil] = useState<Profil>(FALLBACK_PROFIL);
  const [berita, setBerita] = useState<Berita[]>(FALLBACK_BERITA);
  const [guru, setGuru] = useState<Guru[]>(FALLBACK_GURU);
  const [galeri, setGaleri] = useState<Galeri[]>(FALLBACK_GALERI);

  const [tab, setTab] = useState<TabId>('guru');
  const [galeriFilter, setGaleriFilter] = useState('Semua');

  const [profilOpen, setProfilOpen] = useState(false);
  const [ppdbOpen, setPpdbOpen] = useState(false);
  const [beritaAktif, setBeritaAktif] = useState<Berita | null>(null);
  const [lightbox, setLightbox] = useState<Galeri | null>(null);
  const [toast, setToast] = useState('');

  // Muat data dari Supabase (bila terkonfigurasi), menimpa data fallback —
  // pola yang sama dengan loadData() di situs Apps Script v8.
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    Promise.all([fetchProfil(), fetchBerita(), fetchGuru(), fetchGaleri()]).then(
      ([p, b, g, ga]) => {
        if (Object.keys(p).length) setProfil((prev) => ({ ...prev, ...p }));
        setBerita(b); // Berita TIDAK memakai fallback: kosong berarti empty state.
        if (g.length) setGuru(g);
        if (ga.length) setGaleri(ga);
      },
    );
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const visi = profil['Visi'] ?? '';
  const heroTitle = visi.split('\n')[0] || SITE.tagline;
  const heroBanner = profil['Hero Banner'] || '/images/hero.jpg';
  const logoUrl = profil['Logo'] || '/images/logo.png';
  const fotoKepsek = profil['Foto Kepsek'] || '/images/kepsek.jpg';
  const sambutan = profil['Sambutan'] ?? '';

  const galeriKategori = ['Semua', ...Array.from(new Set(galeri.map((g) => g.kategori || 'Kegiatan')))];
  const galeriTampil = galeri.filter((g) => galeriFilter === 'Semua' || (g.kategori || 'Kegiatan') === galeriFilter);

  const tabBtn = (id: TabId, label: string) => (
    <button
      key={id}
      onClick={() => setTab(id)}
      role="tab"
      aria-selected={tab === id}
      className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${
        tab === id ? 'border-brand bg-brand text-white' : 'border-slate-300 bg-white text-slate-700'
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      <TopBar logoUrl={logoUrl} onOpenPpdb={() => setPpdbOpen(true)} />
      <Navbar onOpenPpdb={() => setPpdbOpen(true)} />

      <main>
        {/* ======================= HERO ======================= */}
        <section
          id="beranda"
          className="text-white"
          style={{
            backgroundImage: `linear-gradient(rgba(15,23,42,.82), rgba(153,27,27,.55)), url('${heroBanner}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="mx-auto max-w-7xl px-4 pb-28 pt-16 sm:pb-32 sm:pt-24">
            <span className="inline-block rounded-full bg-gold px-3 py-1.5 text-xs font-bold tracking-wide text-white">
              PPDB &middot; SEKOLAH SWASTA &middot; GONDANGLEGI, MALANG
            </span>
            <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
              {heroTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
              SMP PGRI AS SARQOWI — di Desa Sepanjang, Kecamatan Gondanglegi, Kabupaten Malang —
              memadukan kurikulum pendidikan nasional dengan nilai-nilai kepesantrenan Pondok
              Pesantren Sirojul Ulum As-Sarqowi.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => setPpdbOpen(true)}
                className="rounded-full bg-gold px-6 py-3.5 font-bold text-white shadow-lg transition hover:bg-amber-500"
              >
                Daftar PPDB Online
              </button>
              <a
                href="#profil"
                className="rounded-full border border-white/40 bg-white/10 px-6 py-3.5 font-semibold text-white transition hover:bg-white/20"
              >
                Kenali Sekolah Kami
              </a>
            </div>
          </div>
        </section>

        {/* ======================= 3 KARTU CEPAT ======================= */}
        <section className="relative z-10 mx-auto -mt-16 max-w-7xl px-4 sm:-mt-20">
          <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
            <article className="fade-in rounded-2xl border border-slate-100 bg-white p-6 shadow-lg">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-xl text-brand" aria-hidden="true">&#128196;</span>
              <h2 className="mt-4 text-lg font-bold text-navy">Identitas &amp; Legalitas</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                NPSN <strong className="text-navy">{SITE.npsn}</strong>
                <br />
                SK Operasional <strong className="text-navy">{SITE.skOperasional}</strong>
                <br />
                Operasional sejak {SITE.tanggalOperasional} &middot; Naungan {SITE.naungan}.
              </p>
              <button onClick={() => setProfilOpen(true)} className="mt-4 text-sm font-bold text-brand hover:underline">
                Lihat profil lengkap &rarr;
              </button>
            </article>
            <article className="fade-in rounded-2xl border border-slate-100 bg-white p-6 shadow-lg">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 text-xl text-gold" aria-hidden="true">&#128214;</span>
              <h2 className="mt-4 text-lg font-bold text-navy">Kurikulum &amp; Pembelajaran</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Kurikulum nasional yang terintegrasi dengan nilai kepesantrenan Pondok Pesantren
                Sirojul Ulum As-Sarqowi, dengan pembelajaran aktif dan kolaboratif.
              </p>
              <a
                href={SITE.jadwalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-bold text-brand hover:underline"
              >
                Lihat jadwal pelajaran &rarr;
              </a>
            </article>
            <article className="fade-in rounded-2xl border border-slate-100 bg-white p-6 shadow-lg">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy/10 text-xl text-navy" aria-hidden="true">&#9993;</span>
              <h2 className="mt-4 text-lg font-bold text-navy">Layanan Informasi / PPDB</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Pendaftaran peserta didik baru secara daring. Isi formulir online — panitia akan
                menghubungi melalui email.
              </p>
              <button onClick={() => setPpdbOpen(true)} className="mt-4 text-sm font-bold text-brand hover:underline">
                Buka formulir PPDB &rarr;
              </button>
            </article>
          </div>
        </section>

        {/* ======================= SAMBUTAN & PROFIL SINGKAT ======================= */}
        <section id="profil" className="bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:py-20 lg:grid-cols-2">
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={fotoKepsek}
                alt={`Kepala Sekolah SMP PGRI AS SARQOWI, ${SITE.kepalaSekolah}`}
                className="aspect-[4/5] max-h-[560px] w-full rounded-3xl object-cover object-top shadow-xl"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-navy/90 px-5 py-4 text-white backdrop-blur sm:right-auto">
                <p className="font-bold">{SITE.kepalaSekolah}</p>
                <p className="text-sm text-slate-300">Kepala Sekolah SMP PGRI AS SARQOWI</p>
              </div>
            </div>
            <div>
              <span className="text-sm font-bold tracking-widest text-brand">SAMBUTAN KEPALA SEKOLAH</span>
              <h2 className="mt-2 text-2xl font-extrabold leading-snug text-navy sm:text-3xl">
                Selamat Datang di Rumah Kedua bagi Putra-Putri Kita
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">{sambutanSingkat(sambutan)}</p>
              <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                <div className="rounded-xl bg-canvas p-4"><p className="font-bold text-navy">NPSN</p><p className="mt-1 text-slate-600">{SITE.npsn}</p></div>
                <div className="rounded-xl bg-canvas p-4"><p className="font-bold text-navy">Berdiri / Operasional</p><p className="mt-1 text-slate-600">{SITE.tanggalOperasional}</p></div>
                <div className="rounded-xl bg-canvas p-4"><p className="font-bold text-navy">Status</p><p className="mt-1 text-slate-600">{SITE.status} &middot; Kemendikbud</p></div>
                <div className="rounded-xl bg-canvas p-4"><p className="font-bold text-navy">Lokasi</p><p className="mt-1 text-slate-600">Desa Sepanjang, Gondanglegi, Kab. Malang</p></div>
              </div>
              <button
                onClick={() => setProfilOpen(true)}
                className="mt-7 rounded-full bg-brand px-6 py-3 font-bold text-white transition hover:bg-brandDark"
              >
                Baca Profil Lengkap
              </button>
            </div>
          </div>
        </section>

        {/* ======================= BERITA, PENGUMUMAN & AGENDA ======================= */}
        <section id="informasi" className="bg-canvas">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="text-sm font-bold tracking-widest text-brand">INFORMASI SEKOLAH</span>
                <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
                  Berita, Pengumuman &amp; Agenda
                </h2>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                  Kabar terbaru dari SMP PGRI AS SARQOWI. Klik “Baca Selengkapnya” untuk membaca
                  artikel penuh.
                </p>
              </div>
              <span className="text-sm font-semibold text-slate-500">
                {berita.length ? `${berita.length} artikel` : ''}
              </span>
            </div>
            {berita.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
                <p className="font-bold text-navy">Belum ada berita yang diterbitkan.</p>
                <p className="mt-1 text-sm">
                  {isSupabaseConfigured
                    ? 'Panitia dapat menambahkan berita melalui dashboard Supabase (tabel berita, status Publish).'
                    : 'Hubungkan Supabase terlebih dahulu (isi .env.local) lalu terbitkan berita di tabel berita.'}
                </p>
              </div>
            ) : (
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {berita.map((b) => (
                  <article key={b.id} className="fade-in flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow">
                    {b.gambar_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={b.gambar_url} alt="" className="h-48 w-full object-cover" loading="lazy" />
                    ) : (
                      <div className="flex h-48 w-full items-center justify-center bg-brand/10 text-4xl text-brand" aria-hidden="true">&#128196;</div>
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="rounded-full bg-brand/10 px-2.5 py-1 font-bold text-brand">{b.kategori || 'Pengumuman'}</span>
                        <span className="text-slate-500">{formatTanggal(b.tanggal)}</span>
                      </div>
                      <h3 className="mt-3 line-clamp-2 font-bold leading-snug text-navy">{b.judul}</h3>
                      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                        {(b.isi || '').replace(/\s+/g, ' ').trim()}
                      </p>
                      <button
                        onClick={() => setBeritaAktif(b)}
                        className="mt-4 self-start text-sm font-bold text-brand hover:underline"
                      >
                        Baca Selengkapnya &rarr;
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ======================= DIREKTORI GURU & FASILITAS (TABS) ======================= */}
        <section id="akademik" className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
            <span className="text-sm font-bold tracking-widest text-brand">AKADEMIK &amp; KESISWAAN</span>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
              Guru, Fasilitas &amp; Ekstrakurikuler
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Kenali tenaga pendidik kami, sarana belajar yang tersedia, dan kegiatan pengembangan
              diri siswa di luar kelas.
            </p>

            <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Direktori sekolah">
              {tabBtn('guru', 'Tenaga Pendidik')}
              {tabBtn('fasilitas', 'Sarana & Prasarana')}
              {tabBtn('ekskul', 'Ekstrakurikuler')}
            </div>

            {/* Semua panel tab selalu ada di DOM (seperti situs v8) — hanya
                disembunyikan dengan class hidden — supaya kontennya ikut
                ter-render di HTML statis dan langsung tersedia. */}
            <div className={tab === 'guru' ? 'mt-8' : 'mt-8 hidden'}>
              <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                {guru.map((g) => (
                  <article key={g.id} className="fade-in rounded-2xl border border-slate-100 bg-canvas p-5 text-center">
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
            </div>

            <div className={tab === 'fasilitas' ? 'mt-8' : 'mt-8 hidden'}>
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {FASILITAS_CONTOH.map((f) => (
                  <article key={f.nama} className="rounded-2xl border border-slate-100 bg-canvas p-6">
                    <span className="text-2xl" aria-hidden="true">{f.icon}</span>
                    <h3 className="mt-3 font-bold text-navy">{f.nama}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Daftar fasilitas di atas adalah contoh awal — sesuaikan dengan kondisi sarana dan
                prasarana sekolah yang sebenarnya.
              </p>
            </div>

            <div className={tab === 'ekskul' ? 'mt-8' : 'mt-8 hidden'}>
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {EKSKUL.map((f) => (
                  <article key={f.nama} className="rounded-2xl border border-slate-100 bg-canvas p-6">
                    <span className="text-2xl" aria-hidden="true">{f.icon}</span>
                    <h3 className="mt-3 font-bold text-navy">{f.nama}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Daftar ekstrakurikuler di atas sesuai dokumen “Daftar Guru SMP PGRI AS SARQOWI”
                dan jadwal pelajaran Semester Ganjil TA 2026/2027.
              </p>
            </div>
          </div>
        </section>

        {/* ======================= GALERI ======================= */}
        <section id="kesiswaan" className="bg-canvas">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
            <span className="text-sm font-bold tracking-widest text-brand">DOKUMENTASI</span>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
              Galeri Prestasi &amp; Kegiatan
            </h2>
            <p className="mt-2 text-slate-600">
              Klik foto untuk memperbesar. Gunakan filter untuk melihat kategori tertentu.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {galeriKategori.map((c) => (
                <button
                  key={c}
                  onClick={() => setGaleriFilter(c)}
                  className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                    galeriFilter === c ? 'border-navy bg-navy text-white' : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            {galeri.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
                <p className="font-bold text-navy">Belum ada foto galeri.</p>
                <p className="mt-1 text-sm">
                  {isSupabaseConfigured
                    ? 'Panitia dapat menambahkan foto melalui dashboard Supabase (tabel galeri).'
                    : 'Hubungkan Supabase terlebih dahulu (isi .env.local) lalu isi tabel galeri.'}
                </p>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                {galeriTampil.map((g) => (
                  <figure
                    key={g.id}
                    className="group fade-in relative cursor-pointer overflow-hidden rounded-2xl border border-slate-100 shadow"
                    onClick={() => setLightbox(g)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.foto_url || ''}
                      alt={g.judul || ''}
                      className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-4 pt-10 text-white">
                      <span className="rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold">{g.kategori || 'Kegiatan'}</span>
                      <span className="mt-1.5 block text-sm font-bold leading-snug">{g.judul}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ======================= CTA PPDB ======================= */}
        <section className="bg-brand text-white">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-14 sm:py-16 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-extrabold leading-snug sm:text-3xl">
                Siap Bergabung dengan SMP PGRI AS SARQOWI?
              </h2>
              <p className="mt-2 max-w-2xl text-red-100">
                Pendaftaran peserta didik baru dibuka secara daring. Isi formulir online — tanpa
                perlu datang ke sekolah untuk tahap awal.
              </p>
            </div>
            <button
              onClick={() => setPpdbOpen(true)}
              className="shrink-0 rounded-full bg-gold px-7 py-3.5 font-bold text-white shadow-lg transition hover:bg-amber-500"
            >
              Daftar PPDB Online
            </button>
          </div>
        </section>

        {/* ======================= KONTAK ======================= */}
        <section id="kontak" className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
            <span className="text-sm font-bold tracking-widest text-brand">HUBUNGI KAMI</span>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">Kontak Sekolah</h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Untuk pertanyaan seputar PPDB, akademik, dan layanan sekolah, silakan hubungi kami
              melalui email atau isi formulir PPDB online.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-100 bg-canvas p-6">
                <h3 className="font-bold text-navy">Email Resmi</h3>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-2 inline-block break-all font-semibold text-brand hover:underline"
                >
                  {SITE.email}
                </a>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Alamat sekolah:
                  <br />
                  {SITE.address}
                </p>
                <p className="mt-3 text-sm text-slate-600">
                  Kepala Sekolah: <strong className="text-navy">{SITE.kepalaSekolah}</strong>
                  <br />
                  NPSN: <strong className="text-navy">{SITE.npsn}</strong>
                  <br />
                  Jam layanan: <strong className="text-navy">{SITE.jamLayanan}</strong>
                </p>
                <p className="mt-3 text-sm text-slate-600">
                  Media sosial:
                  <br />
                  <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
                    Instagram: @smppgriassarqowi
                  </a>
                  <br />
                  <a href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
                    TikTok: @smpassarqowi01
                  </a>
                </p>
                <p className="mt-3 text-sm">
                  <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-brand hover:underline">
                    Buka lokasi di Google Maps &nearr;
                  </a>
                </p>
              </div>
              <div className="rounded-2xl bg-navy p-6 text-white">
                <h3 className="font-bold">Pendaftaran Online</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Calon peserta didik baru dapat mendaftar langsung melalui formulir daring. Data
                  tersimpan otomatis di database sekolah.
                </p>
                <button
                  onClick={() => setPpdbOpen(true)}
                  className="mt-5 rounded-full bg-gold px-6 py-3 font-bold transition hover:bg-amber-500"
                >
                  Buka Formulir PPDB
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenPpdb={() => setPpdbOpen(true)} />

      {/* ======================= MODAL ======================= */}
      <ProfilModal open={profilOpen} onClose={() => setProfilOpen(false)} profil={profil} />
      <BeritaModal open={beritaAktif !== null} onClose={() => setBeritaAktif(null)} berita={beritaAktif} />
      <PpdbModal open={ppdbOpen} onClose={() => setPpdbOpen(false)} />
      <Lightbox
        open={lightbox !== null}
        onClose={() => setLightbox(null)}
        src={lightbox?.foto_url || ''}
        alt={lightbox?.judul || ''}
        caption={lightbox ? `${lightbox.judul || ''} — ${lightbox.kategori || 'Kegiatan'}` : ''}
      />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-[70] max-w-[92vw] -translate-x-1/2 rounded-full bg-navy px-5 py-3 text-center text-sm font-semibold text-white shadow-xl">
          {toast}
        </div>
      )}
    </>
  );
}
