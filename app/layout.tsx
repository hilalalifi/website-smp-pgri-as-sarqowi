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
  alternates: { canonical: `${SITE.domain}/` },
  openGraph: {
    type: 'website',
    url: SITE.domain,
    siteName: SITE.name,
    title: 'SMP PGRI AS SARQOWI — Gondanglegi, Kab. Malang',
    description:
      'Terwujudnya Insan Islami Cerdas, Kreatif, Inovatif, Bermartabat dan Berakhlakul Karimah Melalui Pembelajaran Mendalam.',
    locale: 'id_ID',
    images: [{ url: 'https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/logo.png', alt: 'Logo SMP PGRI AS SARQOWI' }],
  },
  twitter: {
    card: 'summary',
    title: 'SMP PGRI AS SARQOWI — Gondanglegi, Kab. Malang',
    description:
      'Website resmi SMP PGRI AS SARQOWI, Gondanglegi, Kabupaten Malang. NPSN 69855694.',
    images: ['https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/logo.png'],
  },
  robots: { index: true, follow: true },
  icons: { icon: 'https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/logo.png', apple: 'https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/logo.png' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'School',
  name: SITE.name,
  url: `${SITE.domain}/`,
  logo: 'https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/logo.png',
  email: SITE.email,
  identifier: { '@type': 'PropertyValue', name: 'NPSN', value: SITE.npsn },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Pidek Sonokembang RT 01 RW 04, Desa Sepanjang',
    addressLocality: 'Gondanglegi',
    addressRegion: 'Jawa Timur',
    postalCode: '65174',
    addressCountry: 'ID',
  },
  sameAs: [SITE.social.instagram, SITE.social.tiktok],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${jakarta.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
