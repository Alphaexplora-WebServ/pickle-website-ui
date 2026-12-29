import { motion, useReducedMotion } from 'framer-motion';

/** Phones only: on wider screens the photos move as you scroll down, so there is nothing to drag. */
export const DragCue = () => {
  const still = useReducedMotion();
  return (
    <p className="flex items-center gap-4 text-lg font-bold text-gold md:hidden">
      Drag to see more
      <motion.svg aria-hidden="true" viewBox="0 0 44 16" className="h-4 w-11 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
        animate={still ? undefined : { x: [0, 12, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M2 8H41M34.5 2L41 8L34.5 14" />
      </motion.svg>
    </p>
  );
};
