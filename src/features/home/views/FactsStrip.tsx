import type { HomeViewModel } from '../viewModels/useHomeViewModel';
import { DrawnLine } from '../../../shared/components/motion/DrawnLine';
import { hourLabel, peso } from '../../../shared/utils/format';

const colours = ['bg-green', 'bg-coral', 'bg-aqua ring-1 ring-navy/15', 'bg-navy', 'bg-gold'];

/** Five facts under the five bars of the logo. */
export const FactsStrip = ({ vm }: { vm: HomeViewModel }) => {
  const { settings, courts, lowestRate, coverLabel } = vm;
  if (!settings || lowestRate === null) return null;
  const facts = [
    ['Open daily', `${hourLabel(settings.openHour)} to ${hourLabel(settings.closeHour)}`],
    ['Rates from', `${peso(lowestRate)} an hour`],
    ['Courts', String(courts.length)],
    ['Setting', coverLabel],
    ['To reserve', 'No account needed'],
  ];
  return (
    <dl className="wrap grid grid-cols-2 gap-x-4 gap-y-8 py-10 md:grid-cols-5 md:py-12">
      {facts.map(([term, value], i) => (
        <div key={term} className="last:col-span-2 md:last:col-span-1">
          <DrawnLine className={`mb-4 h-2 rounded-full ${colours[i]}`} />
          <dt className="text-sm text-ink/75">{term}</dt>
          <dd className="mt-1 font-display text-xl leading-tight lg:text-2xl">{value}</dd>
        </div>
      ))}
    </dl>
  );
};
