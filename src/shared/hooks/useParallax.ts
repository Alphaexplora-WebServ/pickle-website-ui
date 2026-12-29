import { useRef } from 'react';
import { useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** Moves a picture slightly inside its frame while the frame crosses the screen. */
export const useParallax = (amount = 7) => {
  const ref = useRef<HTMLDivElement>(null);
  const shift = useReducedMotion() ? 0 : amount;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  return { ref, y: useTransform(scrollYProgress, [0, 1], [`-${shift}%`, `${shift}%`]) };
};
