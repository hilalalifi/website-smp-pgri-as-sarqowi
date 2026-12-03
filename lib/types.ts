// Tipe data Supabase — mengikuti skema supabase/supabase-setup.sql.

/** Tabel `profil`: key/value (Visi, Misi, Tujuan, Sambutan, Sejarah, ...). */
export type Profil = Record<string, string>;

export interface Berita {
  id: number;
  tanggal: string | null;
  judul: string;
  kategori: string | null;
  isi: string | null;
  gambar_url: string | null;
  status: string;
}

export interface Guru {
  id: number;
  nama: string;
  jabatan: string | null;
  foto_url: string | null;
  urutan: number | null;
}

export interface Galeri {
  id: number;
  judul: string | null;
  kategori: string | null;
  foto_url: string | null;
  urutan: number | null;
}

export interface PpdbInput {
  nama_lengkap: string;
  nisn: string | null;
  asal_sekolah: string;
  jenis_kelamin: string;
  alamat: string;
  email: string | null;
  catatan: string | null;
}
