import { useBookViewModel } from '../viewModels/useBookViewModel';
import { Dropdown } from './Dropdown';
import { DatePicker } from './DatePicker';
import { SlotPicker } from './SlotPicker';
import { CourtPlan } from './CourtPlan';
import { ReservationSummary } from './ReservationSummary';
import { DetailsForm } from './DetailsForm';
import { Confirmation } from './Confirmation';
import { Mark } from '../../../shared/components/art/Mark';
import { ErrorNote, Loading } from '../../../shared/components/ui';
import { dateLabel, hourLabel, timeRange } from '../../../shared/utils/format';

/** The ViewModel is called once here so every section works on the same booking. */
export default function Book() {
  const vm = useBookViewModel();
  if (vm.receipt) return <Confirmation receipt={vm.receipt} />;
  const { settings, hours } = vm;
  return (
    <>
      <div className={`on-dark bg-deep py-4 text-paper md:py-6 ${vm.isPaying ? '' : 'min-h-[calc(100svh-4rem)]'}`}>
        <div ref={vm.panelRef} className="mx-auto w-full max-w-7xl scroll-mt-20 px-3 md:px-6">
          <div className="rounded-3xl border border-aqua/10 bg-navy p-4 shadow-2xl md:p-6">
            <header className="flex items-center gap-4">
              <Mark className="size-12 shrink-0 md:size-16" />
              <div className="min-w-0">
                <h1 className="text-xl md:text-4xl">Reserve your court</h1>
                {settings && <p className="mt-1 text-paper/75">Open {hourLabel(settings.openHour)} to {hourLabel(settings.closeHour)}</p>}
              </div>
            </header>
            {vm.isLoading && <Loading />}
            {vm.loadError && <div className="mt-4"><ErrorNote message={vm.loadError} /></div>}
            {!vm.isLoading && vm.courts.length === 0 && <p className="mt-6">No courts are open for booking yet.</p>}
            {vm.courts.length > 0 && (
              <div className="mt-5 grid items-start gap-4 lg:grid-cols-[1.7fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-5">
                <div className="space-y-3 lg:col-start-2 lg:row-start-1">
                  <Dropdown vm={vm} menu="date" step={1} title="Date" value={dateLabel(vm.date)} isSet><DatePicker vm={vm} /></Dropdown>
                  <Dropdown vm={vm} menu="time" step={2} title="Time" value={hours.length ? timeRange(hours[0], hours[hours.length - 1] + 1) : 'Pick a time'} isSet={hours.length > 0}><SlotPicker vm={vm} /></Dropdown>
                </div>
                <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1"><CourtPlan vm={vm} /></div>
                <div className="lg:col-start-2 lg:row-start-2"><ReservationSummary vm={vm} /></div>
              </div>
            )}
          </div>
        </div>
      </div>
      {vm.isPaying && (
        <section aria-labelledby="your-details" className="mx-auto max-w-2xl px-3 py-12 md:py-16">
          <h2 id="your-details" tabIndex={-1} className="mb-6 scroll-mt-28 text-3xl outline-none md:text-4xl">Your details and payment</h2>
          <DetailsForm vm={vm} />
        </section>
      )}
    </>
  );
}
