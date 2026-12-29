import type { ReactNode } from 'react';

export function MessageStamp({ children }: { children: ReactNode }) {
  return <span className="mt-[0.3em] block text-right text-[0.72em] opacity-65">{children}</span>;
}
