import { Modal, ModalCloseButton } from './Modal';
import { SITE } from '@/lib/site';
import type { Profil } from '@/lib/types';

export function ProfilModal({
  open,
  onClose,
  profil,
}: {
  open: boolean;
  onClose: () => void;
  profil: Profil;
}) {
  const visi = profil['Visi'] ?? '';
  const misi = profil['Misi'] ?? '';
  const tujuan = profil['Tujuan'] ?? '';
  const sambutan = profil['Sambutan'] ?? '';
  const sejarah = profil['Sejarah'] ?? '';

  return (
    <Modal open={open} onClose={onClose}>
      <div className="fade-in my-auto w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-extrabold text-navy sm:text-2xl">Profil Lengkap Sekolah</h3>
          <ModalCloseButton onClose={onClose} />
        </div>
        <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
          <div>
            <h4 className="font-bold text-navy">Sejarah Singkat</h4>
            <p className="mt-1">{sejarah}</p>
          </div>
          <div>
            <h4 className="font-bold text-navy">Sambutan Kepala Sekolah</h4>
            <p className="mt-1">{sambutan}</p>
          </div>
          <div>
            <h4 className="font-bold text-navy">Visi</h4>
            <div className="mt-1 whitespace-pre-line">{visi}</div>
          </div>
          <div>
            <h4 className="font-bold text-navy">Misi</h4>
            <div className="mt-1 whitespace-pre-line">{misi}</div>
          </div>
          <div>
            <h4 className="font-bold text-navy">Tujuan</h4>
            <div className="mt-1 whitespace-pre-line">{tujuan}</div>
          </div>
          <div className="rounded-2xl bg-canvas p-4">
            <h4 className="font-bold text-navy">Legalitas</h4>
            <ul className="mt-2 space-y-1 text-sm">
              <li>NPSN: <strong>{SITE.npsn}</strong></li>
              <li>Status: {SITE.status}</li>
              <li>Tanggal Operasional: {SITE.tanggalOperasional}</li>
              <li>No. SK Operasional: {SITE.skOperasional}</li>
              <li>Naungan: {SITE.naungan}</li>
              <li>Kepala Sekolah: {SITE.kepalaSekolah}</li>
              <li>Terintegrasi dengan Pondok Pesantren Sirojul Ulum As-Sarqowi</li>
            </ul>
          </div>
        </div>
      </div>
    </Modal>
  );
}
