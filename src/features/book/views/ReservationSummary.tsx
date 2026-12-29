import type { BookViewModel } from '../viewModels/useBookViewModel';
import { StepTitle } from './StepTitle';
import { ErrorNote } from '../../../shared/components/ui';
import { peso, timeRange } from '../../../shared/utils/format';

export const ReservationSummary = ({ vm }: { vm: BookViewModel }) => {
  const { court, hours, total } = vm;
  return (
    <section aria-labelledby="pick-court" className="flex flex-col gap-3 rounded-2xl border border-aqua/15 bg-paper/[0.03] p-4 md:p-5">
      <StepTitle step={3} title="Court" id="pick-court" />
      {vm.isReady && court && (
        <div className="flex items-center gap-4 rounded-2xl border border-gold bg-gold/15 px-4 py-2.5">
          <div className="mr-auto">
            <p className="font-display text-2xl uppercase leading-tight">{court.name}</p>
            <p className="text-paper/80">{timeRange(hours[0], hours[hours.length - 1] + 1)}</p>
          </div>
          <p className="font-display text-3xl">{peso(total)}</p>
        </div>
      )}
      {vm.submitError && !vm.isPaying && <ErrorNote message={vm.submitError} />}
      <p aria-live="polite" className="text-paper/80">{vm.hint}</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" disabled={!vm.isReady} onClick={vm.continueToPayment} className="btn btn-gold flex-1 whitespace-nowrap px-4">Continue to payment</button>
        <button type="button" onClick={vm.startOver} className="btn whitespace-nowrap border border-aqua/30 px-4 hover:border-aqua">Start over</button>
      </div>
    </section>
  );
};
