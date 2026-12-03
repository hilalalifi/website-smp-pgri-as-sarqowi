# Foto untuk bucket Supabase `smp-assets`

Foto-foto asli SMP PGRI AS SARQOWI, diunduh 3 Des 2026 dari Google Drive
(folder "Database Web SMP", tautan `lh3.googleusercontent.com/d/<ID>`).
Semua file sudah diverifikasi sebagai image bytes yang valid (`file`).

## Cara unggah (Fase 2, setelah proyek Supabase `website-smp-pgri-as-sarqowi` dibuat)

Supabase Dashboard → Storage → bucket `smp-assets` (publik) → Upload semua
file di folder ini. URL publik tiap file menjadi:

```
https://<PROJECT_REF>.supabase.co/storage/v1/object/public/smp-assets/<nama-file>
```

Nama file di bawah ini SAMA dengan yang dirujuk `supabase/seed-data.sql`
dan fallback data di `lib/fallback.ts`. Jangan ubah namanya saat mengunggah.

## Daftar periksa

| Nama file | ID Drive | Ukuran | Dimensi | Format | Status |
| --- | --- | --- | --- | --- | --- |
| hero.jpg | 1GVytGVbTVrE6Z1gZlR-pQhoz2QhRtSF6 | 182.366 B | 1280×960 | JPEG | OK |
| kepsek.jpg | 1-MyF8kMk0aAjQRekm5IcA1eLtcFhxsbi | 130.145 B | 959×775 | JPEG | OK |
| logo.png | 1TjjTk-0cyGwnVfjmC4hIa4ifR3tloOer | 116.641 B | 320×301 | PNG | OK |
| jadwal.jpg | 1NC4Y2LobrPuAVouvoPt25m_AFu9CN-gf | 177.220 B | 863×488 | JPEG | OK |
| galeri-pembelajaran.jpg | 1GVytGVbTVrE6Z1gZlR-pQhoz2QhRtSF6 | 182.366 B | 1280×960 | JPEG | OK — salinan hero.jpg |
| galeri-upacara-hari-santri.jpg | 1NfT1Dsjm57S_hpTInngSmPO8bPkFzxFb | 304.009 B | 1280×960 | JPEG | OK |
| galeri-wisuda.jpg | 1D6EFXJn0diOcfpiAUswoO1ah1o6mWbZu | 271.725 B | 1600×1067 | JPEG | OK |
| galeri-lomba-agustusan.jpg | 1ZKJlH4RPvL-Q00CHh2rURypYqiJqLwlp | 211.124 B | 1280×960 | JPEG | OK |
| galeri-lomba-kerupuk.jpg | 16Yqf0ONwk1Lv7nFBs_P00wvuQvXIIU0P | 129.937 B | 1280×960 | JPEG | OK |
| galeri-workshop-kosp.jpg | 1En5fIqXFB_6oQPq5xUAOLoq1HsNyIfr0 | 199.911 B | 1280×960 | JPEG | OK |
| galeri-papan-nama.jpg | 1Ha3dLqLICpYO_XjRO84ChuHyh43Xhd_4 | 205.764 B | 1280×959 | JPEG | OK |
| guru-jainul-arifin.jpg | 1-MyF8kMk0aAjQRekm5IcA1eLtcFhxsbi | 130.145 B | 959×775 | JPEG | OK — salinan kepsek.jpg |
| guru-dina-maria-munika.jpg | 1bsITxRS-Y9TTJAfkJw9fFOg0YEkV9-Ij | 21.406 B | 208×264 | JPEG | OK |
| guru-rosita.jpg | 1SQmniycgY-gCxrsMLKnnOlpoSGToARsp | 14.332 B | 207×254 | JPEG | OK |
| guru-muhammad-hilal.jpg | 1PBhqA29fGzDBXPrBCl1YDYj96iUIbzaZ | 65.393 B | 819×940 | JPEG | OK |
| guru-nur-hasanah.jpg | 14qrViezd-X5vqOv5ZTcftdvTPQJdKIKz | 17.809 B | 256×292 | JPEG | OK |
| guru-muhammad-al-barizi-syarifuddin.png | 12j-PmLe1zADiqLXvksT-zZJ0FenfnyoQ | 1.131.346 B | 1200×1600 | PNG | OK |
| guru-eka-putri-vania.png | 1sqfFpVqkW2Ba9tXGvopmCayIKuS5w1Ys | 188.283 B | 433×577 | PNG | OK |
| guru-muhammad-syahrul-faizin.jpg | 1NDc4yD7b2n5XDyEXNtEL1Ku4ILrXSWc9 | 35.975 B | 253×359 | JPEG | OK |
| guru-abdul-wahid-purnama.jpg | 1Di75Fl3Ba3nVmFxh3o5u46hpzDMwt-YO | 16.477 B | 225×291 | JPEG | OK |
| berita-nobar-hari-pahlawan.jpg | 1ohyRL1F6o2OsgeBiOzXAaIMZ3gbLeg4K | 60.614 B | 640×1136 | JPEG | OK |
| berita-hari-guru-2026.jpg | 1Tvki0xSw6e4LLIcaDqZUC_YCtFMVQ1B4 | 413.051 B | 1201×1600 | JPEG | OK |

**Total: 22 file, 20 ID Drive unik** (hero dipakai juga sebagai foto galeri
"Pembelajaran Interaktif di Kelas"; foto kepsek dipakai juga sebagai foto
guru Jainul Arifin).

## Yang TIDAK ada di sini (menunggu data)

- Foto 4 guru yang belum punya foto: Uslifatul Hikmah, Lisnawati Handayani,
  Su'adah, Ahmad Zaky — kolom `foto_url` mereka di seed adalah NULL; kartu
  guru menampilkan inisial sampai fotonya tersedia.
- Potret formal kepala sekolah (foto yang ada adalah close-up dari acara
  wisuda, bukan foto studio).
- Foto fasilitas asli — daftar fasilitas di situs masih contoh berlabel.
