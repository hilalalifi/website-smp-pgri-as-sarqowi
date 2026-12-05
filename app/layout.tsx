import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SiteShell } from '@/components/SiteShell';
import { SITE } from '@/lib/site';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: 'SMP PGRI AS SARQOWI — Gondanglegi, Kab. Malang',
    template: '%s | SMP PGRI AS SARQOWI',
  },
  description:
    'Website resmi SMP PGRI AS SARQOWI, Gondanglegi, Kabupaten Malang. NPSN 69855694. Informasi profil, akademik, kesiswaan, berita, dan PPDB online.',
  keywords: [
    'SMP PGRI AS SARQOWI',
    'SMP Gondanglegi',
    'SMP Malang',
    'PPDB SMP Malang',
    'Sekolah Gondanglegi',
    'Pondok Pesantren Sirojul Ulum As-Sarqowi',
  ],
  authors: [{ name: 'SMP PGRI AS SARQOWI' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE.domain,
    siteName: SITE.name,
    title: 'SMP PGRI AS SARQOWI — Gondanglegi, Kab. Malang',
    description:
      'Terwujudnya Insan Islami Cerdas, Kreatif, Inovatif, Bermartabat dan Berakhlakul Karimah Melalui Pembelajaran Mendalam.',
    locale: 'id_ID',
    images: [{ url: '/images/logo.png', alt: 'Logo SMP PGRI AS SARQOWI' }],
  },
  twitter: {
    card: 'summary',
    title: 'SMP PGRI AS SARQOWI — Gondanglegi, Kab. Malang',
    description:
      'Website resmi SMP PGRI AS SARQOWI, Gondanglegi, Kabupaten Malang. NPSN 69855694.',
  },
  robots: { index: true, follow: true },
  icons: { icon: '/images/logo.png', apple: '/images/logo.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${jakarta.variable} font-sans antialiased`}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
