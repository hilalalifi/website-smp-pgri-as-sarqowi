'use client';

import { SubPageHeader } from '@/components/SubPage';
import { useSiteData } from '@/lib/useSiteData';
import { SITE } from '@/lib/site';

export default function SejarahPage() {
  const { profil } = useSiteData();
  const sejarah = profil['Sejarah'] ?? '';

  return (
    <>
      <SubPageHeader
        kicker="PROFIL · SEJARAH"
        title="Sejarah Sekolah"
        backHref="/profil/"
        backLabel="Profil"
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
          <p className="max-w-3xl whitespace-pre-line leading-relaxed text-slate-700">
            {sejarah}
          </p>
          <div className="mt-8 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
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
        </div>
      </section>
    </>
  );
}
