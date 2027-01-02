import { HiMinus, HiPlay } from 'react-icons/hi2';
import { IconButton } from '@/components/landing/ui/buttons/IconButton';
import { VideoPanel } from '@/components/landing/ui/layout/video-widget/VideoPanel';
import { useVideoWidget } from '@/hooks/landing/useVideoWidget';
import { cn } from '@/utils/cn';
import { PRESENTATION_VIDEO } from '@/utils/data/landing/videos';

const { src, poster } = PRESENTATION_VIDEO;

// Cuadro flotante con el video en silencio; al tocarlo se abre el panel en la misma esquina. Se oculta con el menú del celular abierto.
export const VideoWidget = () => {
  const { hidden, compact, atEnd, open, previewRef, actions } = useVideoWidget();

  if (hidden) return null;
  if (open) return <VideoPanel onClose={actions.closePanel} />;

  return (
    <div
      inert={atEnd}
      className={cn(
        'fixed right-4 bottom-4 z-10 transition duration-300 lg:right-6 lg:bottom-6 [body:has(#mobile-nav[data-open])_&]:hidden',
        atEnd && 'translate-y-10 opacity-0',
      )}
    >
      {compact ? (
        <IconButton aria-label="Ver el video" variant="primary" onClick={actions.openPanel} className="rounded-full shadow-md">
          <HiPlay aria-hidden="true" />
        </IconButton>
      ) : (
        <>
          <button
            type="button"
            aria-label="Ver el video"
            onClick={actions.openPanel}
            className="group relative block aspect-9/16 w-26 cursor-pointer overflow-hidden rounded-3xl border-4 border-card bg-brand shadow-md outline-none transition-transform duration-300 hover:scale-105 focus-visible:scale-105 lg:w-40"
          >
            <video ref={previewRef} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className="size-full object-cover" />
            <span aria-hidden="true" className="absolute bottom-2 left-1/2 flex size-8 -translate-x-1/2 items-center justify-center rounded-full bg-card text-brand shadow-md lg:bottom-4 lg:size-12">
              <HiPlay className="size-4 lg:size-5" />
            </span>
          </button>
          <IconButton aria-label="Reducir el video" size="md" onClick={actions.minimize} className="absolute -top-2 -right-2 rounded-full shadow-md">
            <HiMinus aria-hidden="true" />
          </IconButton>
        </>
      )}
    </div>
  );
};
