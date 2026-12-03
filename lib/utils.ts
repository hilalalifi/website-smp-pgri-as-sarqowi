/** Format tanggal ISO (yyyy-mm-dd) menjadi "10 November 2026" (id-ID). */
export function formatTanggal(str: string | null): string {
  if (!str) return '';
  const d = new Date(str);
  if (isNaN(d.getTime())) return String(str);
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Inisial 2 huruf pertama dari nama (untuk kartu guru tanpa foto). */
export function initials(nama: string): string {
  return (nama || '?')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] ?? '')
    .join('')
    .toUpperCase();
}
