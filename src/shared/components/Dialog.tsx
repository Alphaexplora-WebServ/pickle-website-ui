import { useEffect, useRef, type ReactNode } from 'react';

/** A window over the page. Escape, the Close button and a tap outside all close it. */
export const Dialog = ({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (!ref.current?.open) ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} onClose={onClose} aria-label={title} onMouseDown={(e) => { if (e.target === ref.current) ref.current?.close(); }}
      className="m-auto max-h-[92svh] w-[min(44rem,calc(100vw-1.5rem))] overflow-y-auto rounded-3xl bg-white p-0 text-ink backdrop:bg-deep/75">
      <div className="p-5 md:p-8">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-2xl">{title}</h2>
          <button type="button" onClick={() => ref.current?.close()} className="min-h-11 px-2 font-semibold underline underline-offset-4">Close</button>
        </div>
        {children}
      </div>
    </dialog>
  );
};
