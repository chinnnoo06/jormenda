import { LitText } from '@/components/landing/home/LitText';
import { GAP } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';

export function Lit({ children }: { children: string }) {
  return <section className={cn('landing-shell', GAP)}><LitText parts={[{ text: children }]} /></section>;
}
