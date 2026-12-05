import { MenuButtons, SubPageHeader } from '@/components/SubPage';

const ITEMS = [
  {
    href: '/akademik/tenaga-pendidik/',
    icon: '👩‍🏫',
    title: 'Tenaga Pendidik',
    desc: 'Daftar 13 guru SMP PGRI AS SARQOWI beserta mata pelajaran yang diampu.',
  },
  {
    href: '/akademik/sarana-prasarana/',
    icon: '🏫',
    title: 'Sarana & Prasarana',
    desc: 'Sarana dan prasarana belajar yang tersedia di sekolah.',
  },
  {
    href: '/akademik/ekstrakurikuler/',
    icon: '🎨',
    title: 'Ekstrakurikuler',
    desc: 'Kegiatan pengembangan diri siswa di luar kelas.',
  },
];

export default function AkademikPage() {
  return (
    <>
      <SubPageHeader
        kicker="AKADEMIK"
        title="Akademik SMP PGRI AS SARQOWI"
        desc="Tenaga pendidik, sarana dan prasarana, serta kegiatan ekstrakurikuler sekolah."
        backHref="/"
        backLabel="Beranda"
      />
      <section className="bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
          <MenuButtons items={ITEMS} />
        </div>
      </section>
    </>
  );
}
