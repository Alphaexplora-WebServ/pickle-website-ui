import { useEffect, useRef, useState } from 'react';
import { useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** On wide screens, scrolling down walks sideways along the wall of photos. Phones swipe it instead. */
export const useGalleryViewModel = () => {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const still = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const travel = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 112px', 'end end'] });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const pinned = !still && window.matchMedia('(min-width: 768px)').matches;
      const next = pinned ? Math.max(0, track.scrollWidth - document.documentElement.clientWidth) : 0;
      travel.set(next);
      setDistance(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener('resize', measure);
    return () => { observer.disconnect(); window.removeEventListener('resize', measure); };
  }, [still, travel]);

  return { ref, trackRef, distance, isPinned: distance > 0, x: useTransform(() => -scrollYProgress.get() * travel.get()) };
};
