import { SITE } from '@/lib/site';

export function TopBar({ logoUrl, onOpenPpdb }: { logoUrl: string; onOpenPpdb: () => void }) {
  return (
    <div className="bg-navy text-xs text-slate-200 sm:text-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2">
        <p className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoUrl}
            alt="Logo SMP PGRI AS SARQOWI"
            className="h-9 w-9 shrink-0 rounded-full bg-white object-contain p-0.5"
            loading="lazy"
          />
          <span aria-hidden="true">&#128205;</span>
          <span>{SITE.addressShort}</span>
        </p>
        <div className="flex items-center gap-3">
          <a href={`mailto:${SITE.email}`} className="underline underline-offset-2 hover:text-white">
            {SITE.email}
          </a>
          <span className="hidden text-slate-500 sm:inline">|</span>
          <button
            onClick={onOpenPpdb}
            className="rounded-full bg-gold px-3 py-1 font-semibold text-white transition hover:bg-amber-500"
          >
            Info PPDB
          </button>
        </div>
      </div>
    </div>
  );
}
