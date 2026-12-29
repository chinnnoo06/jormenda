import { useRef, useState } from 'react';
import { LuPlay } from 'react-icons/lu';
import type { TVideoId } from '@/types/landing/video';
import { cn } from '@/utils/cn';
import { VIDEOS } from '@/utils/data/landing/videos';

/** Reproductor con portada. `autoPlay` solo cuando la persona ya pidió verlo. */
export function VideoPlayer({ id, autoPlay, className }: { id: TVideoId; autoPlay?: boolean; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(!!autoPlay);
  const { src, poster, label } = VIDEOS[id];
  return (
    <div className={cn('relative overflow-hidden bg-landing-ink', className)}>
      <video ref={video} src={src} poster={poster} aria-label={label} controls={started} autoPlay={autoPlay} playsInline preload="metadata" onPlay={() => setStarted(true)} className="size-full object-cover" />
      {!started && (
        <button type="button" aria-label={`Reproducir: ${label}`} onClick={() => { setStarted(true); video.current?.play(); }} className="group absolute inset-0 flex items-center justify-center focus-visible:-outline-offset-4">
          <span className="flex size-76 items-center justify-center rounded-full bg-white text-landing-brand shadow-[0_calc(1*var(--landing-rem))_calc(3*var(--landing-rem))_rgba(33,26,28,0.3)] transition-transform duration-300 group-landing-hover:scale-110 md:size-110"><LuPlay aria-hidden="true" className="ml-4 size-[38%] fill-current" /></span>
        </button>
      )}
    </div>
  );
}
