import { motion } from 'framer-motion';
import type { HomeViewModel } from '../viewModels/useHomeViewModel';
import { useQuoteViewModel } from '../viewModels/useQuoteViewModel';
import { photoSrcSet } from '../../../shared/utils/photo';

export const QuoteSection = ({ vm }: { vm: HomeViewModel }) => {
  const { ref, clipPath, ringRadius, discRadius, photoScale, shade, textOpacity, textY } = useQuoteViewModel();
  const { quote, quotePhoto } = vm.content.about;
  return (
    <section ref={ref} className="mt-12 h-[210svh]">
      <div className="sticky top-28 flex h-[calc(100svh-7rem)] items-center justify-center overflow-hidden">
        <svg className="absolute inset-0 size-full" aria-hidden="true">
          <motion.circle cx="50%" cy="50%" style={{ r: discRadius }} fill="#244151" />
          <motion.circle cx="50%" cy="50%" style={{ r: ringRadius }} fill="none" stroke="#d5a336" strokeWidth="7" />
        </svg>
        <motion.div style={{ clipPath }} className="absolute inset-0 overflow-hidden bg-green">
          <motion.img src={quotePhoto} srcSet={photoSrcSet(quotePhoto)} sizes="150vw" loading="lazy" decoding="async" alt="A court seen from straight above, with sunlight from the roof"
            style={{ scale: photoScale }} className="absolute left-1/2 top-1/2 aspect-video h-full w-auto min-w-full max-w-none -translate-x-1/2 -translate-y-1/2 object-cover" />
          <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-navy" />
        </motion.div>
        <motion.p style={{ opacity: textOpacity, y: textY }} className="relative max-w-5xl px-6 text-center font-display text-[clamp(2rem,10vw,2.6rem)] uppercase leading-[0.95] text-paper md:text-7xl">{quote}</motion.p>
      </div>
    </section>
  );
};
