import { lazy } from 'react';
import { useHomeViewModel } from '../viewModels/useHomeViewModel';
import { useSectionNavViewModel } from '../viewModels/useSectionNavViewModel';
import { HeroSection } from './HeroSection';
import { FactsStrip } from './FactsStrip';
import { SectionNav } from './SectionNav';
import { AboutSection } from './AboutSection';
import { QuoteSection } from './QuoteSection';
import { CourtsSection } from './CourtsSection';
import { LazyMount } from '../../../shared/components/LazyMount';

const load = {
  gallery: () => import('./GallerySection'),
  amenities: () => import('./AmenitiesSection'),
  programs: () => import('./ProgramsSection'),
  rates: () => import('./RatesSection'),
  how: () => import('./RallySection'),
  rules: () => import('./RulesSection'),
  faq: () => import('./FaqSection'),
  visit: () => import('./VisitSection'),
};
const preload = () => Promise.all(Object.values(load).map((get) => get()));

const GallerySection = lazy(load.gallery);
const AmenitiesSection = lazy(load.amenities);
const ProgramsSection = lazy(load.programs);
const RatesSection = lazy(load.rates);
const RallySection = lazy(load.how);
const RulesSection = lazy(load.rules);
const FaqSection = lazy(load.faq);
const VisitSection = lazy(load.visit);

export default function Home() {
  const vm = useHomeViewModel();
  const nav = useSectionNavViewModel(preload);
  const force = nav.showAll;
  return (
    <>
      <HeroSection vm={vm} />
      <FactsStrip vm={vm} />
      <SectionNav vm={nav} />
      <div id="about" className="scroll-mt-28"><AboutSection vm={vm} /><QuoteSection vm={vm} /></div>
      <div id="courts" className="scroll-mt-28"><CourtsSection vm={vm} /></div>
      <LazyMount id="gallery" force={force} minHeight="100vh"><GallerySection vm={vm} /></LazyMount>
      <LazyMount id="amenities" force={force}><AmenitiesSection vm={vm} /></LazyMount>
      <LazyMount id="programs" force={force}><ProgramsSection vm={vm} /></LazyMount>
      <LazyMount id="rates" force={force} minHeight="40rem"><RatesSection vm={vm} /></LazyMount>
      <LazyMount id="how" force={force} minHeight="100vh"><RallySection /></LazyMount>
      <LazyMount id="rules" force={force}><RulesSection vm={vm} /></LazyMount>
      <LazyMount id="faq" force={force}><FaqSection vm={vm} /></LazyMount>
      <LazyMount id="visit" force={force}><VisitSection vm={vm} /></LazyMount>
    </>
  );
}
