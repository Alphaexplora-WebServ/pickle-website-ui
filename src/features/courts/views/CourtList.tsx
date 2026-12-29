import { useCourtsViewModel } from '../viewModels/useCourtsViewModel';
import { CourtCard } from '../../../shared/components/CourtCard';
import { ErrorNote, Loading } from '../../../shared/components/ui';
import { hourLabel } from '../../../shared/utils/format';

export const CourtList = () => {
  const { courts, settings, isLoading, error, reload } = useCourtsViewModel();
  return (
    <section className="wrap mt-14 mb-24">
      <h1 className="text-[2.6rem] md:text-7xl">Courts and rates</h1>
      {settings && <p className="mt-3">Open daily, {hourLabel(settings.openHour)} to {hourLabel(settings.closeHour)}.</p>}
      {isLoading && <Loading />}
      {error && <ErrorNote message={error} onRetry={reload} />}
      {!isLoading && !error && courts.length === 0 && <p className="mt-6">No courts are open for booking yet.</p>}
      <div className="mt-14 space-y-16 md:space-y-24">
        {courts.map((court) => <CourtCard key={court.id} court={court} eveningLabel={hourLabel(settings?.eveningFromHour ?? 17)} />)}
      </div>
    </section>
  );
};
