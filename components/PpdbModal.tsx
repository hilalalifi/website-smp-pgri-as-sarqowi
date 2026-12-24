'use client';

import { useState, type FormEvent } from 'react';
import { Modal, ModalCloseButton } from './Modal';
import { insertPpdb } from '@/lib/supabase';
import { SITE } from '@/lib/site';
import { POSTER_PPDB_ALT, POSTER_PPDB_URL } from './PosterPpdb';

/**
 * Formulir PPDB Online — validasi sama seperti situs Apps Script v8
 * (Index.html / Code.gs submitPPDB):
 * - Nama lengkap, asal sekolah, jenis kelamin, alamat: wajib.
 * - NISN: opsional; bila diisi harus tepat 10 digit angka.
 * - Email: opsional; bila diisi harus berformat email yang valid.
 * Data dikirim sebagai INSERT langsung ke tabel Supabase ppdb_registrations.
 */
export function PpdbModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [nama, setNama] = useState('');
  const [nisn, setNisn] = useState('');
  const [asalSekolah, setAsalSekolah] = useState('');
  const [jenisKelamin, setJenisKelamin] = useState('');
  const [alamat, setAlamat] = useState('');
  const [email, setEmail] = useState('');
  const [catatan, setCatatan] = useState('');
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [sending, setSending] = useState(false);

  function reset() {
    setNama('');
    setNisn('');
    setAsalSekolah('');
    setJenisKelamin('');
    setAlamat('');
    setEmail('');
    setCatatan('');
    setMsg(null);
    setSending(false);
  }

  function close() {
    reset();
    onClose();
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const namaV = nama.trim();
    const nisnV = nisn.trim();
    const asalV = asalSekolah.trim();
    const alamatV = alamat.trim();
    const emailV = email.trim();
    const catatanV = catatan.trim();

    if (!namaV || !asalV || !jenisKelamin || !alamatV) {
      setMsg({ text: 'Mohon lengkapi semua kolom bertanda *.', ok: false });
      return;
    }
    if (nisnV && !/^[0-9]{10}$/.test(nisnV)) {
      setMsg({ text: 'NISN harus 10 digit angka (atau dikosongkan bila belum ada).', ok: false });
      return;
    }
    if (emailV && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailV)) {
      setMsg({ text: 'Format email tidak valid.', ok: false });
      return;
    }

    setSending(true);
    const res = await insertPpdb({
      nama_lengkap: namaV,
      nisn: nisnV || null,
      asal_sekolah: asalV,
      jenis_kelamin: jenisKelamin,
      alamat: alamatV,
      email: emailV || null,
      catatan: catatanV || null,
    });
    setSending(false);
    setMsg({ text: res.message, ok: res.ok });
    if (res.ok) {
      reset();
      setMsg({ text: res.message, ok: true });
      setTimeout(() => close(), 1800);
    }
  }

  const inputCls =
    'mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-brand focus:shadow-[0_0_0_3px_rgba(153,27,27,.12)] focus:outline-none';

  return (
    <Modal open={open} onClose={close}>
      <div className="fade-in my-auto w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-extrabold text-navy sm:text-2xl">Formulir PPDB Online</h3>
            <p className="mt-1 text-sm text-slate-500">
              Pendaftaran Peserta Didik Baru — SMP PGRI AS SARQOWI
            </p>
          </div>
          <ModalCloseButton onClose={close} />
        </div>
        <figure className="mx-auto mt-5 w-fit overflow-hidden rounded-2xl border border-slate-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={POSTER_PPDB_URL}
            alt={POSTER_PPDB_ALT}
            className="mx-auto max-h-[65dvh] w-auto max-w-full object-contain"
          />
        </figure>
        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <div>
            <label htmlFor="fNama" className="block text-sm font-bold text-navy">
              Nama Lengkap *
            </label>
            <input
              id="fNama"
              required
              type="text"
              placeholder="Nama lengkap calon peserta didik"
              className={inputCls}
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="fNisn" className="block text-sm font-bold text-navy">
                NISN <span className="font-normal text-slate-500">(10 digit, bila ada)</span>
              </label>
              <input
                id="fNisn"
                type="text"
                inputMode="numeric"
                pattern="[0-9]{10}"
                title="NISN terdiri dari 10 digit angka"
                placeholder="Contoh: 0123456789"
                className={inputCls}
                value={nisn}
                onChange={(e) => setNisn(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="fJK" className="block text-sm font-bold text-navy">
                Jenis Kelamin *
              </label>
              <select
                id="fJK"
                required
                className={`${inputCls} bg-white`}
                value={jenisKelamin}
                onChange={(e) => setJenisKelamin(e.target.value)}
              >
                <option value="">— Pilih —</option>
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="fAsal" className="block text-sm font-bold text-navy">
              Asal Sekolah *
            </label>
            <input
              id="fAsal"
              required
              type="text"
              placeholder="Contoh: SDN Sepanjang 1"
              className={inputCls}
              value={asalSekolah}
              onChange={(e) => setAsalSekolah(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="fAlamat" className="block text-sm font-bold text-navy">
              Alamat *
            </label>
            <textarea
              id="fAlamat"
              required
              rows={2}
              placeholder="Alamat lengkap tempat tinggal"
              className={inputCls}
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="fEmail" className="block text-sm font-bold text-navy">
              Email Orang Tua / Siswa
            </label>
            <input
              id="fEmail"
              type="email"
              placeholder="nama@email.com"
              className={inputCls}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="fCatatan" className="block text-sm font-bold text-navy">
              Catatan
            </label>
            <textarea
              id="fCatatan"
              rows={2}
              placeholder="Catatan tambahan (opsional)"
              className={inputCls}
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
            />
          </div>
          {msg && (
            <p
              className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                msg.ok
                  ? 'border border-green-200 bg-green-50 text-green-800'
                  : 'border border-red-200 bg-red-50 text-red-800'
              }`}
            >
              {msg.text}
            </p>
          )}
          <button
            type="submit"
            disabled={sending}
            className="w-full rounded-full bg-gold py-3.5 font-bold text-white transition hover:bg-amber-500 disabled:opacity-60"
          >
            {sending ? 'Mengirim...' : 'Kirim Pendaftaran'}
          </button>
          <p className="text-center text-xs text-slate-500">
            Data tersimpan di database sekolah. Informasi lanjutan dikirim melalui email{' '}
            {SITE.email}.
          </p>
        </form>
      </div>
    </Modal>
  );
}
