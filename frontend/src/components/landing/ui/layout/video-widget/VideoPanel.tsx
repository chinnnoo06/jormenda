import { Link } from 'react-router';
import { useEffect, useRef, useState } from 'react';
import { LuMaximize, LuPause, LuPlay, LuVolume2, LuVolumeX, LuX } from 'react-icons/lu';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { VIDEOS } from '@/utils/data/landing/videos';

const { src, poster, label } = VIDEOS.presentacion;

const SPEEDS = [1, 1.5, 2];

const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const CONTROL = 'flex h-[32px] min-w-[36px] items-center justify-center rounded-[8px] bg-main/65 px-[8px] text-[14px] font-semibold text-on-brand transition-colors hover:bg-brand';

/** El video crece desde su esquina, con sonido, y la página se puede seguir usando. */
export function VideoPanel({ onClose }: { onClose: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const [time, setTime] = useState({ now: 0, total: 0 });
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(0);

  useEffect(() => {
    close.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && !document.fullscreenElement && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const toggle = () => (video.current?.paused ? video.current.play() : video.current?.pause());
  const full = () => {
    const v = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (v?.requestFullscreen) v.requestFullscreen().catch(() => {});
    else v?.webkitEnterFullscreen?.();
  };
  return (
    <div role="dialog" aria-label={label} data-video-panel className="fixed inset-x-0 bottom-0 z-40 h-[min(800px,calc(100dvh-52px))] origin-bottom-right animate-landing-widget motion-reduce:animate-none md:inset-x-auto md:right-[24px] md:bottom-[24px] md:h-[min(630px,calc(100dvh-60px))] md:w-[360px]">
      <div className="relative size-full overflow-hidden rounded-t-[22px] bg-brand shadow-[0_12px_50px_rgba(33,26,28,0.35)] md:rounded-[24px]">
        <video
          ref={video} src={src} poster={poster} autoPlay playsInline muted={muted} aria-label={label} onClick={toggle}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setTime({ now: e.currentTarget.currentTime, total: e.currentTarget.duration || 0 })}
          className="size-full cursor-pointer object-cover"
        />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[6px] bg-card/35"><div style={{ width: `${time.total ? (time.now / time.total) * 100 : 0}%` }} className="h-full bg-card" /></div>
        <div className="absolute top-[18px] left-[14px] flex items-center gap-[6px]">
          <button type="button" aria-label={playing ? 'Pausar' : 'Reproducir'} onClick={toggle} className={CONTROL}>{playing ? <LuPause aria-hidden="true" className="size-[15px] fill-current" /> : <LuPlay aria-hidden="true" className="size-[15px] fill-current" />}</button>
          <button type="button" aria-label={muted ? 'Activar sonido' : 'Quitar sonido'} onClick={() => setMuted(!muted)} className={CONTROL}>{muted ? <LuVolumeX aria-hidden="true" className="size-[16px]" /> : <LuVolume2 aria-hidden="true" className="size-[16px]" />}</button>
          <button type="button" aria-label={`Velocidad ${SPEEDS[speed]}x`} onClick={() => { const n = (speed + 1) % SPEEDS.length; setSpeed(n); if (video.current) video.current.playbackRate = SPEEDS[n]; }} className={CONTROL}>{SPEEDS[speed]}×</button>
          <button type="button" aria-label="Pantalla completa" onClick={full} className={CONTROL}><LuMaximize aria-hidden="true" className="size-[15px]" /></button>
          <span className="ml-[4px] rounded-[8px] bg-main/65 px-[8px] py-[7px] text-[13px]/[18px] font-medium text-on-brand tabular-nums">{clock(time.now)} / {clock(time.total)}</span>
        </div>
        <Link to={`${CONTACT_WHATSAPP.url}?text=${encodeURIComponent('Hola, vi el video de Jormenda y quiero asesoría.')}`} target="_blank" rel="noopener noreferrer" className="absolute inset-x-[14px] bottom-[20px] flex h-[60px] items-center justify-center gap-[10px] rounded-[16px] bg-main text-[17px] font-semibold text-on-brand transition-colors hover:bg-card hover:text-main">Quiero asesoría</Link>
      </div>
      <button ref={close} type="button" aria-label="Cerrar el video" onClick={onClose} className="absolute -top-[46px] right-[8px] flex size-[42px] items-center justify-center rounded-full bg-main text-on-brand transition-colors hover:bg-brand md:-top-[16px] md:right-auto md:-left-[16px] md:size-[38px]"><LuX aria-hidden="true" className="size-[18px]" strokeWidth={2.6} /></button>
    </div>
  );
}
