import { motion } from 'framer-motion';

const colours = ['bg-green', 'bg-coral', 'bg-aqua ring-1 ring-navy/10', 'bg-navy', 'bg-gold'];

/** The five bars under the wordmark. They slide out one by one when they come into view. */
export const BrandBars = ({ className = '', onDark = false }: { className?: string; onDark?: boolean }) => (
  <motion.div aria-hidden="true" className={`flex gap-1.5 ${className}`} initial="hidden" whileInView="shown" viewport={{ once: true }} transition={{ staggerChildren: 0.08 }}>
    {colours.map((colour, i) => (
      <motion.span key={colour} className={`h-1.5 flex-1 origin-left rounded-full ${onDark && i === 3 ? 'bg-paper' : colour}`}
        variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] } } }} />
    ))}
  </motion.div>
);
