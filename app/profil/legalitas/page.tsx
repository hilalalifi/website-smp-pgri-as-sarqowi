import { SubPageHeader } from '@/components/SubPage';
import { SITE } from '@/lib/site';

/** Legalitas — isinya sama seperti daftar Legalitas di popup Profil situs lama. */
export default function LegalitasPage() {
  return (
    <>
      <SubPageHeader
        kicker="PROFIL · LEGALITAS"
        title="Legalitas Sekolah"
        backHref="/profil/"
        backLabel="Profil"
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
          <div className="max-w-2xl rounded-2xl bg-canvas p-6 sm:p-8">
            <dl className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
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
          </div>
        </div>
      </section>
    </>
  );
}
