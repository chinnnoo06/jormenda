import { useRef, useState } from 'react';
import { LuPlay, LuX } from 'react-icons/lu';
import { VideoPlayer } from '@/components/landing/ui/VideoPlayer';
import { VIDEOS } from '@/utils/data/landing/videos';

/** «Ver demo» del inicio: el video se abre encima de la página, sin pedir datos. */
export function DemoOverlay({ children }: { children: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => { setOpen(true); dialog.current?.showModal(); }} className="flex min-h-44 cursor-pointer items-center gap-10 text-[calc(1.8*var(--landing-rem))]/none font-semibold transition-colors landing-hover:text-landing-brand">
        <span aria-hidden="true" className="flex size-28 items-center justify-center rounded-full bg-landing-brand text-white"><LuPlay aria-hidden="true" className="ml-2 size-[45%] fill-current" /></span>
        {children}
      </button>
      <dialog ref={dialog} aria-label={VIDEOS.demo.label} onClose={() => setOpen(false)} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} className="m-auto w-[min(1080px,calc(100vw-32px),calc((100dvh-130px)*16/9))] max-w-none overflow-visible bg-transparent backdrop:bg-[rgba(33,26,28,0.82)] open:animate-landing-overlay">
        {open && <VideoPlayer id="demo" autoPlay className="aspect-video rounded-[18px] md:rounded-[32px]" />}
        <button type="button" aria-label="Cerrar la demo" onClick={() => dialog.current?.close()} className="absolute -top-[52px] right-0 flex size-[44px] items-center justify-center rounded-full bg-white text-landing-ink transition-colors landing-hover:bg-landing-brand landing-hover:text-white"><LuX aria-hidden="true" className="size-[20px]" /></button>
      </dialog>
    </>
  );
}
