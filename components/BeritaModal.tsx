import { Modal, ModalCloseButton } from './Modal';
import type { Berita } from '@/lib/types';
import { formatTanggal } from '@/lib/utils';

export function BeritaModal({
  open,
  onClose,
  berita,
}: {
  open: boolean;
  onClose: () => void;
  berita: Berita | null;
}) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="fade-in my-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        {berita?.gambar_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={berita.gambar_url}
            alt=""
            className="mx-auto max-h-[70vh] w-auto max-w-full object-contain"
          />
        )}
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand">
              {berita?.kategori || 'Pengumuman'}
            </span>
            <ModalCloseButton onClose={onClose} />
          </div>
          <h3 className="mt-3 text-xl font-extrabold leading-snug text-navy sm:text-2xl">
            {berita?.judul ?? ''}
          </h3>
          <p className="mt-2 text-sm text-slate-500">{formatTanggal(berita?.tanggal ?? null)}</p>
          <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-base">
            {berita?.isi ?? ''}
          </div>
        </div>
      </div>
    </Modal>
  );
}
