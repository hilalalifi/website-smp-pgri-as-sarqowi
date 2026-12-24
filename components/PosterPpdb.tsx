'use client';

import { useEffect, useState } from 'react';
import { Modal } from './Modal';

export const POSTER_PPDB_URL =
  'https://prbnetgagviszdxqxlcw.supabase.co/storage/v1/object/public/smp-assets/poster-ppdb-2027-2028.jpg';

export const POSTER_PPDB_ALT =
  'Poster Penerimaan Peserta Didik Baru PPDB 2027/2028 Yayasan Darul Ilmi Sonokembang';

/**
 * Popup poster PPDB saat website dibuka.
 * Ditampilkan sekali per sesi browser agar tidak menghalangi setiap
 * perpindahan halaman; sesi baru menampilkan poster lagi.
 */
export function PosterPpdbPopup({ onOpenPpdb }: { onOpenPpdb: () => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem('poster-ppdb-2027-2028-ditutup') === '1') return;
    } catch {
      // Penyimpanan sesi tidak tersedia: poster tetap ditampilkan.
    }
    const t = window.setTimeout(() => setOpen(true), 500);
    return () => window.clearTimeout(t);
  }, []);

  function close() {
    try {
      window.sessionStorage.setItem('poster-ppdb-2027-2028-ditutup', '1');
    } catch {
      // Abaikan: popup tetap bisa ditutup untuk tampilan saat ini.
    }
    setOpen(false);
  }

  function daftar() {
    close();
    onOpenPpdb();
  }

  return (
    <Modal open={open} onClose={close}>
      <div className="fade-in relative my-auto w-full max-w-[min(94vw,560px)] rounded-3xl bg-white p-3 shadow-2xl sm:p-4">
        <button
          onClick={close}
          className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-navy/85 text-xl font-bold text-white shadow-lg transition hover:bg-navy"
          aria-label="Tutup poster PPDB"
        >
          &times;
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={POSTER_PPDB_URL}
          alt={POSTER_PPDB_ALT}
          className="mx-auto max-h-[72dvh] w-auto max-w-full rounded-2xl object-contain"
        />
        <div className="flex flex-col gap-2 px-1 pb-1 pt-3 sm:flex-row">
          <button
            onClick={daftar}
            className="flex-1 rounded-full bg-gold px-6 py-3 font-bold text-white transition hover:bg-amber-500"
          >
            Daftar PPDB Online
          </button>
          <button
            onClick={close}
            className="rounded-full border border-slate-300 px-6 py-3 font-bold text-navy transition hover:bg-slate-50"
          >
            Tutup
          </button>
        </div>
      </div>
    </Modal>
  );
}
