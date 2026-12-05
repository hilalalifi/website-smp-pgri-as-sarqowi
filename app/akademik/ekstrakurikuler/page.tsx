import { SubPageHeader } from '@/components/SubPage';
import { EKSKUL } from '@/lib/fallback';

export default function EkstrakurikulerPage() {
  return (
    <>
      <SubPageHeader
        kicker="AKADEMIK · EKSTRAKURIKULER"
        title="Ekstrakurikuler"
        desc="Kegiatan pengembangan diri siswa di luar kelas."
        backHref="/akademik/"
        backLabel="Akademik"
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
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
            Daftar ekstrakurikuler di atas sesuai dokumen “Daftar Guru SMP PGRI AS SARQOWI” dan
            jadwal pelajaran Semester Ganjil TA 2026/2027.
          </p>
        </div>
      </section>
    </>
  );
}
