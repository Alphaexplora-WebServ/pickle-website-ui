import { motion, useTransform, type MotionValue } from 'framer-motion';
import strip from '../../../assets/ball-strip.webp';

const FRAMES = 24;

/** A ball that really turns: 24 rendered frames, so the light stays put while the holes move. */
export const SpinningBall = ({ turn, className = '' }: { turn: MotionValue<number>; className?: string }) => {
  const backgroundPositionX = useTransform(turn, (t) => `${((((Math.floor(t * FRAMES) % FRAMES) + FRAMES) % FRAMES) / (FRAMES - 1)) * 100}%`);
  return <motion.div aria-hidden="true" className={`aspect-square bg-no-repeat ${className}`} style={{ backgroundImage: `url(${strip})`, backgroundSize: `${FRAMES * 100}% 100%`, backgroundPositionX }} />;
};
