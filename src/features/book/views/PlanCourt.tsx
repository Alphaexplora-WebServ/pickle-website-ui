import { motion, useReducedMotion } from 'framer-motion';
import type { CourtState } from '../viewModels/useBookViewModel';

const look: Record<CourtState, { apron: string; court: string; kitchen: string; line: string; ring: string; opacity: number }> = {
  idle: { apron: '#2b5b56', court: '#7fa9b1', kitchen: '#8f5349', line: '#2b5b56', ring: 'rgba(217,255,255,0.2)', opacity: 0.75 },
  open: { apron: '#387667', court: '#d9ffff', kitchen: '#d15d44', line: '#387667', ring: '#d5a336', opacity: 1 },
  taken: { apron: '#1d3541', court: '#27434f', kitchen: '#22394a', line: '#1d3541', ring: 'rgba(217,255,255,0.12)', opacity: 0.85 },
  yours: { apron: '#f6f0ee', court: '#d5a336', kitchen: '#b98521', line: '#f6f0ee', ring: '#d5a336', opacity: 1 },
};
const players = [[9, 13], [19, 9], [9, 43], [19, 47]];

/** One court from above, to scale. Its colours glide between states; a rally starts on the one you pick. */
export const PlanCourt = ({ state, id }: { state: CourtState; id: string }) => {
  const still = useReducedMotion();
  const { apron, court, kitchen, line, ring, opacity } = look[state];
  const ease = { duration: 0.5 };
  return (
    <svg viewBox="0 0 28 56" className="block h-auto w-full" aria-hidden="true">
      <defs>
        <pattern id={`hatch-${id}`} width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width=".7" height="2.2" fill="#d9ffff" opacity=".16" /></pattern>
      </defs>
      <motion.g initial={false} animate={{ opacity }} transition={ease}>
        <motion.rect x=".6" y=".6" width="26.8" height="54.8" rx="2.6" fill="none" strokeWidth=".6" initial={false} animate={{ stroke: ring }} transition={ease} />
        <motion.rect x="2.2" y="4.2" width="23.6" height="47.6" rx="1.4" initial={false} animate={{ fill: apron }} transition={ease} />
        <motion.rect x="4" y="6" width="20" height="44" initial={false} animate={{ fill: court }} transition={ease} />
        <motion.rect x="4" y="21" width="20" height="14" initial={false} animate={{ fill: kitchen }} transition={ease} />
        <motion.path d="M14 6V21M14 35V50" fill="none" strokeWidth=".7" initial={false} animate={{ stroke: line }} transition={ease} />
        {state === 'taken' && <rect x="4" y="6" width="20" height="44" fill={`url(#hatch-${id})`} />}
        <path d="M2.8 28H25.2" stroke="#182d39" strokeWidth="1.1" opacity=".45" />
        <path d="M1.6 27.7H26.4" stroke="#e3d3cc" strokeWidth=".8" strokeLinecap="round" />
        {players.map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r="1.35" fill="#244151" stroke="#f6f0ee" strokeWidth=".35" initial={false}
            animate={{ scale: state === 'yours' ? 1 : 0, opacity: state === 'yours' ? 1 : 0 }} transition={{ delay: state === 'yours' ? 0.08 * i : 0, type: 'spring', stiffness: 260, damping: 18 }} />
        ))}
        {state === 'yours' && !still && (
          <motion.circle r=".85" fill="#f6f0ee" initial={{ x: 9, y: 15 }} animate={{ x: [9, 19, 19, 9, 9], y: [15, 45, 11, 41, 15] }} transition={{ duration: 4.4, repeat: Infinity, ease: 'linear' }} />
        )}
      </motion.g>
    </svg>
  );
};
