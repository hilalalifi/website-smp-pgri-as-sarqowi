# Website SMP PGRI AS SARQOWI

Website resmi SMP PGRI AS SARQOWI — `https://smp.assarqowi.ponpes.id`.

Next.js (App Router) + TypeScript + Tailwind CSS, **static export** untuk Cloudflare Pages, terintegrasi Supabase (PostgreSQL + Storage). Migrasi dari situs Google Apps Script + Google Sheets (Version 8, masih live sampai situs baru terverifikasi).

## Teknologi

| Lapisan | Teknologi |
| --- | --- |
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS 3, mobile-first |
| Font | Plus Jakarta Sans, via `next/font/google` |
| Backend | Supabase (`@supabase/supabase-js`) — dibaca dari client component |
| Deploy | Static export (`output: 'export'`) → folder `out/` → Cloudflare Pages |

### Mengapa static export (tanpa `@cloudflare/next-on-pages`)?

Situs ini tidak memakai Server Actions, Route Handlers, atau fitur server Next.js lainnya. Semua data Supabase dibaca dari **client component** (`lib/supabase.ts`) memakai anon key, dan formulir PPDB melakukan INSERT langsung dari browser. Karena itu situs dapat di-build menjadi HTML statis murni (`next.config.mjs` → `output: 'export'`, `images.unoptimized: true`) dan di-deploy ke Cloudflare Pages sebagai situs statis biasa — tanpa adapter, tanpa Workers, tanpa biaya tambahan.

## Menjalankan lokal

```bash
npm install
cp .env.example .env.local   # isi NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_ANON_KEY
npm run dev                  # http://localhost:3000
npm run build                # menghasilkan folder out/
npm run start                # (opsional) menjalankan server Next; untuk uji hasil export pakai: npx serve out
```

Tanpa `.env.local`, situs tetap jalan dengan **data fallback yang sudah dibundel** (`lib/fallback.ts` — semuanya data asli sekolah: profil, 13 guru, 7 galeri, ekstrakurikuler). Pengecualian: **berita tidak punya fallback** — bila Supabase belum terhubung, bagian berita menampilkan empty state "Belum ada berita yang diterbitkan" (3 artikel contoh dari situs Apps Script lama tidak pernah ditampilkan). Formulir PPDB menampilkan pesan konfigurasi bila Supabase belum diisi (bukan gagal diam-diam).

## Struktur folder

```
website-smp/
├── app/                    # App Router (satu halaman: Beranda + semua section)
│   ├── layout.tsx          # metadata SEO, font Plus Jakarta Sans
│   ├── page.tsx            # hero, kartu cepat, sambutan, berita, tab guru/fasilitas/ekskul, galeri, CTA PPDB, kontak
│   └── globals.css         # Tailwind + animasi fade-in
├── components/             # TopBar, Navbar, Footer, Modal, ProfilModal, BeritaModal, PpdbModal, Lightbox
├── lib/
│   ├── site.ts             # Konstanta situs (nama, alamat, email, NPSN, maps, jadwal)
│   ├── types.ts            # Tipe data Supabase
│   ├── supabase.ts         # Client anon + fungsi fetch/insert (graceful bila env kosong)
│   ├── fallback.ts         # Data asli yang dibundel (profil, guru, galeri, ekskul; fasilitas = contoh berlabel)
│   └── utils.ts            # formatTanggal, initials
├── public/
│   ├── robots.txt, sitemap.xml
│   └── images/             # Salinan foto asli (dipakai fallback; sumber yang sama dengan bucket smp-assets)
├── assets-to-upload/       # Foto asli untuk diunggah ke bucket Supabase smp-assets (lihat README di dalamnya)
├── supabase/
│   ├── supabase-setup.sql  # Skema + RLS + bucket (idempotent)
│   └── seed-data.sql       # Data ASLI (11 profil, 2 berita, 13 guru, 7 galeri) — bukan contoh
├── README.md
├── PANDUAN_DEPLOY.md
└── DATA_YANG_DIBUTUHKAN.md
```

## Palet & identitas

- Utama: Marun `#991B1B` · Navy `#0F172A` · CTA emas: `#D97706` · Latar: `#F8FAFC` · Teks: Slate Dark
- Logo: logo PGRI YPLP (`public/images/logo.png`, juga di bucket `smp-assets/logo.png`).
- Hero: foto "Pembelajaran Interaktif di Kelas" + gradasi navy/marun.

## Aturan keras situs ini (jangan dilanggar)

- **TIDAK ada nomor telepon dan TIDAK ada tombol/ikon WhatsApp di mana pun.** Komunikasi hanya lewat email `smppgriassarqowi@gmail.com` dan formulir daring.
- **TIDAK ada baris akreditasi di bawah nama sekolah, TIDAK ada NSS, TIDAK ada blok statistik** (siswa/guru/rombel/ekskul), TIDAK ada angka contoh 864 siswa / 58 guru / 27 rombel / 15 ekskul / kuota 288.
- **Jangan pernah menampilkan konten contoh sebagai fakta resmi sekolah.** Daftar fasilitas masih contoh dan selalu diberi label contoh di UI.
- Hanya anon key Supabase yang dipakai di situs (boleh publik). **Jangan pernah** menaruh service_role key di repo.

## Data yang belum diketahui

Semua yang belum diketahui (daftar fasilitas asli, keputusan PPDB 2027/2028, foto 4 guru, potret formal kepala sekolah, konflik tahun berdiri 2005 vs 2014) ada di `DATA_YANG_DIBUTUHKAN.md` — bukan karangan.

## Keamanan

- Hanya anon key Supabase yang dipakai di situs (boleh publik). **Jangan pernah** menaruh service_role key di repo.
- Data PPDB hanya bisa di-INSERT oleh anon — tidak bisa di-SELECT; panitia membacanya lewat Supabase Dashboard.
