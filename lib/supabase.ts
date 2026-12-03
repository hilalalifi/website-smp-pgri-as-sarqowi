import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Berita, Galeri, Guru, PpdbInput, Profil } from './types';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** True bila env Supabase terisi. Bila false, semua fetch mengembalikan data kosong dan situs memakai data fallback yang dibundel (lib/fallback.ts). */
export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string)
  : null;

function warnNotConfigured(fn: string) {
  if (typeof console !== 'undefined') {
    console.warn(`[SMP] Supabase belum dikonfigurasi — ${fn} mengembalikan data kosong. Isi .env.local.`);
  }
}

/** Profil sekolah sebagai key/value. */
export async function fetchProfil(): Promise<Profil> {
  if (!supabase) {
    warnNotConfigured('fetchProfil');
    return {};
  }
  const { data, error } = await supabase.from('profil').select('key, value');
  if (error) {
    console.error('[SMP] fetchProfil error:', error.message);
    return {};
  }
  const profil: Profil = {};
  (data ?? []).forEach((row: { key: string; value: string | null }) => {
    if (row.key) profil[row.key] = row.value ?? '';
  });
  return profil;
}

/** Berita yang diterbitkan (status Publish), terbaru dulu. */
export async function fetchBerita(): Promise<Berita[]> {
  if (!supabase) {
    warnNotConfigured('fetchBerita');
    return [];
  }
  const { data, error } = await supabase
    .from('berita')
    .select('*')
    .eq('status', 'Publish')
    .order('tanggal', { ascending: false, nullsFirst: false })
    .order('id', { ascending: false });
  if (error) {
    console.error('[SMP] fetchBerita error:', error.message);
    return [];
  }
  return (data ?? []) as Berita[];
}

export async function fetchGuru(): Promise<Guru[]> {
  if (!supabase) {
    warnNotConfigured('fetchGuru');
    return [];
  }
  const { data, error } = await supabase
    .from('guru')
    .select('*')
    .order('urutan', { ascending: true, nullsFirst: false })
    .order('id', { ascending: true });
  if (error) {
    console.error('[SMP] fetchGuru error:', error.message);
    return [];
  }
  return (data ?? []) as Guru[];
}

export async function fetchGaleri(): Promise<Galeri[]> {
  if (!supabase) {
    warnNotConfigured('fetchGaleri');
    return [];
  }
  const { data, error } = await supabase
    .from('galeri')
    .select('*')
    .order('urutan', { ascending: true, nullsFirst: false })
    .order('id', { ascending: true });
  if (error) {
    console.error('[SMP] fetchGaleri error:', error.message);
    return [];
  }
  return (data ?? []) as Galeri[];
}

export async function insertPpdb(input: PpdbInput): Promise<{ ok: boolean; message: string }> {
  if (!supabase) {
    return {
      ok: false,
      message:
        'Pendaftaran belum dapat diproses: konfigurasi Supabase belum diisi. Silakan hubungi panitia melalui email smppgriassarqowi@gmail.com.',
    };
  }
  const { error } = await supabase.from('ppdb_registrations').insert(input);
  if (error) {
    console.error('[SMP] insertPpdb error:', error.message);
    return {
      ok: false,
      message: 'Pendaftaran gagal tersimpan. Silakan coba lagi atau hubungi email sekolah.',
    };
  }
  return {
    ok: true,
    message: `Pendaftaran berhasil dikirim. Terima kasih, ${input.nama_lengkap}. Panitia PPDB akan menghubungi melalui email ${input.email || 'yang terdaftar'} bila ada informasi lanjutan.`,
  };
}
