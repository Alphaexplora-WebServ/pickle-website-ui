import { useRallyViewModel } from '../viewModels/useRallyViewModel';
import { RevealText } from '../../../shared/components/motion/RevealText';
import { RallyStage } from './RallyStage';

/** How booking works: the shape stays in view while the three steps scroll past it. */
export default function RallySection() {
  const vm = useRallyViewModel();
  return (
    <section className="bg-mist" aria-labelledby="how-it-works">
      <h2 id="how-it-works" className="wrap pt-20 text-[2.6rem] md:text-7xl"><RevealText text="How booking works" /></h2>
      <div ref={vm.ref} className="wrap md:grid md:grid-cols-2 md:gap-10">
        <div className="sticky top-28 z-10 flex h-[40svh] items-center justify-center bg-mist py-3 md:order-2 md:h-[calc(100svh-7rem)]">
          <RallyStage vm={vm} />
        </div>
        <ol>
          {vm.steps.map((step, index) => (
            <li key={step.title} className="flex h-[50svh] flex-col justify-center md:h-screen">
              <span className="font-display text-7xl leading-none text-coral md:text-9xl">{index + 1}</span>
              <h3 className="mt-4 text-3xl uppercase md:text-5xl">{step.title}</h3>
              <p className="mt-3 max-w-sm text-lg">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
