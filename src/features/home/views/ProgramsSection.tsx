import { motion } from 'framer-motion';
import type { HomeViewModel } from '../viewModels/useHomeViewModel';
import { useProgramsViewModel } from '../viewModels/useProgramsViewModel';
import { PhotoFrame } from '../../../shared/components/PhotoFrame';
import { SectionHeading } from '../../../shared/components/SectionHeading';
import { photoSrcSet } from '../../../shared/utils/photo';

export default function ProgramsSection({ vm }: { vm: HomeViewModel }) {
  const { active, show } = useProgramsViewModel();
  const { programs, isSample } = vm.content;
  return (
    <section className="wrap py-28">
      <SectionHeading title="Ways to play" intro="Beyond reserving a court by the hour." isSample={isSample} />
      <div className="md:grid md:grid-cols-12 md:gap-14">
        <div className="hidden md:col-span-6 md:block">
          <div className="sticky top-36 h-[calc(100svh-12rem)] max-h-[44rem] overflow-hidden rounded-[2rem] bg-mist">
            {programs.map((program, i) => (
              <motion.img key={program.name} src={program.photo} srcSet={photoSrcSet(program.photo)} sizes="60vw" alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover"
                initial={false} animate={{ clipPath: i <= active ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)', scale: i === active ? 1 : 1.1 }} transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }} />
            ))}
          </div>
        </div>
        <ul className="space-y-16 md:col-span-6 md:space-y-0">
          {programs.map((program, i) => (
            <motion.li key={program.name} onViewportEnter={() => show(i)} viewport={{ margin: '-45% 0px -45% 0px' }} onMouseEnter={() => show(i)}
              className={`transition-opacity duration-500 md:flex md:min-h-[46svh] md:flex-col md:justify-center ${i === active ? '' : 'md:opacity-40'}`}>
              <PhotoFrame url={program.photo} caption="" className="mb-6 aspect-[3/2] rounded-[1.5rem] md:hidden" />
              <h3 className={`text-[clamp(1.9rem,10vw,2.25rem)] uppercase transition-colors duration-500 md:text-[2.1rem] lg:text-5xl xl:text-6xl ${i === active ? 'md:text-coral' : ''}`}>{program.name}</h3>
              <p className="mt-3 text-lg font-bold">{program.schedule}</p>
              <p className="mt-2 max-w-md text-lg">{program.detail}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
