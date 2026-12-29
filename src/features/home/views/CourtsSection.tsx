import type { HomeViewModel } from '../viewModels/useHomeViewModel';
import { CourtCard } from '../../../shared/components/CourtCard';
import { SectionHeading } from '../../../shared/components/SectionHeading';
import { ErrorNote, Loading } from '../../../shared/components/ui';
import { hourLabel } from '../../../shared/utils/format';

export const CourtsSection = ({ vm }: { vm: HomeViewModel }) => {
  const { courts, settings, isLoading, error } = vm;
  return (
    <section className="wrap pb-28 pt-24">
      <SectionHeading title="The courts" intro="Pick the court you like, then choose your time." />
      {isLoading && <Loading />}
      {error && <ErrorNote message={error} />}
      {!isLoading && !error && courts.length === 0 && <p>No courts are open for booking yet.</p>}
      <div className="space-y-16 md:space-y-24">
        {courts.map((court) => <CourtCard key={court.id} court={court} eveningLabel={hourLabel(settings?.eveningFromHour ?? 17)} />)}
      </div>
    </section>
  );
};
