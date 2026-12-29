import type { HomeViewModel } from '../viewModels/useHomeViewModel';
import { PhotoFrame } from '../../../shared/components/PhotoFrame';
import { SectionHeading } from '../../../shared/components/SectionHeading';

export const AboutSection = ({ vm }: { vm: HomeViewModel }) => {
  const { about, isSample } = vm.content;
  return (
    <section className="wrap grid items-end gap-x-12 gap-y-10 pt-20 md:pt-28 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <SectionHeading title={about.title} isSample={isSample} />
        <div className="max-w-lg space-y-4 text-lg">{about.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
      </div>
      <PhotoFrame url={vm.aboutPhoto} caption={about.photoLabel} className="aspect-[4/3] rounded-[2rem] md:aspect-video lg:col-span-6 lg:aspect-[5/4]" />
    </section>
  );
};
