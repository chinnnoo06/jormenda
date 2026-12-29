import { LuTriangleAlert } from 'react-icons/lu';

export function FormAlert({ title, text, action, onAction }: { title: string; text: string; action?: string; onAction?: () => void }) {
  return (
    <div role="alert" className="mb-24 flex flex-wrap items-center gap-x-20 gap-y-14 rounded-landing-card-sm border border-landing-brand/30 bg-landing-tint p-20 text-[calc(1.6*var(--landing-rem))]/[1.4] md:mb-34 md:p-28 md:text-[calc(1.8*var(--landing-rem))]/[1.4]">
      <LuTriangleAlert aria-hidden="true" className="size-26 shrink-0 text-landing-brand" />
      <p className="min-w-200 flex-1"><strong className="block font-semibold">{title}</strong>{text}</p>
      {action && <button type="button" onClick={onAction} className="h-48 rounded-full bg-landing-ink px-24 font-semibold text-white transition-colors landing-hover:bg-landing-brand">{action}</button>}
    </div>
  );
}
