import { Link } from 'react-router-dom';
import type { Settings } from '../models/types';
import { BrandBars } from './art/BrandBars';
import { Mark } from './art/Mark';

export const Footer = ({ settings }: { settings: Settings | null }) => {
  const name = settings?.businessName ?? '';
  return (
    <footer className="on-dark overflow-hidden bg-deep text-paper">
      <div className="wrap pb-8 pt-16">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Mark className="size-28" />
          <div className="space-y-1 text-paper/80">
            <p>{settings?.address}</p>
            <p>{settings?.phone}</p>
            <p>{settings?.email}</p>
            <Link to="/privacy" className="inline-block py-2 underline underline-offset-4">Privacy Notice</Link>
          </div>
        </div>
        <p className="mt-10 whitespace-nowrap font-display uppercase leading-[0.8] tracking-[-0.03em]"
          style={{ fontSize: `min(calc((100vw - 2.5rem) / ${Math.max(name.length, 1) * 0.64}), 10.6rem)` }}>{name}</p>
        <BrandBars className="mt-8 max-w-md" onDark />
        <p className="mt-6 text-sm text-paper/75">
          Powered by{' '}
          <a href="https://alphaexplora.com" target="_blank" rel="noopener noreferrer" className="inline-block py-2 font-bold text-paper underline underline-offset-4 hover:text-gold">
            ALPHAEXPLORA INC.<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
  );
};
