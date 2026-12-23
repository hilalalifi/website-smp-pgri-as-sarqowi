'use client';

import { useState } from 'react';
import { useSiteData } from '@/lib/useSiteData';
import { SITE } from '@/lib/site';

type ProfilTab = 'sambutan' | 'sejarah' | 'visi-misi' | 'tujuan' | 'legalitas';

const TABS: { id: ProfilTab; label: string }[] = [
  { id: 'sambutan', label: 'Sambutan' },
  { id: 'sejarah', label: 'Sejarah' },
  { id: 'visi-misi', label: 'Visi-Misi' },
  { id: 'tujuan', label: 'Tujuan' },
  { id: 'legalitas', label: 'Legalitas' },
];

/**
 * Halaman Profil — bertab seperti halaman Unit Kegiatan di situs yayasan:
 * tombol-tombol pil di atas, isi tab aktif tampil di kartu putih di bawah.
 */
export default function ProfilPage() {
  const [activeTab, setActiveTab] = useState<ProfilTab>('sambutan');
  const { profil } = useSiteData();

  const visi = profil['Visi'] ?? '';
  const misi = profil['Misi'] ?? '';
  const tujuan = profil['Tujuan'] ?? '';
  const sambutan = profil['Sambutan'] ?? '';
  const sejarah = profil['Sejarah'] ?? '';
  const fotoKepsek = profil['Foto Kepsek'] || '/images/kepsek.jpg';

  return (
    <div className="bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">Profil Sekolah</h1>
        <p className="mt-2 max-w-3xl text-slate-600">
          Kenali SMP PGRI AS SARQOWI lebih dekat — pilih tab untuk melihat sambutan kepala sekolah,
          sejarah, visi-misi, tujuan, dan legalitas sekolah.
        </p>

        {/* Tab profil */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Profil sekolah">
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
          {activeTab === 'sambutan' && (
            <>
              <h2 className="text-2xl font-extrabold text-navy">Sambutan Kepala Sekolah</h2>
              <div className="mt-5 grid gap-8 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,620px)] lg:justify-center">
                <div className="flex flex-col">
                  <div className="relative md:min-h-0 md:flex-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={fotoKepsek}
                      alt={`Kepala Sekolah SMP PGRI AS SARQOWI, ${SITE.kepalaSekolah}`}
                      className="aspect-[4/5] w-full rounded-3xl border-2 border-gold object-cover object-top shadow-[14px_18px_36px_rgba(0,0,0,0.45)] md:absolute md:inset-0 md:aspect-auto md:h-full"
                      loading="lazy"
                    />
                  </div>
                  <p className="mt-4 font-bold text-navy">{SITE.kepalaSekolah}</p>
                  <p className="text-sm text-slate-600">Kepala Sekolah SMP PGRI AS SARQOWI</p>
                </div>
                <p className="whitespace-pre-line leading-relaxed text-slate-700">
                  {sambutan}
                </p>
              </div>
            </>
          )}

          {activeTab === 'sejarah' && (
            <>
              <h2 className="text-2xl font-extrabold text-navy">Sejarah Sekolah</h2>
              <p className="mt-3 max-w-3xl whitespace-pre-line leading-relaxed text-slate-700">
                {sejarah}
              </p>
              <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl bg-canvas p-4">
                  <p className="font-bold text-navy">NPSN</p>
                  <p className="mt-1 text-slate-600">{SITE.npsn}</p>
                </div>
                <div className="rounded-xl bg-canvas p-4">
                  <p className="font-bold text-navy">Berdiri / Operasional</p>
                  <p className="mt-1 text-slate-600">{SITE.tanggalOperasional}</p>
                </div>
                <div className="rounded-xl bg-canvas p-4">
                  <p className="font-bold text-navy">Status</p>
                  <p className="mt-1 text-slate-600">
                    {SITE.status} &middot; {SITE.naungan}
                  </p>
                </div>
                <div className="rounded-xl bg-canvas p-4">
                  <p className="font-bold text-navy">Lokasi</p>
                  <p className="mt-1 text-slate-600">Desa Sepanjang, Gondanglegi, Kab. Malang</p>
                </div>
              </div>
            </>
          )}

          {activeTab === 'visi-misi' && (
            <>
              <h2 className="text-2xl font-extrabold text-navy">Visi &amp; Misi</h2>
              <h3 className="mt-5 text-lg font-bold text-navy">Visi</h3>
              <div className="mt-2 whitespace-pre-line rounded-2xl bg-canvas p-6 leading-relaxed text-slate-700">
                {visi}
              </div>
              <h3 className="mt-6 text-lg font-bold text-navy">Misi</h3>
              <div className="mt-2 whitespace-pre-line rounded-2xl bg-canvas p-6 leading-relaxed text-slate-700">
                {misi}
              </div>
            </>
          )}

          {activeTab === 'tujuan' && (
            <>
              <h2 className="text-2xl font-extrabold text-navy">Tujuan Sekolah</h2>
              <div className="mt-3 whitespace-pre-line rounded-2xl bg-canvas p-6 leading-relaxed text-slate-700 sm:p-8">
                {tujuan}
              </div>
            </>
          )}

          {activeTab === 'legalitas' && (
            <>
              <h2 className="text-2xl font-extrabold text-navy">Legalitas Sekolah</h2>
              <dl className="mt-4 max-w-2xl space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                <div className="flex flex-col gap-1 border-b border-slate-200 pb-4 sm:flex-row sm:justify-between">
                  <dt className="font-bold text-navy">NPSN</dt>
                  <dd>{SITE.npsn}</dd>
                </div>
                <div className="flex flex-col gap-1 border-b border-slate-200 pb-4 sm:flex-row sm:justify-between">
                  <dt className="font-bold text-navy">Status</dt>
                  <dd>{SITE.status}</dd>
                </div>
                <div className="flex flex-col gap-1 border-b border-slate-200 pb-4 sm:flex-row sm:justify-between">
                  <dt className="font-bold text-navy">Tanggal Operasional</dt>
                  <dd>{SITE.tanggalOperasional}</dd>
                </div>
                <div className="flex flex-col gap-1 border-b border-slate-200 pb-4 sm:flex-row sm:justify-between">
                  <dt className="font-bold text-navy">No. SK Operasional</dt>
                  <dd>{SITE.skOperasional}</dd>
                </div>
                <div className="flex flex-col gap-1 border-b border-slate-200 pb-4 sm:flex-row sm:justify-between">
                  <dt className="font-bold text-navy">Naungan</dt>
                  <dd>{SITE.naungan}</dd>
                </div>
                <div className="flex flex-col gap-1 border-b border-slate-200 pb-4 sm:flex-row sm:justify-between">
                  <dt className="font-bold text-navy">Kepala Sekolah</dt>
                  <dd>{SITE.kepalaSekolah}</dd>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                  <dt className="font-bold text-navy">Keterpaduan</dt>
                  <dd>Terintegrasi dengan Pondok Pesantren Sirojul Ulum As-Sarqowi</dd>
                </div>
              </dl>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
