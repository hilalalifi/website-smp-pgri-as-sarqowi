'use client';

import { useEffect, useState } from 'react';
import { BeritaModal } from '@/components/BeritaModal';
import { PpdbModal } from '@/components/PpdbModal';
import { POSTER_PPDB_ALT, POSTER_PPDB_URL } from '@/components/PosterPpdb';
import { Lightbox } from '@/components/Lightbox';
import { fetchBerita, fetchGaleri, fetchProfil, isSupabaseConfigured } from '@/lib/supabase';
import { FALLBACK_GALERI, FALLBACK_PROFIL } from '@/lib/fallback';
import { SITE } from '@/lib/site';
import { formatTanggal } from '@/lib/utils';
import type { Berita, Galeri, Profil } from '@/lib/types';

export function HomeClient({ initialBerita }: { initialBerita: Berita[] }) {
  const [profil, setProfil] = useState<Profil>(FALLBACK_PROFIL);
  const [berita, setBerita] = useState<Berita[]>(initialBerita);
  const [galeri, setGaleri] = useState<Galeri[]>(FALLBACK_GALERI);

  const [galeriFilter, setGaleriFilter] = useState('Semua');

  const [ppdbOpen, setPpdbOpen] = useState(false);
  const [beritaAktif, setBeritaAktif] = useState<Berita | null>(null);
  const [lightbox, setLightbox] = useState<Galeri | null>(null);
  const [toast, setToast] = useState('');
  const [beritaSlide, setBeritaSlide] = useState(0);
  const [galeriSlide, setGaleriSlide] = useState(0);

  const onGeser = (setter: (n: number) => void) => (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const kartu = el.firstElementChild as HTMLElement | null;
    if (!kartu) return;
    setter(Math.round(el.scrollLeft / (kartu.offsetWidth + 16)));
  };

  // Muat data dari Supabase (bila terkonfigurasi), menimpa data fallback —
  // pola yang sama dengan loadData() di situs Apps Script v8.
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    Promise.all([fetchProfil(), fetchBerita(), fetchGaleri()]).then(
      ([p, b, ga]) => {
        if (Object.keys(p).length) setProfil((prev) => ({ ...prev, ...p }));
        if (b.length) setBerita(b); // Segarkan dari data terbaru; data awal build tetap tampil bila fetch gagal.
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

  const galeriKategori = ['Semua', ...Array.from(new Set(galeri.map((g) => g.kategori || 'Kegiatan')))];
  const galeriTampil = galeri.filter((g) => galeriFilter === 'Semua' || (g.kategori || 'Kegiatan') === galeriFilter);

  return (
    <>
      {/* Kerangka (TopBar, Navbar, Footer, modal PPDB) kini di SiteShell (app/layout.tsx). */}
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
                href="/profil/"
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
              <a href="/profil/" className="mt-4 inline-block text-sm font-bold text-brand hover:underline">
                Lihat profil lengkap &rarr;
              </a>
            </article>
            <article className="fade-in rounded-2xl border border-slate-100 bg-white p-6 shadow-lg">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 text-xl text-gold" aria-hidden="true">&#128214;</span>
              <h2 className="mt-4 text-lg font-bold text-navy">Kurikulum &amp; Pembelajaran</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Kurikulum nasional yang terintegrasi dengan nilai kepesantrenan Pondok Pesantren
                Sirojul Ulum As-Sarqowi, dengan pembelajaran aktif dan kolaboratif.
              </p>
              <a
                href="/akademik/"
                className="mt-4 inline-block text-sm font-bold text-brand hover:underline"
              >
                Lihat Kurikulum kami &rarr;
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
                    ? 'Berita dan kegiatan terbaru sekolah akan tampil di halaman ini.'
                    : 'Berita dan kegiatan terbaru sekolah akan tampil di halaman ini.'}
                </p>
              </div>
            ) : (
              <>
                {/* Ponsel: kartu geser, gambar di atas */}
                <div className="md:hidden">
                  <div
                    onScroll={onGeser(setBeritaSlide)}
                    className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {berita.map((b) => (
                      <article key={b.id} className="fade-in flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow">
                        {b.gambar_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={b.gambar_url} alt="" className="aspect-video w-full object-cover" loading="lazy" />
                        ) : (
                          <div className="flex aspect-video w-full items-center justify-center bg-brand/10 text-4xl text-brand" aria-hidden="true">&#128196;</div>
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
                  <div className="mt-3 flex justify-center gap-1.5" aria-hidden="true">
                    {berita.map((b, i) => (
                      <span key={b.id} className={`h-2 rounded-full transition-all ${i === beritaSlide ? 'w-5 bg-brand' : 'w-2 bg-slate-300'}`} />
                    ))}
                  </div>
                </div>

                {/* Desktop: berita terbaru besar di kiri, berita sebelumnya di kanan */}
                <div className="mt-8 hidden gap-6 md:grid md:grid-cols-2 lg:gap-8">
                  <article className="fade-in flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow">
                    {berita[0].gambar_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={berita[0].gambar_url} alt="" className="aspect-video w-full object-cover" loading="lazy" />
                    ) : (
                      <div className="flex aspect-video w-full items-center justify-center bg-brand/10 text-5xl text-brand" aria-hidden="true">&#128196;</div>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="rounded-full bg-brand/10 px-2.5 py-1 font-bold text-brand">{berita[0].kategori || 'Pengumuman'}</span>
                        <span className="text-slate-500">{formatTanggal(berita[0].tanggal)}</span>
                      </div>
                      <h3 className="mt-3 text-xl font-extrabold leading-snug text-navy lg:text-2xl">{berita[0].judul}</h3>
                      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                        {(berita[0].isi || '').replace(/\s+/g, ' ').trim()}
                      </p>
                      <button
                        onClick={() => setBeritaAktif(berita[0])}
                        className="mt-4 self-start text-sm font-bold text-brand hover:underline"
                      >
                        Baca Selengkapnya &rarr;
                      </button>
                    </div>
                  </article>
                  <div className="flex flex-col gap-4">
                    {berita.slice(1).map((b) => (
                      <button
                        key={b.id}
                        onClick={() => setBeritaAktif(b)}
                        className="fade-in flex gap-4 rounded-2xl border border-slate-100 bg-white p-3 text-left shadow transition hover:shadow-md"
                      >
                        {b.gambar_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={b.gambar_url} alt="" className="h-24 w-32 shrink-0 rounded-xl object-cover" loading="lazy" />
                        ) : (
                          <div className="flex h-24 w-32 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-3xl text-brand" aria-hidden="true">&#128196;</div>
                        )}
                        <span className="flex min-w-0 flex-col">
                          <span className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="rounded-full bg-brand/10 px-2.5 py-1 font-bold text-brand">{b.kategori || 'Pengumuman'}</span>
                            <span className="text-slate-500">{formatTanggal(b.tanggal)}</span>
                          </span>
                          <span className="mt-2 line-clamp-2 font-bold leading-snug text-navy">{b.judul}</span>
                          <span className="mt-auto pt-2 text-sm font-bold text-brand">Selengkapnya &rarr;</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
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
                    ? 'Foto-foto kegiatan sekolah akan tampil di halaman ini.'
                    : 'Foto-foto kegiatan sekolah akan tampil di halaman ini.'}
                </p>
              </div>
            ) : (
              <>
                {/* Ponsel: foto geser */}
                <div className="md:hidden">
                  <div
                    onScroll={onGeser(setGaleriSlide)}
                    className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {galeriTampil.map((g) => (
                      <figure
                        key={g.id}
                        className="fade-in relative w-[85%] shrink-0 cursor-pointer snap-start overflow-hidden rounded-2xl border border-slate-100 shadow"
                        onClick={() => setLightbox(g)}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={g.foto_url || ''}
                          alt={g.judul || ''}
                          className="aspect-[4/3] w-full object-cover"
                          loading="lazy"
                        />
                        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-4 pt-10 text-white">
                          <span className="rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold">{g.kategori || 'Kegiatan'}</span>
                          <span className="mt-1.5 block text-sm font-bold leading-snug">{g.judul}</span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                  <div className="mt-3 flex justify-center gap-1.5" aria-hidden="true">
                    {galeriTampil.map((g, i) => (
                      <span key={g.id} className={`h-2 rounded-full transition-all ${i === galeriSlide ? 'w-5 bg-brand' : 'w-2 bg-slate-300'}`} />
                    ))}
                  </div>
                </div>

                {/* Desktop: hanya 6 gambar */}
                <div className="mt-6 hidden gap-4 md:grid md:grid-cols-3">
                  {galeriTampil.slice(0, 6).map((g) => (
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
              </>
            )}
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
            <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
              <div className="space-y-6">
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
                    Buka lokasi di Google Maps ↗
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
              <figure className="mx-auto w-full max-w-md md:max-w-none">
                <a href={POSTER_PPDB_URL} target="_blank" rel="noopener noreferrer" aria-label="Buka poster PPDB 2027/2028 ukuran penuh">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={POSTER_PPDB_URL}
                    alt={POSTER_PPDB_ALT}
                    className="w-full rounded-3xl border border-slate-100 shadow-xl"
                    loading="lazy"
                  />
                </a>
              </figure>
            </div>
          </div>
        </section>
      {/* ======================= MODAL ======================= */}
      {/* Modal PPDB di sini melayani tombol-tombol di beranda; tombol di
          TopBar/Navbar/Footer memakai salinan modal di SiteShell. */}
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
