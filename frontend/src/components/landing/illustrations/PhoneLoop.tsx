import { Phone } from '@/components/landing/illustrations/Phone';
import { useLoop } from '@/hooks/landing/useLoop';
import { SAMPLE_DAY } from '@/utils/data/landing/art';

/** El mismo celular, recorriendo un día de ejemplo. */
export function PhoneLoop({ className }: { className?: string }) {
  const { ref, step } = useLoop(5, 1300, 2);
  return <div ref={ref} className={className}><Phone phase={step} at={SAMPLE_DAY} clock={SAMPLE_DAY[Math.min(step, 3)]} /></div>;
}
