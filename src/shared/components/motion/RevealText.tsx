import { motion } from 'framer-motion';

const word = { hidden: { y: '115%' }, shown: { y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } } };

/** Words rise into place from behind a line, one after another. */
export const RevealText = ({ text }: { text: string }) => (
  <motion.span key={text} className="block" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.4 }} transition={{ staggerChildren: 0.07 }}>
    {text.split(' ').map((part, i) => (
      <span key={`${part}${i}`}>
        {i > 0 && ' '}
        <span className="-mb-[0.22em] inline-block overflow-hidden pb-[0.22em] pr-[0.04em] align-top">
          <motion.span className="inline-block" variants={word}>{part}</motion.span>
        </span>
      </span>
    ))}
  </motion.span>
);
