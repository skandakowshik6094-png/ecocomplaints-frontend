import { useRef } from 'react';
import { Maximize2, X } from 'lucide-react';

export default function ComplaintPhoto({ src, title }) {
  const dialog = useRef(null);
  return (
    <>
      <button type="button" className="relative block w-full cursor-zoom-in rounded-xl"
        aria-label={'View full photo for ' + title} onClick={() => dialog.current.showModal()}>
        <img src={src} alt="" className="w-full h-48 object-cover rounded-xl border border-gray-100" />
        <span className="absolute bottom-3 right-3 p-2 rounded-full bg-black/70 text-white"><Maximize2 size={20} /></span>
      </button>
      <dialog ref={dialog} aria-label="Full complaint photo"
        className="m-auto bg-transparent backdrop:bg-black/90"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <button type="button" aria-label="Close photo" className="fixed right-4 top-4 rounded-full bg-white p-3"
          onClick={() => dialog.current.close()}><X /></button>
        <img src={src} alt={title || 'Complaint'} className="w-[94vw] h-[82dvh] object-contain" />
      </dialog>
    </>
  );
}
