import type { HomeViewModel } from '../viewModels/useHomeViewModel';
import { SectionHeading } from '../../../shared/components/SectionHeading';

export default function RulesSection({ vm }: { vm: HomeViewModel }) {
  return (
    <section className="wrap grid gap-x-14 pt-28 lg:grid-cols-12">
      <div className="lg:col-span-5"><SectionHeading title="House rules" intro="A few courtesies that keep every game pleasant." isSample={vm.content.isSample} /></div>
      <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:col-span-7">
        {vm.content.rules.map((rule) => (
          <div key={rule.title}>
            <dt className="font-display text-xl">{rule.title}</dt>
            <dd className="mt-2">{rule.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
