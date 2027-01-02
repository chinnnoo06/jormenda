import { useRef, useState } from 'react';
import { HiPlay } from 'react-icons/hi2';
import { cn } from '@/utils/cn';
import { DEMO_VIDEO } from '@/utils/data/landing/videos';

type TDemoPlayerProps = {
  src: string;
  className?: string;
};

// El video de la demo con su portada: los controles salen al empezar.
export const DemoPlayer = ({ src, className }: TDemoPlayerProps) => {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    void video.current?.play();
  };

  return (
    <div className={cn('relative aspect-video overflow-hidden rounded-3xl bg-main', className)}>
      <video ref={video} src={src} poster={DEMO_VIDEO.poster} aria-label={DEMO_VIDEO.label} controls={started} playsInline preload="metadata" onPlay={() => setStarted(true)} className="size-full object-cover" />
      {!started && (
        <button type="button" aria-label={`Reproducir: ${DEMO_VIDEO.label}`} onClick={play} className="group absolute inset-0 flex cursor-pointer items-center justify-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-card text-brand shadow-md transition-transform duration-300 group-hover:scale-110 lg:size-24">
            <HiPlay aria-hidden className="ml-1 size-6 lg:size-10" />
          </span>
        </button>
      )}
    </div>
  );
};
