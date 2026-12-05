'use client';

import { SubPageHeader } from '@/components/SubPage';
import { useSiteData } from '@/lib/useSiteData';
import { SITE } from '@/lib/site';

export default function SambutanPage() {
  const { profil } = useSiteData();
  const sambutan = profil['Sambutan'] ?? '';
  const fotoKepsek = profil['Foto Kepsek'] || '/images/kepsek.jpg';

  return (
    <>
      <SubPageHeader
        kicker="PROFIL · SAMBUTAN"
        title="Sambutan Kepala Sekolah"
        backHref="/profil/"
        backLabel="Profil"
      />
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:py-16 lg:grid-cols-3">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={fotoKepsek}
              alt={`Kepala Sekolah SMP PGRI AS SARQOWI, ${SITE.kepalaSekolah}`}
              className="aspect-[4/5] w-full rounded-3xl object-cover object-top shadow-xl"
              loading="lazy"
            />
            <p className="mt-4 font-bold text-navy">{SITE.kepalaSekolah}</p>
            <p className="text-sm text-slate-600">Kepala Sekolah SMP PGRI AS SARQOWI</p>
          </div>
          <div className="lg:col-span-2">
            <p className="whitespace-pre-line leading-relaxed text-slate-700">{sambutan}</p>
          </div>
        </div>
      </section>
    </>
  );
}
