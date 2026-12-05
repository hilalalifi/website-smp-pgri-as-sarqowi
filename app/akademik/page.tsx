'use client';

import { useState } from 'react';
import { useSiteData } from '@/lib/useSiteData';
import { EKSKUL, FASILITAS_CONTOH } from '@/lib/fallback';
import { GURU_NOTE } from '@/lib/site';
import { initials } from '@/lib/utils';

type AkademikTab = 'tenaga-pendidik' | 'sarana-prasarana' | 'ekstrakurikuler';

const TABS: { id: AkademikTab; label: string }[] = [
  { id: 'tenaga-pendidik', label: 'Tenaga Pendidik' },
  { id: 'sarana-prasarana', label: 'Sarana & Prasarana' },
  { id: 'ekstrakurikuler', label: 'Ekstrakurikuler' },
];

/**
 * Halaman Akademik — bertab seperti halaman Unit Kegiatan di situs yayasan:
 * tombol-tombol pil di atas, isi tab aktif tampil di kartu putih di bawah.
 */
export default function AkademikPage() {
  const [activeTab, setActiveTab] = useState<AkademikTab>('tenaga-pendidik');
  const { guru } = useSiteData();

  return (
    <div className="bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">Akademik</h1>
        <p className="mt-2 max-w-3xl text-slate-600">
          Tenaga pendidik, sarana dan prasarana, serta kegiatan ekstrakurikuler SMP PGRI AS
          SARQOWI — pilih tab untuk melihat rinciannya.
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
