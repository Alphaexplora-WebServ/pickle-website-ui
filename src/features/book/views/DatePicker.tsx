import type { BookViewModel } from '../viewModels/useBookViewModel';
import { tile } from './tile';
import { dayParts, dateLabel } from '../../../shared/utils/format';

/** Tapping a day closes this and opens the times. A typed date waits for the button, so it can be finished first. */
export const DatePicker = ({ vm }: { vm: BookViewModel }) => (
  <>
    <ul className="grid grid-cols-7 gap-1.5">
      {vm.days.map((date) => {
        const { weekday, day, month } = dayParts(date);
        return (
          <li key={date}>
            <button type="button" aria-label={dateLabel(date)} aria-pressed={vm.date === date} onClick={() => vm.pickDay(date)} className={`${tile(vm.date === date)} py-2`}>
              <span className="block text-xs">{weekday}</span><span className="block text-lg font-bold leading-tight">{day}</span><span className="block text-xs">{month}</span>
            </button>
          </li>
        );
      })}
    </ul>
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1">
      <label className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-paper/80">Another date</span>
        <input type="date" value={vm.dateDraft} min={vm.minDate} max={vm.maxDate} onChange={(e) => vm.typeDate(e.target.value)} onBlur={vm.finishTyping}
          className="min-h-11 rounded-xl border border-aqua/20 bg-paper/5 px-3 text-paper [color-scheme:dark]" />
      </label>
      {!vm.showsToday && <button type="button" onClick={vm.goToToday} className="min-h-11 underline underline-offset-4 hover:text-aqua">Back to today</button>}
    </div>
    <button type="button" onClick={() => vm.pickDay(vm.date)} className="btn btn-gold mt-3 w-full whitespace-nowrap px-3">Use {dateLabel(vm.date)}</button>
  </>
);
