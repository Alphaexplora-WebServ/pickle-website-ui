import { useRef } from 'react';
import { useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { courtGeometry } from '../../../shared/utils/courtGeometry';

/** The three shapes share one path structure, so the numbers can be blended. */
const BALL = 'M200,40C242,40 283,57 313,87C343,117 360,158 360,200C360,242 343,283 313,313C283,343 242,360 200,360C158,360 117,343 87,313C57,283 40,242 40,200C40,158 57,117 87,87C117,57 158,40 200,40Z';
const PADDLE = 'M200,20C240,20 285,18 305,40C327,64 325,110 325,145C325,215 295,245 228,275C228,310 230,385 200,385C170,385 172,310 172,275C105,245 75,215 75,145C75,110 73,64 95,40C115,18 160,20 200,20Z';
const COURT = 'M200,90C237,90 273,90 310,90C322,128 335,167 347,205C360,243 372,282 385,320C323,320 262,320 200,320C138,320 77,320 15,320C28,282 40,243 53,205C65,167 78,128 90,90C127,90 163,90 200,90Z';

const steps = [
  { title: 'Pick your time', text: 'Choose a court, a date and the hours you want.' },
  { title: 'Pay by GCash or Maya', text: 'Send the exact amount and attach a screenshot.' },
  { title: 'Wait for confirmation', text: 'We check the payment and confirm your booking by text.' },
];

export const useRallyViewModel = () => {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // With reduced motion the shape changes in one step instead of flowing.
  const stops = still ? [0, 0.249, 0.25, 0.749, 0.75, 1] : [0, 0.14, 0.4, 0.6, 0.86, 1];

  return {
    ref,
    steps,
    startPath: BALL,
    court: courtGeometry(220, 370, 90, 320, 200),
    path: useTransform(scrollYProgress, stops, [BALL, BALL, PADDLE, PADDLE, COURT, COURT]),
    color: useTransform(scrollYProgress, stops, ['#d5a336', '#d5a336', '#244151', '#244151', '#387667', '#387667']),
    ballDetail: useTransform(scrollYProgress, [0, 0.14, 0.24], [1, 1, 0]),
    paddleDetail: useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]),
    courtDetail: useTransform(scrollYProgress, [0.76, 0.86], [0, 1]),
  };
};
