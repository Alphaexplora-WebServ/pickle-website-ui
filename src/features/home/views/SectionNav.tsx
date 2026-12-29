import { motion } from 'framer-motion';
import type { useSectionNavViewModel } from '../viewModels/useSectionNavViewModel';
import { Ball } from '../../../shared/components/art/Ball';

/** Section links, with a ball that rolls along the line to show how far down the page you are. */
export const SectionNav = ({ vm }: { vm: ReturnType<typeof useSectionNavViewModel> }) => (
  <nav aria-label="On this page" className="sticky top-16 z-20 h-12 bg-paper">
    <ul ref={vm.listRef} className="wrap no-scrollbar relative flex h-full gap-6 overflow-x-auto whitespace-nowrap">
      {vm.links.map(([id, label]) => (
        <li key={id} className="flex">
          <button type="button" onClick={() => void vm.goTo(id)} aria-current={vm.active === id ? 'true' : undefined}
            className={`transition-colors hover:text-coral-deep ${vm.active === id ? 'font-bold text-coral-deep' : ''}`}>{label}</button>
        </li>
      ))}
    </ul>
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-line">
      <motion.div style={{ scaleX: vm.progress }} className="h-[3px] -translate-y-0.5 origin-left bg-gold" />
      <div className="absolute inset-y-0 left-0 right-4">
        <motion.div style={{ left: vm.ballLeft, rotate: vm.ballTurn }} className="absolute -top-4 size-4"><Ball className="size-4" /></motion.div>
      </div>
    </div>
  </nav>
);
