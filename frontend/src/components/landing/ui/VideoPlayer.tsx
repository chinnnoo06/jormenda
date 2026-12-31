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
    <div className={cn('relative overflow-hidden bg-main', className)}>
      <video ref={video} src={src} poster={poster} aria-label={label} controls={started} autoPlay={autoPlay} playsInline preload="metadata" onPlay={() => setStarted(true)} className="size-full object-cover" />
      {!started && (
        <button type="button" aria-label={`Reproducir: ${label}`} onClick={() => { setStarted(true); video.current?.play(); }} className="group absolute inset-0 flex items-center justify-center focus-visible:-outline-offset-4">
          <span className="flex size-19 items-center justify-center rounded-full bg-card text-brand shadow-[0_10px_30px_rgba(33,26,28,0.3)] transition-transform duration-300 group-hover:scale-110 md:size-27.5"><LuPlay aria-hidden="true" className="ml-1 size-[38%] fill-current" /></span>
        </button>
      )}
    </div>
  );
}
