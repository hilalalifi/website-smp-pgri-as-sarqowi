'use client';

import { SubPageHeader } from '@/components/SubPage';
import { useSiteData } from '@/lib/useSiteData';

export default function VisiMisiPage() {
  const { profil } = useSiteData();
  const visi = profil['Visi'] ?? '';
  const misi = profil['Misi'] ?? '';

  return (
    <>
      <SubPageHeader
        kicker="PROFIL · VISI-MISI"
        title="Visi &amp; Misi"
        backHref="/profil/"
        backLabel="Profil"
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:py-16">
          <div>
            <h2 className="text-2xl font-extrabold text-navy">Visi</h2>
            <div className="mt-3 whitespace-pre-line rounded-2xl bg-canvas p-6 leading-relaxed text-slate-700">
              {visi}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-navy">Misi</h2>
            <div className="mt-3 whitespace-pre-line rounded-2xl bg-canvas p-6 leading-relaxed text-slate-700">
              {misi}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
