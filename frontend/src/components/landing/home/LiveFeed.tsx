import { Face } from '@/components/landing/art/Face';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { FACES } from '@/utils/data/landing/art';
import { LIVE_FEED, LIVE_FEED_ROWS } from '@/utils/data/landing/bento';

/** Lo que va pasando en el día: entra lo nuevo por arriba. */
export function LiveFeed() {
  const { ref, step } = useLoop(LIVE_FEED.length, 1500, 1);
  const rows = Array.from({ length: LIVE_FEED_ROWS }, (_, i) => (step - i + LIVE_FEED.length) % LIVE_FEED.length);
  return (
    <div ref={ref} className="flex w-full flex-col gap-[0.7em]">
      {rows.map((n, i) => {
        const [who, what, at] = LIVE_FEED[n];
        return (
          <div key={n} className={cn('flex animate-landing-pop items-center gap-[1em] rounded-[1.4em] p-[0.9em] pr-[1.4em] transition-colors duration-500', i ? 'bg-white/14' : 'bg-white text-landing-ink')}>
            <Face who={who} className="size-[3.2em]" />
            <span className="min-w-0 flex-1 leading-[1.25]"><b className="block font-semibold">{FACES[who][0]}</b><span className={i ? 'text-white/85' : 'text-landing-mute-strong'}>{what}</span></span>
            <span className="text-[1.35em] font-semibold tabular-nums">{at}</span>
          </div>
        );
      })}
    </div>
  );
}
