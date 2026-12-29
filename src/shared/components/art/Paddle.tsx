import { useId } from 'react';
import { MarkShape } from './Mark';

const HEAD = 'M0,-150C58,-150 100,-146 104,-104C108,-60 104,0 90,30C76,56 44,58 22,66H-22C-44,58 -76,56 -90,30C-104,0 -108,-60 -104,-104C-100,-146 -58,-150 0,-150Z';

export const Paddle = ({ className = '' }: { className?: string }) => {
  const id = useId();
  return (
    <svg viewBox="-112 -156 224 336" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}face`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#53704a" /><stop offset="0.45" stopColor="#2c3d25" /><stop offset="1" stopColor="#141c11" />
        </linearGradient>
        <linearGradient id={`${id}grip`} x1="0" x2="1">
          <stop offset="0" stopColor="#8c7a5b" /><stop offset="0.4" stopColor="#eadcc0" /><stop offset="1" stopColor="#7a694c" />
        </linearGradient>
        <pattern id={`${id}weave`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="3" height="3" fill="#fff" opacity="0.09" /><rect x="3" y="3" width="3" height="3" fill="#000" opacity="0.22" />
        </pattern>
      </defs>
      <rect x="-23" y="56" width="46" height="112" rx="7" fill={`url(#${id}grip)`} />
      <path d="M-23,88L23,70M-23,110L23,92M-23,132L23,114M-23,154L23,136" stroke="#5e5039" strokeWidth="1.6" />
      <rect x="-27" y="160" width="54" height="14" rx="5" fill="#1b2417" />
      <path d={HEAD} fill={`url(#${id}face)`} />
      <path d={HEAD} fill={`url(#${id}weave)`} />
      <path d={HEAD} fill="none" stroke="#10170d" strokeWidth="9" />
      <path d={HEAD} fill="none" stroke="#d7c3a1" strokeWidth="1.5" />
      <path d="M-97,-18C-40,6 30,8 99,-26" fill="none" stroke="#e07a1f" strokeWidth="2.5" />
      <g transform="translate(0 -68) scale(0.2)" color="#d7c3a1"><MarkShape /></g>
      <path d="M-24,64H24" stroke="#10170d" strokeWidth="10" strokeLinecap="round" />
    </svg>
  );
};
