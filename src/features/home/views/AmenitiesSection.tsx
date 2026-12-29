import type { HomeViewModel } from '../viewModels/useHomeViewModel';
import { DrawnLine } from '../../../shared/components/motion/DrawnLine';
import { SectionHeading } from '../../../shared/components/SectionHeading';

export default function AmenitiesSection({ vm }: { vm: HomeViewModel }) {
  return (
    <section className="bg-aqua py-24">
      <div className="wrap">
        <SectionHeading title="Off the court" intro="Everything waiting for you between games." isSample={vm.content.isSample} />
        <dl className="grid gap-x-16 md:grid-cols-2">
          {vm.content.amenities.map((item) => (
            <div key={item.name} className="pb-8">
              <DrawnLine className="mb-6 h-[3px] rounded-full bg-navy" />
              <dt className="font-display text-2xl uppercase leading-none md:text-4xl">{item.name}</dt>
              <dd className="mt-3 text-lg">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
