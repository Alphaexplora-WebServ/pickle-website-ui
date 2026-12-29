import { peso } from '../utils/format';
import { DrawnLine } from './motion/DrawnLine';

export const RateLine = ({ label, value }: { label: string; value: number }) => (
  <div className="flex items-baseline gap-3">
    <dt>{label}</dt>
    <span aria-hidden="true" className="flex-1"><DrawnLine className="border-b-2 border-dotted border-current opacity-40" /></span>
    <dd className="font-display text-2xl">{peso(value)}</dd>
  </div>
);
