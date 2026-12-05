'use client';

import { SubPageHeader } from '@/components/SubPage';
import { useSiteData } from '@/lib/useSiteData';
import { GURU_NOTE } from '@/lib/site';
import { initials } from '@/lib/utils';

export default function TenagaPendidikPage() {
  const { guru } = useSiteData();

  return (
    <>
      <SubPageHeader
        kicker="AKADEMIK · TENAGA PENDIDIK"
        title="Tenaga Pendidik"
        desc="Guru-guru SMP PGRI AS SARQOWI beserta mata pelajaran yang diampu."
        backHref="/akademik/"
        backLabel="Akademik"
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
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
        </div>
      </section>
    </>
  );
}
