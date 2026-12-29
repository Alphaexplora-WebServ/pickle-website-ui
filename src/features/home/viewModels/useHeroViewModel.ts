import { useEffect, useRef, useState } from 'react';
import { animate, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';

type Point = [number, number];

/** The flight path from the logo: over the net and up beside the name, then down with the scroll. */
const flightPath = (width: number, height: number) => {
  const ball = Math.min(136, Math.max(58, width * 0.084));
  const edge = width - ball / 2 - 10;
  const top = Math.max(ball * 0.62, height * 0.095);
  const rise: Point[] = [[width * 0.05, height * 0.95], [width * 0.3, height * 0.42], [edge - width * 0.24, top - height * 0.2], [edge, top]];
  const fall: Point[] = [[edge, top], [edge + width * 0.012, top + height * 0.03], [edge + width * 0.012, height * 0.5], [edge + width * 0.012, height * 1.02]];
  return { rise, fall };
};
/** Share of the flight that is over when the ball rests beside the name. */
const REST = 0.7;

const bezier = (p: Point[], t: number): Point => {
  const u = 1 - t;
  const mix = (axis: 0 | 1) => u ** 3 * p[0][axis] + 3 * u * u * t * p[1][axis] + 3 * u * t * t * p[2][axis] + t ** 3 * p[3][axis];
  return [mix(0), mix(1)];
};

export const useHeroViewModel = () => {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const [size, setSize] = useState({ width: 0, height: 0 });
  const intro = useMotionValue(still ? 1 : 0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 64px', 'end 64px'] });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => {
      const box = entry.contentRect;
      setSize({ width: box.width, height: box.height });
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (still) { intro.set(1); return; }
    const flight = animate(intro, 1, { duration: 1.9, delay: 0.35, ease: [0.3, 0, 0.2, 1] });
    return () => flight.stop();
  }, [still, intro]);

  const flight = useTransform(() => intro.get() * REST + (still ? 0 : Math.min(1, scrollYProgress.get() * 1.35)) * (1 - REST));
  const { rise, fall } = flightPath(size.width, size.height);
  const at = (t: number) => (t <= REST ? bezier(rise, t / REST) : bezier(fall, (t - REST) / (1 - REST)));
  // How much of the drawn line lies behind the ball. Equal steps in time are not equal steps in length.
  const steps = Array.from({ length: 81 }, (_, i) => at(i / 80));
  const lengths = steps.reduce<number[]>((sum, p, i) => [...sum, i ? sum[i - 1] + Math.hypot(p[0] - steps[i - 1][0], p[1] - steps[i - 1][1]) : 0], []);
  const behind = (t: number) => {
    const i = Math.min(79, Math.floor(t * 80));
    return (lengths[i] + (lengths[i + 1] - lengths[i]) * (t * 80 - i)) / (lengths[80] || 1);
  };
  const line = (p: Point[]) => `C${p.slice(1).map((c) => c.join(',')).join(' ')}`;

  return {
    ref, stageRef, size,
    trail: size.width ? `M${rise[0].join(',')}${line(rise)}${line(fall)}` : '',
    drawn: useTransform(() => behind(flight.get())),
    ballX: useTransform(() => at(flight.get())[0]),
    ballY: useTransform(() => at(flight.get())[1]),
    ballTurn: useTransform(flight, (t) => t * 3.2),
    photoClip: useTransform(scrollYProgress, [0, 0.55], still
      ? ['inset(0px 20px 0px 20px round 32px)', 'inset(0px 20px 0px 20px round 32px)']
      : ['inset(0px 20px 0px 20px round 32px)', 'inset(0px 0px 0px 0px round 0px)']),
    photoScale: useTransform(scrollYProgress, [0, 1], [1.04, still ? 1.04 : 1.2]),
    nameY: useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 90]),
  };
};
