import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { BookViewModel, Menu } from '../viewModels/useBookViewModel';

interface Props { vm: BookViewModel; menu: Menu; step: number; title: string; value: string; isSet: boolean; children: ReactNode }

/** Closed, it shows only what was picked. Only one is open at a time. */
export const Dropdown = ({ vm, menu, step, title, value, isSet, children }: Props) => {
  const isOpen = vm.menu === menu;
  return (
    <section aria-label={title} className={`rounded-2xl border transition-colors duration-300 ${isOpen ? 'border-gold/70 bg-paper/[0.06]' : 'border-aqua/15 bg-paper/[0.03] hover:border-aqua/40'}`}>
      <h2 className="font-sans text-base normal-case tracking-normal">
        <button type="button" id={`${menu}-menu`} aria-expanded={isOpen} aria-controls={`${menu}-panel`} onClick={() => vm.toggleMenu(menu)}
          className="flex min-h-[4.5rem] w-full scroll-mt-24 items-center gap-3 rounded-2xl px-4 py-2 text-left md:px-5">
          <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-full border text-sm font-bold ${isSet ? 'border-gold bg-gold text-ink' : 'border-aqua/40'}`}>{step}</span>
          <span className="mr-auto min-w-0">
            <span className="block text-sm font-normal text-paper/75">{title}</span>
            <span className="block text-lg font-bold leading-tight">{value}</span>
          </span>
          <svg aria-hidden="true" viewBox="0 0 16 16" className={`size-5 shrink-0 text-gold transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </h2>
      <div id={`${menu}-panel`}>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
              <div className="px-4 pb-4 pt-1 md:px-5 md:pb-5">{children}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
