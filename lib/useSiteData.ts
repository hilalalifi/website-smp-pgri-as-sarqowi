'use client';

import { useEffect, useState } from 'react';
import { fetchGuru, fetchProfil, isSupabaseConfigured } from './supabase';
import { FALLBACK_GURU, FALLBACK_PROFIL } from './fallback';
import type { Guru, Profil } from './types';

/**
 * Data situs (profil + guru) — pola yang sama dengan loadData() di app/page.tsx:
 * data fallback dibundel, lalu ditimpa data Supabase bila terkonfigurasi.
 * Dipakai halaman-halaman dalam (Profil, Akademik) dan SiteShell (logo navbar).
 */
export function useSiteData() {
  const [profil, setProfil] = useState<Profil>(FALLBACK_PROFIL);
  const [guru, setGuru] = useState<Guru[]>(FALLBACK_GURU);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    Promise.all([fetchProfil(), fetchGuru()]).then(([p, g]) => {
      if (Object.keys(p).length) setProfil((prev) => ({ ...prev, ...p }));
      if (g.length) setGuru(g);
    });
  }, []);

  return { profil, guru };
}
