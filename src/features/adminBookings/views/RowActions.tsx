import { useEffect, useId, useRef, useState } from 'react';

export interface RowAction { label: string; onSelect: () => void; danger?: boolean }

const WIDTH = 208;
const ITEM_HEIGHT = 48;

/** The three-dot menu of one row. A native popover, so the table's scroll area cannot cut it off. */
export const RowActions = ({ label, actions }: { label: string; actions: RowAction[] }) => {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const close = () => menu.current?.hidePopover();
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    return () => { window.removeEventListener('scroll', close, true); window.removeEventListener('resize', close); };
  }, [isOpen]);

  /** Under the button, or above it near the bottom of the screen. */
  const place = () => {
    if (!button.current || !menu.current) return;
    const box = button.current.getBoundingClientRect();
    const height = actions.length * ITEM_HEIGHT + 16;
    const fitsBelow = box.bottom + height + 8 < window.innerHeight;
    menu.current.style.left = `${Math.max(8, box.right - WIDTH)}px`;
    menu.current.style.top = `${fitsBelow ? box.bottom + 4 : box.top - height - 4}px`;
  };

  if (actions.length === 0) return null;
  return (
    <>
      <button ref={button} type="button" popoverTarget={id} aria-expanded={isOpen} aria-label={label}
        className={`grid size-11 place-items-center rounded-full transition-colors hover:bg-mist ${isOpen ? 'bg-mist' : ''}`}>
        <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="currentColor"><circle cx="10" cy="4" r="1.8" /><circle cx="10" cy="10" r="1.8" /><circle cx="10" cy="16" r="1.8" /></svg>
      </button>
      <div ref={menu} id={id} popover="auto" onBeforeToggle={(e) => { if (e.newState === 'open') place(); }} onToggle={(e) => setIsOpen(e.newState === 'open')}
        style={{ width: WIDTH }} className="fixed inset-auto m-0 rounded-2xl border border-line bg-white p-2 text-ink shadow-[0_18px_40px_-16px_rgba(24,45,57,0.45)]">
        {actions.map((action) => (
          <button key={action.label} type="button" onClick={() => { menu.current?.hidePopover(); action.onSelect(); }}
            className={`flex h-12 w-full items-center rounded-xl px-4 text-left font-semibold hover:bg-mist ${action.danger ? 'text-coral-deep' : ''}`}>{action.label}</button>
        ))}
      </div>
    </>
  );
};
