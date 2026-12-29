import { useEffect, useRef, useState } from 'react';
import { LuMinus, LuPlay } from 'react-icons/lu';
import { useLocation } from 'react-router';
import { VideoPanel } from '@/components/landing/layout/VideoPanel';
import { cn } from '@/utils/cn';
import { VIDEOS } from '@/utils/data/landing/videos';

const { src, poster } = VIDEOS.presentacion;

/** Sale donde se conoce el producto: inicio, producto, giros, tamaños y precios. */
const SHOWN = /^\/(como-funciona|sirve-como-prueba|horas-extra|trabajadores|transporte|precios|giros(\/.+)?|empresas\/.+)?$/;

/** Cuadro flotante con el video en silencio; al tocarlo crece ahí mismo. */
export function VideoWidget() {
  const { pathname: path } = useLocation();
  const [gone, setGone] = useState(false);
  const [compact, setCompact] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [open, setOpen] = useState(false);
  const preview = useRef<HTMLVideoElement>(null);
  const [close] = useState(() => () => setOpen(false));
  const [last, setLast] = useState(path);
  if (last !== path) {
    setLast(path);
    setOpen(false);
  }

  useEffect(() => {
    const phone = matchMedia('(max-width: 1023px)');
    const onScroll = () => {
      // En celular y tablet se reduce a un botón al bajar, para no tapar la lectura.
      setCompact(phone.matches && scrollY > 300);
      // Se aparta al llegar al pie y mientras el formulario de prueba está en pantalla.
      const form = document.getElementById('prueba')?.getBoundingClientRect();
      const onForm = !!form && form.top < innerHeight * 0.6 && form.bottom > innerHeight * 0.4;
      setAtEnd(onForm || (scrollY > 400 && scrollY + innerHeight > document.documentElement.scrollHeight - 260));
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [path]);

  const hidden = gone || !SHOWN.test(path);
  useEffect(() => {
    const v = preview.current;
    if (!v) return;
    if (open || atEnd || matchMedia('(prefers-reduced-motion: reduce)').matches) v.pause();
    else v.play().catch(() => {});
  }, [open, atEnd, compact, hidden]);

  if (hidden) return null;
  if (open) return <VideoPanel onClose={close} />;
  return (
    <div data-video-widget inert={atEnd} className={cn('fixed right-[14px] bottom-[14px] z-10 transition duration-400 md:right-[24px] md:bottom-[24px] [body:has(#mobile-menu)_&]:hidden', atEnd && 'translate-y-[40px] opacity-0')}>
      {compact ? (
        <button type="button" aria-label="Ver el video" onClick={() => setOpen(true)} className="flex size-[52px] items-center justify-center rounded-full bg-landing-brand text-white shadow-[0_6px_20px_rgba(33,26,28,0.28)] transition-colors landing-hover:bg-landing-ink"><LuPlay aria-hidden="true" className="ml-[3px] size-[20px] fill-current" /></button>
      ) : (
        <>
          <button type="button" aria-label="Ver el video" onClick={() => setOpen(true)} className="group relative block h-[148px] w-[108px] overflow-hidden rounded-[18px] border-4 border-white bg-landing-brand shadow-[0_8px_26px_rgba(33,26,28,0.26)] transition-transform duration-300 landing-hover:scale-104 lg:h-[224px] lg:w-[164px] lg:rounded-[24px] lg:border-6">
            <video ref={preview} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className="size-full object-cover" />
            <span aria-hidden="true" className="absolute bottom-[10px] left-1/2 flex size-[34px] -translate-x-1/2 items-center justify-center rounded-full bg-white text-landing-brand shadow-md lg:bottom-[14px] lg:size-[46px]"><LuPlay aria-hidden="true" className="ml-[2px] size-[14px] fill-current lg:size-[18px]" /></span>
          </button>
          <button type="button" aria-label="Quitar el video" onClick={() => setGone(true)} className="absolute top-0 right-0 flex size-[40px] items-center justify-center lg:size-[48px]"><span className="flex h-[20px] w-[28px] items-center justify-center rounded-[5px] bg-white text-landing-ink shadow-sm"><LuMinus aria-hidden="true" className="size-[16px]" strokeWidth={3.4} /></span></button>
        </>
      )}
    </div>
  );
}
