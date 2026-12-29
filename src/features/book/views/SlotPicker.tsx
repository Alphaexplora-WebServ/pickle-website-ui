import type { BookViewModel } from '../viewModels/useBookViewModel';
import { tile } from './tile';
import { slotLabel, timeRange } from '../../../shared/utils/format';

export const SlotPicker = ({ vm }: { vm: BookViewModel }) => {
  const { hours } = vm;
  return (
    <>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(5.6rem,1fr))] gap-1.5" aria-busy={vm.isLoadingSlots}>
        {vm.slots.map((slot) => (
          <li key={slot.hour}>
            <button type="button" disabled={slot.unavailable || vm.isLoadingSlots} aria-pressed={slot.selected} onClick={() => vm.toggleHour(slot.hour)} className={`${tile(slot.selected)} py-1.5`}>
              <span className="block whitespace-nowrap text-[0.8125rem] font-bold tracking-tight">{slotLabel(slot.hour)}</span><span className="block text-xs">{slot.note}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-paper/80">To play longer, tap the next hour too.</p>
      <button type="button" disabled={hours.length === 0} onClick={vm.finishTime} className="btn btn-gold mt-4 w-full">
        {hours.length ? `Use ${timeRange(hours[0], hours[hours.length - 1] + 1)}` : 'Pick a time'}
      </button>
    </>
  );
};
