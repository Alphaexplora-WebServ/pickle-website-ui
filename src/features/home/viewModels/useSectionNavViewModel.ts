import { useEffect, useRef, useState } from 'react';
import { useScroll, useSpring, useTransform } from 'framer-motion';

const links = [
  ['about', 'About'], ['courts', 'Courts'], ['gallery', 'Gallery'], ['amenities', 'Amenities'], ['programs', 'Programs'],
  ['rates', 'Rates'], ['how', 'Booking'], ['rules', 'House rules'], ['faq', 'FAQ'], ['visit', 'Visit'],
] as const;

/** Jumping to a section first loads everything, so lazy sections cannot shift the target. */
export const useSectionNavViewModel = (preload: () => Promise<unknown>) => {
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState('');
  const listRef = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -54% 0px' });
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  // On phones the row of links slides so the current one stays in view.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>('[aria-current]');
    if (list && item) list.scrollTo({ left: item.offsetLeft - list.clientWidth / 2 + item.offsetWidth / 2, behavior: 'smooth' });
  }, [active]);

  const goTo = async (id: string) => {
    await preload();
    setShowAll(true);
    // React holds a suspended section back for about 300 ms before showing it.
    setTimeout(() => document.getElementById(id)?.scrollIntoView(), showAll ? 0 : 450);
  };

  return {
    links, showAll, goTo, active, listRef, progress,
    ballLeft: useTransform(progress, (p) => `${p * 100}%`),
    ballTurn: useTransform(progress, (p) => p * 2880),
  };
};
