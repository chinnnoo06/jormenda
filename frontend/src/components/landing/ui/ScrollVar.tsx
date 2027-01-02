import { type ReactNode, useRef } from 'react';
import { motion, useScroll, type UseScrollOptions } from 'framer-motion';

type TScrollVarProps = {
  children: ReactNode;
  className?: string;
  offset?: UseScrollOptions['offset'];
};

// Expone el avance del scroll (0→1) como la variable CSS --p, de modo que cada parallax se escribe con utilidades y puede limitarse por breakpoint.
export const ScrollVar = ({ children, className, offset = ['start 0.9', 'end start'] }: TScrollVarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ '--p': scrollYProgress } as Record<string, unknown>}
    >
      {children}
    </motion.div>
  );
};
