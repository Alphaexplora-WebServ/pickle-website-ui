import { Link } from 'react-router-dom';
import type { HomeViewModel } from '../viewModels/useHomeViewModel';
import { RateLine } from '../../../shared/components/RateLine';
import { SectionHeading } from '../../../shared/components/SectionHeading';
import { hourLabel } from '../../../shared/utils/format';

/** The price board is laid out as the court in the logo: two aqua halves, a coral kitchen and the net. */
export default function RatesSection({ vm }: { vm: HomeViewModel }) {
  const evening = hourLabel(vm.settings?.eveningFromHour ?? 17);
  return (
    <section className="on-dark bg-green py-24 text-paper">
      <div className="wrap">
        <SectionHeading title="Rates" intro={`Court rates are per hour. Evening rates start at ${evening}.`} />
        <div className="relative grid text-navy lg:grid-cols-[1fr_9rem_1fr]">
          <div className="rounded-t-2xl bg-aqua px-6 py-10 lg:rounded-l-2xl lg:rounded-tr-none lg:px-10 lg:py-14">
            <h3 className="text-3xl uppercase">Courts</h3>
            <dl className="mt-6 space-y-4">
              {vm.courts.map((court) => [
                <RateLine key={`${court.id}d`} label={`${court.name}, daytime`} value={court.rateDay} />,
                <RateLine key={`${court.id}e`} label={`${court.name}, evening`} value={court.rateEvening} />,
              ])}
            </dl>
          </div>
          <div aria-hidden="true" className="relative h-24 bg-coral lg:h-auto">
            <span className="absolute inset-y-[45%] -inset-x-3 rounded-full bg-paper lg:hidden" />
            <span className="absolute inset-x-[46%] -inset-y-6 hidden rounded-full bg-paper lg:block" />
          </div>
          <div className="rounded-b-2xl bg-aqua px-6 py-10 lg:rounded-r-2xl lg:rounded-bl-none lg:px-10 lg:py-14">
            <h3 className="text-3xl uppercase">Extras</h3>
            {vm.content.isSample && <p className="mt-2 text-sm">Sample prices, to be confirmed by the club</p>}
            <dl className="mt-6 space-y-4">{vm.content.extras.map((x) => <RateLine key={x.name} label={x.name} value={x.price} />)}</dl>
            <Link to="/book" className="btn btn-ink mt-10">Reserve a court</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
