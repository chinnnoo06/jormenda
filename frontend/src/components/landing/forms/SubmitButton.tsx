import { LuLoaderCircle } from 'react-icons/lu';

export function SubmitButton({ busy, children }: { busy: boolean; children: string }) {
  return (
    <button type="submit" disabled={busy} className="flex min-h-56 w-full items-center justify-center gap-12 rounded-full bg-landing-brand px-24 py-12 text-[calc(1.8*var(--landing-rem))]/[1.15] font-semibold text-white transition-colors duration-300 landing-hover:bg-landing-brand-hover disabled:cursor-wait disabled:opacity-80 md:min-h-66 md:text-[calc(2*var(--landing-rem))]/[1.15]">
      {busy && <LuLoaderCircle aria-hidden="true" className="size-22 animate-spin motion-reduce:animate-none" />}
      {busy ? 'Un momento…' : children}
    </button>
  );
}
