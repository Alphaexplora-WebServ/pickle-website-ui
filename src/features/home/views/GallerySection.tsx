import { motion } from 'framer-motion';
import type { HomeViewModel } from '../viewModels/useHomeViewModel';
import { useGalleryViewModel } from '../viewModels/useGalleryViewModel';
import { DragCue } from './DragCue';
import { PhotoFrame } from '../../../shared/components/PhotoFrame';
import { SectionHeading } from '../../../shared/components/SectionHeading';

const shapes = [
  'aspect-[3/2] h-[36svh] rounded-[2rem] md:h-[56svh]', 'aspect-[3/4] h-[50svh] rounded-[2rem] md:h-[60svh]', 'aspect-square h-[40svh] rounded-full ring-[6px] ring-gold ring-offset-[10px] ring-offset-navy md:h-[52svh]',
  'aspect-[4/5] h-[48svh] rounded-[2rem] md:h-[60svh]', 'aspect-[3/2] h-[36svh] rounded-[2rem] md:h-[50svh]', 'aspect-square h-[40svh] rounded-full ring-[6px] ring-coral ring-offset-[10px] ring-offset-navy md:h-[50svh]',
];

export default function GallerySection({ vm }: { vm: HomeViewModel }) {
  const { ref, trackRef, distance, isPinned, x } = useGalleryViewModel();
  return (
    <section ref={ref} className="on-dark bg-navy py-20 text-paper md:py-0" style={isPinned ? { height: `calc(100svh - 7rem + ${distance}px)` } : undefined}>
      <div tabIndex={isPinned ? undefined : 0} role="region" aria-label="Photos of the club"
        className={isPinned ? 'sticky top-28 h-[calc(100svh-7rem)] overflow-hidden' : 'no-scrollbar snap-x snap-proximity overflow-x-auto py-3'}>
        <motion.ul ref={trackRef} style={{ x }} className="flex h-full w-max items-center gap-6 px-6 md:gap-14 md:px-16">
          <li className="w-[78vw] shrink-0 snap-center md:w-[30rem]">
            <SectionHeading title="Around the club" intro="The hall, the courts and the small details."
              isSample={!vm.hasClubPhotos} sampleNote="Renders for now, real photos to follow" />
            <DragCue />
          </li>
          {vm.gallerySlots.map((photo, index) => (
            <li key={photo.key} className={`shrink-0 snap-center ${index % 2 ? 'md:self-end md:pb-12' : 'md:self-start md:pt-12'}`}>
              <figure className="w-min">
                <PhotoFrame still url={photo.url} caption={photo.caption} sizes="(min-width: 768px) 45vw, 80vw" className={`max-w-[80vw] md:max-w-none ${shapes[index % shapes.length]}`} />
                {photo.caption && <figcaption className="mt-5 text-center font-semibold text-aqua">{photo.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
