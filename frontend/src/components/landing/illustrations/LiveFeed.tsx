import { Face } from '@/components/landing/illustrations/Face';
import { ART_FIGURE_SM, ART_RADIUS } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { FACES } from '@/utils/data/landing/art';
import { LIVE_FEED, LIVE_FEED_ROWS } from '@/utils/data/landing/bento';
import { LOOP } from '@/utils/motion/illustrations';

// Lo que va pasando en el día: entra lo nuevo por arriba.
export const LiveFeed = () => {
  const { ref, step } = useLoop({ steps: LIVE_FEED.length, ...LOOP.live });
  const rows = Array.from({ length: LIVE_FEED_ROWS }, (_, i) => (step - i + LIVE_FEED.length) % LIVE_FEED.length);
  return (
    <div ref={ref} className="flex w-full flex-col gap-[0.75em]">
      {rows.map((n, i) => {
        const [who, what, at] = LIVE_FEED[n];
        return (
          <div key={n} className={cn('flex animate-landing-pop items-center gap-[1em] p-[0.75em] pr-[1.5em] transition-colors duration-300', ART_RADIUS, i ? 'bg-card/10' : 'bg-card text-main')}>
            <Face who={who} className="size-[3em]" />
            <span className="min-w-0 flex-1 leading-snug">
              <b className="block font-medium">{FACES[who][0]}</b>
              <span className={i ? 'text-on-brand/80' : 'text-secondary'}>{what}</span>
            </span>
            <span className={ART_FIGURE_SM}>{at}</span>
          </div>
        );
      })}
    </div>
  );
};
