import { MenuButtons, SubPageHeader } from '@/components/SubPage';

const ITEMS = [
  {
    href: '/profil/sambutan/',
    icon: '💬',
    title: 'Sambutan',
    desc: 'Sambutan Kepala Sekolah SMP PGRI AS SARQOWI, Jainul Arifin, S.Pd.',
  },
  {
    href: '/profil/sejarah/',
    icon: '📜',
    title: 'Sejarah',
    desc: 'Berdirinya sekolah sejak 2014 di Desa Sepanjang, Gondanglegi, Kab. Malang.',
  },
  {
    href: '/profil/visi-misi/',
    icon: '🎯',
    title: 'Visi-Misi',
    desc: 'Visi sekolah, delapan indikator, dan lima misi.',
  },
  {
    href: '/profil/tujuan/',
    icon: '⭐',
    title: 'Tujuan',
    desc: 'Lima kelompok tujuan pendidikan sekolah.',
  },
  {
    href: '/profil/legalitas/',
    icon: '📄',
    title: 'Legalitas',
    desc: 'NPSN, SK Operasional, status, dan naungan sekolah.',
  },
];

export default function ProfilPage() {
  return (
    <>
      <SubPageHeader
        kicker="PROFIL SEKOLAH"
        title="Profil SMP PGRI AS SARQOWI"
        desc="Kenali sekolah kami lebih dekat — sambutan kepala sekolah, sejarah, visi-misi, tujuan, dan legalitas."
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
