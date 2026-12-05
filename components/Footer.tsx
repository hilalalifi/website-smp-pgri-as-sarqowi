import { SITE } from '@/lib/site';

export function Footer({ onOpenPpdb }: { onOpenPpdb: () => void }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand font-extrabold text-white"
              aria-hidden="true"
            >
              AS
            </span>
            <p className="font-extrabold leading-tight text-white">
              SMP PGRI
              <br />
              AS SARQOWI
            </p>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            NPSN {SITE.npsn} &middot; Sekolah Swasta
            <br />
            {SITE.address}
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-3 inline-block break-all text-sm text-white hover:underline"
          >
            {SITE.email}
          </a>
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block text-sm text-white hover:underline"
          >
            WhatsApp: {SITE.whatsapp}
          </a>
          <p className="mt-3 text-sm">
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Instagram: @smppgriassarqowi
            </a>
            <br />
            <a
              href={SITE.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              TikTok: @smpassarqowi01
            </a>
          </p>
        </div>
        <div>
          <h3 className="font-bold text-white">Tautan Cepat</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="/" className="hover:text-white">Beranda</a></li>
            <li><a href="/profil/" className="hover:text-white">Profil Sekolah</a></li>
            <li><a href="/akademik/" className="hover:text-white">Akademik</a></li>
            <li><a href="/#kesiswaan" className="hover:text-white">Kesiswaan &amp; Galeri</a></li>
            <li><a href="/#informasi" className="hover:text-white">Berita &amp; Pengumuman</a></li>
            <li><a href="/#kontak" className="hover:text-white">Kontak</a></li>
            <li>
              <button onClick={onOpenPpdb} className="font-bold text-gold hover:underline">
                Daftar PPDB Online
              </button>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-white">Lokasi Sekolah</h3>
          <p className="mt-4 text-sm">{SITE.addressShort}</p>
          <iframe
            title="Peta lokasi SMP PGRI AS SARQOWI"
            src={SITE.mapsEmbed}
            className="mt-3 h-52 w-full rounded-2xl border-0 bg-slate-800"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          ></iframe>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-4 py-4 text-xs text-slate-400">
          <p>&copy; {year} SMP PGRI AS SARQOWI. Hak cipta dilindungi.</p>
          <p>Naungan: {SITE.naungan}</p>
        </div>
      </div>
    </footer>
  );
}
