import { motion } from 'framer-motion';

/** A rule that draws itself from the left, like a court line being painted. */
export const DrawnLine = ({ className = '' }: { className?: string }) => (
  <motion.span aria-hidden="true" className={`block origin-left ${className}`} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
    viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }} />
);
