import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

const LOGO_URL =
  'https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/logo.png';

export const metadata: Metadata = {
  title: 'Akademik',
  description:
    'Akademik SMP PGRI AS SARQOWI, Gondanglegi, Kabupaten Malang: kurikulum, tenaga pendidik, sarana dan prasarana, serta ekstrakurikuler.',
  alternates: { canonical: `${SITE.domain}/akademik/` },
  openGraph: {
    type: 'website',
    url: `${SITE.domain}/akademik/`,
    siteName: SITE.name,
    title: 'Akademik | SMP PGRI AS SARQOWI',
    description:
      'Kurikulum, tenaga pendidik, sarana dan prasarana, serta ekstrakurikuler SMP PGRI AS SARQOWI, Gondanglegi, Kabupaten Malang.',
    locale: 'id_ID',
    images: [{ url: LOGO_URL, alt: 'Logo SMP PGRI AS SARQOWI' }],
  },
  twitter: {
    card: 'summary',
    title: 'Akademik | SMP PGRI AS SARQOWI',
    description:
      'Akademik SMP PGRI AS SARQOWI, Gondanglegi, Kabupaten Malang: kurikulum dan tenaga pendidik.',
    images: [LOGO_URL],
  },
};

export default function AkademikLayout({ children }: { children: React.ReactNode }) {
  return children;
}
