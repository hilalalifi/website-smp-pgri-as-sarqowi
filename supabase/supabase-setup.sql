-- ==========================================================================
-- supabase-setup.sql — Skema database + Storage untuk website
-- SMP PGRI AS SARQOWI — smp.assarqowi.ponpes.id
--
-- CARA PAKAI: buka Supabase Dashboard > SQL Editor > New query, tempel
-- seluruh isi file ini, lalu Run. Skrip ini IDEMPOTENT (aman dijalankan
-- ulang): memakai IF NOT EXISTS / DROP POLICY IF EXISTS.
-- Setelah itu jalankan seed-data.sql untuk data asli dari Sheet live
-- (Profil_Sekolah, Berita_Pengumuman, Guru_Staf, Galeri).
--
-- POLA RLS (mengikuti pola situs YDIS / pesantren):
-- - Tabel publik (profil, berita, guru, galeri): SELECT publik; berita
--   hanya baris berstatus 'Publish'. Tulis hanya via dashboard panitia
--   (service_role).
-- - Tabel form (ppdb_registrations): INSERT publik, TIDAK bisa di-SELECT
--   oleh anon (data pribadi hanya dibaca panitia lewat Supabase Dashboard).
-- - GRANT eksplisit WAJIB: policy RLS saja tidak cukup — tanpa GRANT,
--   PostgREST menolak dengan "permission denied" (42501) meski policy
--   USING (true) sudah ada (ditemukan 30 Nov 2026).
-- - JANGAN PERNAH menaruh service_role key di kode situs / repo GitHub.
-- ==========================================================================

-- --------------------------------------------------------------------------
-- 1. TABEL profil — konten key/value situs (Beranda + Profil)
--    Key yang dipakai: Visi, Misi, Tujuan, Sambutan, Sejarah, Foto Kepsek,
--    Hero Banner, Logo, Jam Layanan, Instagram, TikTok.
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profil (
  key   text PRIMARY KEY,
  value text
);

-- --------------------------------------------------------------------------
-- 2. TABEL berita — berita & pengumuman (Beranda + Berita)
--    Hanya baris berstatus 'Publish' yang tampil di situs.
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.berita (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  tanggal    date,
  judul      text NOT NULL,
  kategori   text,
  isi        text,
  gambar_url text,
  status     text NOT NULL DEFAULT 'Draft'
);
CREATE INDEX IF NOT EXISTS idx_berita_status_tanggal
  ON public.berita (status, tanggal DESC NULLS LAST, id DESC);
-- Unik agar seed idempotent (INSERT ... ON CONFLICT DO NOTHING).
CREATE UNIQUE INDEX IF NOT EXISTS idx_berita_judul_unik
  ON public.berita (judul);

-- --------------------------------------------------------------------------
-- 3. TABEL guru — tenaga pendidik (/profil, tab Tenaga Pendidik)
--    urutan mengikuti urutan baris di Sheet Guru_Staf.
--    foto_url NULL untuk guru yang belum punya foto.
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.guru (
  id       bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nama     text NOT NULL,
  jabatan  text,
  foto_url text,
  urutan   integer
);
CREATE INDEX IF NOT EXISTS idx_guru_urutan
  ON public.guru (urutan NULLS LAST, id);
-- Unik agar seed idempotent (INSERT ... ON CONFLICT DO NOTHING).
CREATE UNIQUE INDEX IF NOT EXISTS idx_guru_nama_unik
  ON public.guru (nama);

-- --------------------------------------------------------------------------
-- 4. TABEL galeri — galeri foto (Beranda + Galeri)
--    urutan mengikuti urutan baris di Sheet Galeri.
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.galeri (
  id       bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  judul    text,
  kategori text,
  foto_url text,
  urutan   integer
);
CREATE INDEX IF NOT EXISTS idx_galeri_urutan
  ON public.galeri (urutan NULLS LAST, id);
-- Unik agar seed idempotent (INSERT ... ON CONFLICT DO NOTHING).
CREATE UNIQUE INDEX IF NOT EXISTS idx_galeri_judul_unik
  ON public.galeri (judul);

-- --------------------------------------------------------------------------
-- 5. TABEL ppdb_registrations — pendaftaran PPDB (formulir daring)
--    DATA PRIBADI: tidak bisa dibaca anon (lihat RLS di bawah).
--    TIDAK di-seed — isinya hanya berasal dari formulir situs.
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.ppdb_registrations (
  id             bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at     timestamptz NOT NULL DEFAULT now(),
  nama_lengkap   text NOT NULL,
  nisn           text,
  asal_sekolah   text NOT NULL,
  jenis_kelamin  text NOT NULL CHECK (jenis_kelamin IN ('Laki-laki', 'Perempuan')),
  alamat         text NOT NULL,
  email          text,
  catatan        text
);

-- --------------------------------------------------------------------------
-- 6. ROW LEVEL SECURITY — aktifkan di semua tabel
-- --------------------------------------------------------------------------
ALTER TABLE public.profil             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.berita             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guru               ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.galeri             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ppdb_registrations ENABLE ROW LEVEL SECURITY;

-- --- 6a. GRANT — hak akses tingkat tabel untuk anon/authenticated.
GRANT SELECT ON public.profil  TO anon, authenticated;
GRANT SELECT ON public.berita  TO anon, authenticated;
GRANT SELECT ON public.guru    TO anon, authenticated;
GRANT SELECT ON public.galeri  TO anon, authenticated;
GRANT INSERT ON public.ppdb_registrations TO anon, authenticated;

-- --- 6b. Tabel publik: SELECT untuk semua baris, kecuali berita yang
--    hanya tampil bila berstatus 'Publish'.
DROP POLICY IF EXISTS "baca publik profil" ON public.profil;
CREATE POLICY "baca publik profil" ON public.profil
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "baca publik berita" ON public.berita;
CREATE POLICY "baca publik berita" ON public.berita
  FOR SELECT TO anon, authenticated USING (status = 'Publish');

DROP POLICY IF EXISTS "baca publik guru" ON public.guru;
CREATE POLICY "baca publik guru" ON public.guru
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "baca publik galeri" ON public.galeri;
CREATE POLICY "baca publik galeri" ON public.galeri
  FOR SELECT TO anon, authenticated USING (true);

-- --- 6c. Tabel form: INSERT publik, TIDAK ada policy SELECT untuk anon.
--    UPDATE/DELETE juga tidak diberi policy untuk anon/authenticated,
--    jadi hanya service_role (dashboard panitia) yang bisa mengubah/menghapus.
DROP POLICY IF EXISTS "ppdb insert anon" ON public.ppdb_registrations;
CREATE POLICY "ppdb insert anon" ON public.ppdb_registrations
  FOR INSERT TO anon, authenticated WITH CHECK (true);

-- --------------------------------------------------------------------------
-- 7. STORAGE BUCKETS
--     smp-assets    : PUBLIK — hero, logo, foto kepsek/guru, foto galeri,
--                     gambar berita. Pengganti tautan Drive "Anyone with
--                     the link".
--     smp-documents : PRIVAT — disiapkan untuk kebutuhan dokumen di masa
--                     depan; belum dipakai form saat ini (tidak ada policy
--                     SELECT/INSERT publik).
-- --------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public)
VALUES ('smp-assets', 'smp-assets', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('smp-documents', 'smp-documents', false)
ON CONFLICT (id) DO NOTHING;

-- --- 7a. smp-assets: siapa saja boleh MEMBACA (unduh gambar situs).
DROP POLICY IF EXISTS "baca publik smp-assets" ON storage.objects;
CREATE POLICY "baca publik smp-assets" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'smp-assets');

-- --------------------------------------------------------------------------
-- SELESAI. Langkah lanjut: jalankan seed-data.sql, lalu isi
-- NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local
-- dan di environment variables Cloudflare Pages, dan unggah media ke
-- bucket smp-assets (daftar file: ../assets-to-upload/README.md).
-- --------------------------------------------------------------------------
