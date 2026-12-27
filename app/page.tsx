import { HomeClient } from '@/components/HomeClient';
import { fetchBerita } from '@/lib/supabase';

// Beranda dirender statis saat build. Berita terbit diambil saat build
// supaya judul dan tanggalnya ada di HTML awal untuk crawler dan
// pengunjung pertama, lalu komponen klien menyegarkan data yang sama.
export const dynamic = 'force-static';

export default async function HomePage() {
  const initialBerita = await fetchBerita();
  return <HomeClient initialBerita={initialBerita} />;
}
