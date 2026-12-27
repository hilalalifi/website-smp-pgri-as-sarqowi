import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

const LOGO_URL =
  'https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/logo.png';

export const metadata: Metadata = {
  title: 'Profil Sekolah',
  description:
    'Profil SMP PGRI AS SARQOWI, Gondanglegi, Kabupaten Malang: sambutan kepala sekolah, sejarah, visi-misi, tujuan, dan legalitas sekolah. NPSN 69855694.',
  alternates: { canonical: `${SITE.domain}/profil/` },
  openGraph: {
    type: 'website',
    url: `${SITE.domain}/profil/`,
    siteName: SITE.name,
    title: 'Profil Sekolah | SMP PGRI AS SARQOWI',
    description:
      'Sambutan kepala sekolah, sejarah, visi-misi, tujuan, dan legalitas SMP PGRI AS SARQOWI, Gondanglegi, Kabupaten Malang.',
    locale: 'id_ID',
    images: [{ url: LOGO_URL, alt: 'Logo SMP PGRI AS SARQOWI' }],
  },
  twitter: {
    card: 'summary',
    title: 'Profil Sekolah | SMP PGRI AS SARQOWI',
    description:
      'Profil SMP PGRI AS SARQOWI, Gondanglegi, Kabupaten Malang. NPSN 69855694.',
    images: [LOGO_URL],
  },
};

export default function ProfilLayout({ children }: { children: React.ReactNode }) {
  return children;
}
