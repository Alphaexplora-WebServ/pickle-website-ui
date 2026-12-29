import { useId } from 'react';
import { BallHoles } from './BallHoles';

export const Ball = ({ className = '' }: { className?: string }) => {
  const skin = useId();
  return (
    <svg viewBox="-102 -102 204 204" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={skin} cx="0.34" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#f6d27c" /><stop offset="0.38" stopColor="#d5a336" />
          <stop offset="0.8" stopColor="#b07f1f" /><stop offset="1" stopColor="#6f4d10" />
        </radialGradient>
      </defs>
      <circle r="100" fill={`url(#${skin})`} />
      <BallHoles radius={100} />
    </svg>
  );
};
