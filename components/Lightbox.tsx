import { Modal, ModalCloseButton } from './Modal';

export function Lightbox({
  open,
  onClose,
  src,
  alt,
  caption,
}: {
  open: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="fade-in my-auto w-full max-w-3xl">
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg font-bold text-navy"
            aria-label="Tutup"
          >
            &times;
          </button>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="mt-3 max-h-[75vh] w-full rounded-2xl bg-black object-contain"
        />
        <p className="mt-3 text-center font-semibold text-white">{caption}</p>
      </div>
    </Modal>
  );
}
