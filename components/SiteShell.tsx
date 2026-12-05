'use client';

import { useState } from 'react';
import { TopBar } from './TopBar';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PpdbModal } from './PpdbModal';
import { useSiteData } from '@/lib/useSiteData';

/**
 * Kerangka bersama semua halaman: TopBar + Navbar + konten + Footer + modal PPDB.
 * Logo navbar diambil dari data profil (Supabase bila terhubung, fallback bila tidak).
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const [ppdbOpen, setPpdbOpen] = useState(false);
  const { profil } = useSiteData();
  const logoUrl = profil['Logo'] || '/images/logo.png';

  return (
    <>
      <TopBar onOpenPpdb={() => setPpdbOpen(true)} />
      <Navbar logoUrl={logoUrl} onOpenPpdb={() => setPpdbOpen(true)} />
      <main>{children}</main>
      <Footer onOpenPpdb={() => setPpdbOpen(true)} />
      <PpdbModal open={ppdbOpen} onClose={() => setPpdbOpen(false)} />
    </>
  );
}
