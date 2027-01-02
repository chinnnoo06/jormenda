import { HiArrowsPointingOut, HiPause, HiPlay, HiSpeakerWave, HiSpeakerXMark, HiXMark } from 'react-icons/hi2';
import { IconButton } from '@/components/landing/ui/buttons/IconButton';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { useVideoPanel } from '@/hooks/landing/useVideoPanel';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { PRESENTATION_VIDEO } from '@/utils/data/landing/videos';

const { src, poster, label } = PRESENTATION_VIDEO;

const ADVICE_URL = `${CONTACT_WHATSAPP.url}?text=${encodeURIComponent('Hola, vi el video de Jormenda y quiero asesoría.')}`;

const formatClock = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

type TVideoPanelProps = { onClose: () => void };

// El video con sonido, en su proporción (9:16): crece en su esquina, debajo del header. En pantalla completa se ve entero, sin recortarse.
// La página se puede seguir usando.
export const VideoPanel = ({ onClose }: TVideoPanelProps) => {
  const { videoRef, closeRef, time, progress, playing, muted, speed, actions } = useVideoPanel({ onClose });

  return (
    <div
      role="dialog"
      aria-label={label}
      className="fixed right-4 bottom-4 z-40 aspect-9/16 h-[min(40rem,calc(100dvh-7.5rem),calc((100vw-2rem)*16/9))] origin-bottom-right animate-landing-widget overflow-hidden rounded-3xl bg-brand shadow-lg motion-reduce:animate-none lg:right-6 lg:bottom-6"
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        playsInline
        muted={muted}
        aria-label={label}
        onClick={actions.togglePlay}
        onPlay={actions.onPlay}
        onPause={actions.onPause}
        onTimeUpdate={(e) => actions.onTimeUpdate(e.currentTarget)}
        className="size-full cursor-pointer object-cover [&:fullscreen]:bg-main [&:fullscreen]:object-contain"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2 bg-card/30">
        <div style={{ width: `${progress}%` }} className="h-full bg-card" />
      </div>
      <div className="absolute inset-x-4 top-6 flex items-center gap-2">
        <IconButton aria-label={playing ? 'Pausar' : 'Reproducir'} variant="overlay" size="md" onClick={actions.togglePlay}>
          {playing ? <HiPause aria-hidden="true" /> : <HiPlay aria-hidden="true" />}
        </IconButton>
        <IconButton aria-label={muted ? 'Activar sonido' : 'Quitar sonido'} variant="overlay" size="md" onClick={actions.toggleMuted}>
          {muted ? <HiSpeakerXMark aria-hidden="true" /> : <HiSpeakerWave aria-hidden="true" />}
        </IconButton>
        <IconButton aria-label={`Velocidad ${speed}x`} variant="overlay" size="md" onClick={actions.nextSpeed} className="text-xs tabular-nums lg:text-sm">
          {speed}×
        </IconButton>
        <IconButton aria-label="Pantalla completa" variant="overlay" size="md" onClick={actions.enterFullscreen}>
          <HiArrowsPointingOut aria-hidden="true" />
        </IconButton>
        <span className="flex h-8 items-center rounded-3xl bg-main px-2 text-xs font-medium text-on-brand tabular-nums lg:h-9 lg:text-sm">
          {formatClock(time.current)} / {formatClock(time.total)}
        </span>
        <IconButton ref={closeRef} aria-label="Cerrar el video" variant="overlay" size="md" onClick={onClose} className="ml-auto">
          <HiXMark aria-hidden="true" />
        </IconButton>
      </div>
      <div className="absolute inset-x-4 bottom-4">
        <LinkButton href={ADVICE_URL} variant="light" width="full">Quiero asesoría</LinkButton>
      </div>
    </div>
  );
};
