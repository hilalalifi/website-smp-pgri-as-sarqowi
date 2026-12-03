# Panduan Deploy — Website SMP ke Cloudflare Pages

> **PANDUAN SAJA — situs ini BELUM di-deploy.** Langkah-langkah di bawah ini
> dilakukan oleh Muhammad (atau atas persetujuannya) setelah proyek Supabase
> dibuat. Jangan jalankan langkah GitHub/Cloudflare/Supabase tanpa persetujuan.
> Situs lama (Google Apps Script Version 8) tetap live sampai situs baru
> terverifikasi.

## Ringkasan arsitektur

```
GitHub repo (kode) ──push──▶ Cloudflare Pages (build statis, output out/)
                                └── custom domain smp.assarqowi.ponpes.id
Supabase (database + Storage) ◀── dibaca langsung dari browser pengunjung
```

## 1. Supabase — proyek baru `website-smp-pgri-as-sarqowi`

Buat proyek Supabase baru (akun `hilalalifi`, organisasi "hilalalifi's Org", region Singapore, paket Free) dengan nama `website-smp-pgri-as-sarqowi`. Catat **Project URL** dan **ref**-nya (ref dipakai mengganti `<PROJECT_REF>` di `supabase/seed-data.sql` bila diperlukan — file seed sudah memakai placeholder itu).

Langkah (di Supabase Dashboard proyek baru):

1. SQL Editor → New query → tempel seluruh isi `supabase/supabase-setup.sql` → Run. (Idempotent; aman dijalankan ulang.) Membuat 5 tabel (`profil`, `berita`, `guru`, `galeri`, `ppdb_registrations`), RLS + GRANT, dan bucket `smp-assets` (publik) + `smp-documents` (privat).
2. SQL Editor → New query → tempel `supabase/seed-data.sql` → Run. (Berisi DATA ASLI: 11 profil, 2 berita, 13 guru, 7 galeri — bukan contoh. Ganti `<PROJECT_REF>` dengan ref proyek baru sebelum Run, atau jalankan apa adanya lalu perbarui kolom `*_url` bila perlu.)
3. Storage → bucket `smp-assets` → unggah semua file di `assets-to-upload/` (22 file; daftar periksa di `assets-to-upload/README.md`). Jangan ubah nama file — seed dan fallback sudah merujuk nama-nama itu.
4. Settings → API → salin **Project URL** dan **anon public key** (bukan service_role).

## 2. GitHub — repo baru

1. Buat repositori baru `website-smp-pgri-as-sarqowi` di akun `hilalalifi`.
2. Push isi folder `website-smp/` ke repo tersebut:
   ```bash
   cd website-smp
   git init
   git add .
   git commit -m "Website SMP PGRI AS SARQOWI — v1 (migrasi dari Apps Script v8)"
   git branch -M main
   git remote add origin https://github.com/hilalalifi/website-smp-pgri-as-sarqowi.git
   git push -u origin main
   ```
3. Pastikan `.env.local` **tidak** ter-commit (sudah ada di `.gitignore`). Jangan pernah commit service_role key.

## 3. Cloudflare Pages — proyek `smp`

1. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git → pilih repo `website-smp-pgri-as-sarqowi`.
2. Pengaturan build:
   - **Project name:** `smp`
   - **Framework preset:** `None` (atau `Next.js (Static HTML Export)`)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Root directory:** `/` (bila repo berisi langsung folder website-smp; sesuaikan bila repo berisi folder lain)
   - **Node.js version:** 20 (atau yang terbaru yang didukung Pages)
3. Environment variables (Settings → Environment variables, untuk Production dan Preview):
   - `NEXT_PUBLIC_SUPABASE_URL` = Project URL Supabase
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon public key Supabase
4. Deploy → tunggu hingga selesai → cek URL `smp.pages.dev` yang diberikan.

## 4. Custom domain `smp.assarqowi.ponpes.id`

1. Di proyek Pages → Custom domains → Set up a custom domain → isi `smp.assarqowi.ponpes.id` → Continue → Activate domain.
2. Karena domain induk `assarqowi.ponpes.id` sudah dikelola DNS-nya di Cloudflare (nameserver sudah di Cloudflare sejak migrasi pesantren), record DNS untuk subdomain `smp` akan dibuatkan otomatis oleh Cloudflare Pages. Bila diminta manual: buat record **CNAME** `smp` → `smp.pages.dev` (proxied).
3. Tunggu SSL aktif (biasanya beberapa menit), lalu verifikasi `https://smp.assarqowi.ponpes.id` terbuka dan menampilkan situs.
4. (Opsional) Daftarkan properti baru di Google Search Console dan kirim `https://smp.assarqowi.ponpes.id/sitemap.xml`.

## 5. Setelah live — checklist

- [ ] Beranda menampilkan hero visi baru, sambutan kepala sekolah, dan 3 kartu cepat.
- [ ] Daftar guru menampilkan 13 guru dengan 9 foto; catatan guru menyebut 9 guru berfoto.
- [ ] Berita menampilkan 2 berita asli (Nobar Hari Pahlawan + Hari Guru Nasional 2026).
- [ ] Galeri menampilkan 7 foto dengan filter kategori dan lightbox.
- [ ] Modal Profil Lengkap menampilkan Sejarah, Sambutan, Visi + 8 indikator, Misi 5 butir, Tujuan 5 kelompok, Legalitas.
- [ ] Formulir PPDB berhasil tersimpan (cek di Supabase Table Editor → `ppdb_registrations`).
- [ ] Tab Jadwal mengarah ke file jadwal Drive; kartu Kurikulum menautkan ke file yang sama.
- [ ] Tidak ada nomor telepon / tombol WhatsApp / blok statistik / akreditasi di halaman mana pun.
- [ ] Uji tampilan di HP sungguhan (browser cloud tidak bisa memastikan tampilan mobile).

## Rollback

Bila deploy bermasalah: Cloudflare Pages → Deployments → pilih deployment sebelumnya → Rollback. Kode lama tetap ada di GitHub (riwayat commit). Situs lama Google Apps Script Version 8 tetap bisa diakses lewat URL `/exec`-nya sebagai cadangan sampai cutover diputuskan.
