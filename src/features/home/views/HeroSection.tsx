import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { HomeViewModel } from '../viewModels/useHomeViewModel';
import { useHeroViewModel } from '../viewModels/useHeroViewModel';
import { BrandBars } from '../../../shared/components/art/BrandBars';
import { SpinningBall } from '../../../shared/components/art/SpinningBall';
import { RevealText } from '../../../shared/components/motion/RevealText';
import { hourLabel, peso } from '../../../shared/utils/format';
import { photoSrcSet } from '../../../shared/utils/photo';

/** The logo at full size: the name, the hall, and the ball flying its dashed path over both. */
export const HeroSection = ({ vm }: { vm: HomeViewModel }) => {
  const { settings, lowestRate, content, nameSizes } = vm;
  const hero = useHeroViewModel();
  return (
    <section ref={hero.ref} className="overflow-x-clip bg-paper">
      <div ref={hero.stageRef} className="relative flex min-h-[34rem] flex-col md:h-[calc(100svh-4rem)] md:max-h-[70rem]">
        <svg className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible" aria-hidden="true">
          <defs>
            <mask id="hero-trail" maskUnits="userSpaceOnUse" x="-40" y="-120" width={hero.size.width + 80} height={hero.size.height + 200}>
              <motion.path d={hero.trail} fill="none" stroke="#fff" strokeWidth="12" style={{ pathLength: hero.drawn }} />
            </mask>
          </defs>
          <path d={hero.trail} fill="none" stroke="#d5a336" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="7 14" mask="url(#hero-trail)" />
        </svg>
        <div className="relative z-20 px-5 pt-9 md:px-8 md:pt-7">
          <motion.h1 style={{ y: hero.nameY, ...nameSizes }} className="-ml-[0.04em] min-h-[1.6em] text-[length:var(--name-stacked)] leading-[0.8] tracking-[-0.03em] md:min-h-[0.8em] md:text-[length:var(--name-line)]">
            {settings && settings.businessName.split(' ').map((word, i) => (
              <span key={`${word}${i}`} className="block md:mr-[0.09em] md:inline-block md:last:mr-0"><RevealText text={word} /></span>
            ))}
          </motion.h1>
          <div className="mt-6 flex flex-col gap-5 md:mt-7 md:flex-row md:items-center md:gap-10">
            <div>
              <p className="w-fit bg-paper pr-3 text-xl font-bold md:text-2xl">{settings?.tagline}</p>
              <BrandBars className="mt-3 w-60" />
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:ml-auto md:pr-[9vw]">
              {settings && lowestRate !== null && (
                <p className="bg-paper py-1 pr-2">From <strong>{peso(lowestRate)}</strong> an hour, open {hourLabel(settings.openHour)} to {hourLabel(settings.closeHour)}</p>
              )}
              <Link to="/book" className="btn btn-gold">Reserve a court</Link>
            </div>
          </div>
        </div>
        <motion.div style={{ clipPath: hero.photoClip }} className="mt-8 min-h-72 flex-1 overflow-hidden">
          <motion.div className="relative size-full min-h-72 md:min-h-0" initial={{ y: '18%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}>
            <motion.img src={content.heroPhoto} srcSet={photoSrcSet(content.heroPhoto)} sizes="100vw" fetchPriority="high" alt="Inside the hall: aqua and coral courts under coral steel beams"
              style={{ scale: hero.photoScale }} className="absolute inset-0 size-full object-cover object-[50%_62%]" />
          </motion.div>
        </motion.div>
        <motion.div style={{ x: hero.ballX, y: hero.ballY }} className="pointer-events-none absolute left-0 top-0 z-30 size-0">
          <SpinningBall turn={hero.ballTurn} className="w-[clamp(58px,8.4vw,136px)] -translate-x-1/2 -translate-y-1/2" />
        </motion.div>
      </div>
    </section>
  );
};
