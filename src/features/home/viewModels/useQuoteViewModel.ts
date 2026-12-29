import { useEffect, useRef, useState } from 'react';
import { useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** The badge comes to life: a round court opens until it fills the screen, then the words arrive. */
export const useQuoteViewModel = () => {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const [isTall, setIsTall] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.6', 'end end'] });

  useEffect(() => {
    const query = window.matchMedia('(max-aspect-ratio: 1/1)');
    const update = () => setIsTall(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // Percentages of a circle radius mean the same thing in CSS clip-path and in SVG, so ring and photo stay together.
  const radius = useTransform(scrollYProgress, [0.33, 0.7], [still ? 110 : 25.5, 110]);
  return {
    ref,
    clipPath: useTransform(radius, (r) => `circle(${r}% at 50% 50%)`),
    ringRadius: useTransform(radius, (r) => `${r * 1.07}%`),
    discRadius: useTransform(radius, (r) => `${r * 1.17}%`),
    photoScale: useTransform(scrollYProgress, [0, 0.27, 0.44, 0.74], isTall ? [0.5, 0.5, 1.02, 1.2] : [0.8, 0.8, 1.05, 1.5]),
    shade: useTransform(scrollYProgress, [0.55, 0.76], [still ? 0.72 : 0, 0.72]),
    textOpacity: useTransform(scrollYProgress, [0.66, 0.8], [still ? 1 : 0, 1]),
    textY: useTransform(scrollYProgress, [0.66, 0.84], [still ? 0 : 60, 0]),
  };
};
