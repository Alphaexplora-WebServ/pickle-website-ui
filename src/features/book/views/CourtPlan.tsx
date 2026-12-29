import type { BookViewModel, CourtState } from '../viewModels/useBookViewModel';
import { PlanCourt } from './PlanCourt';
import { peso } from '../../../shared/utils/format';

const label: Record<CourtState, string> = { idle: 'Pick a time', open: 'Open', taken: 'Taken', yours: 'Your court' };
const legend = [
  ['Open at your time', 'border-2 border-gold bg-aqua'],
  ['Taken', 'border border-aqua/25 bg-[repeating-linear-gradient(45deg,transparent_0_3px,rgba(217,255,255,0.4)_3px_5px)]'],
  ['Your court', 'bg-gold'],
];

export const CourtPlan = ({ vm }: { vm: BookViewModel }) => (
  <section aria-label="Court plan" className="flex flex-col rounded-2xl border border-aqua/15 bg-paper/[0.03] p-3 md:p-5">
    <div className="flex flex-1 items-center justify-center rounded-3xl bg-deep px-2 py-5 md:px-8 md:py-8">
      <ul className={`grid w-full justify-center gap-2 sm:gap-6 ${vm.plan.length < 3 ? 'grid-cols-[repeat(2,minmax(0,15rem))]' : 'grid-cols-[repeat(3,minmax(0,15rem))]'}`} aria-busy={vm.isLoadingSlots}>
        {vm.plan.map(({ court, state, price }) => (
          <li key={court.id}>
            <button type="button" disabled={state === 'taken' || vm.isLoadingSlots} aria-pressed={state === 'yours'} onClick={() => vm.selectCourt(court.id)}
              className="group w-full rounded-2xl pb-2 text-center disabled:cursor-not-allowed">
              <span className="block transition-transform duration-500 group-enabled:group-hover:-translate-y-1.5"><PlanCourt state={state} id={court.id} /></span>
              <span className="mt-3 block font-display text-base uppercase leading-tight sm:text-xl md:text-3xl lg:text-xl xl:text-3xl">{court.name}</span>
              <span className="block text-sm text-paper/70">{court.indoor ? 'Indoor' : 'Open air'}</span>
              <span className={`mt-1 block text-sm ${state === 'open' || state === 'yours' ? 'font-bold text-gold' : 'text-paper/70'}`}>{label[state]}{state === 'open' && `, ${peso(price)}`}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/75">
      {legend.map(([text, swatch]) => <li key={text} className="flex items-center gap-2"><span aria-hidden="true" className={`h-3.5 w-5 rounded ${swatch}`} />{text}</li>)}
    </ul>
  </section>
);
