import { RevealText } from './motion/RevealText';

export const SectionHeading = ({ title, intro, isSample, sampleNote = 'Sample details, to be confirmed by the club' }: { title: string; intro?: string; isSample?: boolean; sampleNote?: string }) => (
  <div className="mb-12 max-w-3xl">
    <h2 className="text-[2.6rem] md:text-7xl"><RevealText text={title} /></h2>
    {intro && <p className="mt-5 max-w-xl text-lg">{intro}</p>}
    {isSample && <p className="mt-4 inline-block rounded-full border border-dashed border-current px-4 py-1 text-sm">{sampleNote}</p>}
  </div>
);
