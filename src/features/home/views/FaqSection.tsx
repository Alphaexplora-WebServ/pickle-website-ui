import type { HomeViewModel } from '../viewModels/useHomeViewModel';
import { SectionHeading } from '../../../shared/components/SectionHeading';

export default function FaqSection({ vm }: { vm: HomeViewModel }) {
  return (
    <section className="wrap grid gap-x-14 py-28 lg:grid-cols-12">
      <div className="lg:col-span-5"><SectionHeading title="Good to know" isSample={vm.content.isSample} /></div>
      <div className="border-b-[3px] border-navy lg:col-span-7">
        {vm.content.faqs.map((faq) => (
          <details key={faq.question} className="group border-t-[3px] border-navy">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-xl font-extrabold leading-tight [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-gold text-2xl leading-none transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-xl pb-7 text-lg">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
