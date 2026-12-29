import { motion } from 'framer-motion';
import { useParallax } from '../hooks/useParallax';
import { photoSrcSet } from '../utils/photo';
import { CourtLines } from './art/CourtLines';
import { Mark } from './art/Mark';

interface Props { url?: string; caption: string; className?: string; sizes?: string; still?: boolean }

/** A photo that wipes open and drifts inside its frame, or a labelled frame when there is no photo yet. */
export const PhotoFrame = ({ url, caption, className = '', sizes = '(min-width: 768px) 50vw, 100vw', still = false }: Props) => {
  const { ref, y } = useParallax();
  if (!url) {
    return (
      <div role="img" aria-label={`Photo to follow: ${caption}`} className={`relative isolate flex w-full flex-col items-center justify-center overflow-hidden bg-green p-4 text-center text-aqua ${className}`}>
        <CourtLines className="absolute inset-0 -z-10 size-full text-aqua/25" />
        <Mark className="size-14" />
        <p className="mt-3 font-display text-2xl">{caption}</p>
        <p className="text-sm">Photo to follow</p>
      </div>
    );
  }
  const image = { src: url, srcSet: photoSrcSet(url), sizes, alt: caption, loading: 'lazy', decoding: 'async' } as const;
  if (still) return <div className={`overflow-hidden bg-mist ${className}`}><img {...image} className="size-full object-cover" /></div>;
  return (
    <motion.div ref={ref} initial="closed" whileInView="open" viewport={{ once: true, amount: 0.15 }} className={`relative w-full overflow-hidden ${className}`}>
      <motion.div className="absolute inset-0 overflow-hidden bg-mist" variants={{ closed: { clipPath: 'inset(100% 0% 0% 0%)' }, open: { clipPath: 'inset(0% 0% 0% 0%)' } }} transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}>
        <motion.img {...image} style={{ y }} className="absolute -top-[10%] left-0 h-[120%] w-full object-cover" />
      </motion.div>
    </motion.div>
  );
};
