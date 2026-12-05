'use client';

import { useState } from 'react';
import { NAV_LINKS, SITE } from '@/lib/site';

export function Navbar({ logoUrl, onOpenPpdb }: { logoUrl: string; onOpenPpdb: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex items-center justify-between gap-4 px-4 py-3">
        <a href="#beranda" className="flex min-w-0 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoUrl}
            alt="Logo SMP PGRI AS SARQOWI"
            className="h-11 w-11 shrink-0 rounded-full bg-white object-contain p-0.5 ring-1 ring-slate-200"
          />
          <span className="min-w-0">
            <span className="block truncate text-base font-extrabold leading-tight text-navy sm:text-lg">
              SMP PGRI AS SARQOWI
            </span>
            <span className="block text-[11px] text-slate-500 sm:text-xs">
              Gondanglegi &middot; Kab. Malang &middot; NPSN {SITE.npsn}
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-700 lg:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...('external' in link && link.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPpdb}
            className="hidden rounded-full bg-gold px-4 py-2.5 text-sm font-bold text-white transition hover:bg-amber-500 sm:inline-flex"
          >
            Daftar PPDB
          </button>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy lg:hidden"
            aria-label="Buka menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            &#9776;
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 lg:hidden">
          <nav className="grid gap-1 text-sm font-semibold text-slate-700" aria-label="Navigasi mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...('external' in link && link.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                onClick={() => setMenuOpen(false)}
                className="border-b border-slate-100 py-2 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenPpdb();
              }}
              className="mt-2 rounded-full bg-gold px-4 py-2.5 font-bold text-white"
            >
              Daftar PPDB Online
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
