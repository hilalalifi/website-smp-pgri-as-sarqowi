'use client';

import { SubPageHeader } from '@/components/SubPage';
import { useSiteData } from '@/lib/useSiteData';

export default function TujuanPage() {
  const { profil } = useSiteData();
  const tujuan = profil['Tujuan'] ?? '';

  return (
    <>
      <SubPageHeader
        kicker="PROFIL · TUJUAN"
        title="Tujuan Sekolah"
        backHref="/profil/"
        backLabel="Profil"
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
          <div className="whitespace-pre-line rounded-2xl bg-canvas p-6 leading-relaxed text-slate-700 sm:p-8">
            {tujuan}
          </div>
        </div>
      </section>
    </>
  );
}
