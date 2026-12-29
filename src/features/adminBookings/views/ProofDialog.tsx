import { useEffect, useRef } from 'react';

export const ProofDialog = ({ url, reference, onClose }: { url: string; reference: string; onClose: () => void }) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (!ref.current?.open) ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} onClose={onClose} aria-label={`Payment for ${reference}`} className="m-auto max-w-md p-4 backdrop:bg-ink/70">
      <img src={url} alt={`Payment screenshot for ${reference}`} className="max-h-[70vh] w-full object-contain" />
      <button type="button" className="btn btn-ink mt-3 w-full" onClick={() => ref.current?.close()}>Close</button>
    </dialog>
  );
};
