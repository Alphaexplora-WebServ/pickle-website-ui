import { Suspense, useRef, type ReactNode } from 'react';
import { useInView } from 'framer-motion';

/** Holds a below-the-fold section back until the visitor is close to it, or `force` asks for it now. */
export const LazyMount = ({ id, children, minHeight = '24rem', force = false }: { id?: string; children: ReactNode; minHeight?: string; force?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: '600px 0px' });
  const placeholder = <div style={{ minHeight }} />;
  return <div id={id} ref={ref} className="scroll-mt-28">{near || force ? <Suspense fallback={placeholder}>{children}</Suspense> : placeholder}</div>;
};
