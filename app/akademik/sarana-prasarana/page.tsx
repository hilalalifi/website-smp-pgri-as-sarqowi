import { SubPageHeader } from '@/components/SubPage';
import { FASILITAS_CONTOH } from '@/lib/fallback';

/**
 * Sarana & Prasarana — MASIH CONTOH AWAL, bukan data asli sekolah.
 * Label contoh di bawah dipertahankan (lihat lib/fallback.ts).
 * Data asli fasilitas masih menunggu (lihat DATA_YANG_DIBUTUHKAN.md).
 */
export default function SaranaPrasaranaPage() {
  return (
    <>
      <SubPageHeader
        kicker="AKADEMIK · SARANA &amp; PRASARANA"
        title="Sarana &amp; Prasarana"
        desc="Sarana dan prasarana belajar yang tersedia di SMP PGRI AS SARQOWI."
        backHref="/akademik/"
        backLabel="Akademik"
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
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
        </div>
      </section>
    </>
  );
}
