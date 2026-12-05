/**
 * Elemen bersama halaman-halaman dalam (Profil, Akademik):
 * header halaman + grid tombol menu yang masing-masing menuju halaman tersendiri.
 */

export function SubPageHeader({
  kicker,
  title,
  desc,
  backHref,
  backLabel,
}: {
  kicker: string;
  title: string;
  desc?: string;
  backHref: string;
  backLabel: string;
}) {
  return (
    <div className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
        <a href={backHref} className="text-sm font-bold text-gold hover:underline">
          &larr; {backLabel}
        </a>
        <p className="mt-5 text-sm font-bold tracking-widest text-gold">{kicker}</p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h1>
        {desc ? <p className="mt-3 max-w-2xl text-slate-300">{desc}</p> : null}
      </div>
    </div>
  );
}

export type MenuButtonItem = {
  href: string;
  icon: string;
  title: string;
  desc: string;
};

/** Grid tombol menu — tiap tombol menuju halaman tersendiri. */
export function MenuButtons({ items }: { items: MenuButtonItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="group rounded-2xl border border-slate-100 bg-white p-6 shadow transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          <span
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-xl text-brand"
            aria-hidden="true"
          >
            {item.icon}
          </span>
          <h2 className="mt-4 text-lg font-bold text-navy group-hover:text-brand">{item.title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.desc}</p>
          <span className="mt-4 inline-block text-sm font-bold text-brand">
            Buka halaman &rarr;
          </span>
        </a>
      ))}
    </div>
  );
}
