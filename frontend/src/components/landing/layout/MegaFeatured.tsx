import { Art } from '@/components/landing/art/Art';
import { MegaCue } from '@/components/landing/layout/MegaCue';
import { Photo } from '@/components/landing/ui/Photo';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import type { TNavEntry } from '@/types/landing/navigation';
import { cn } from '@/utils/cn';

export function MegaFeatured({ entry }: { entry: TNavEntry }) {
  return (
    <SiteLink href={entry.href} className={cn('group relative flex min-h-310 w-440 flex-col justify-end overflow-hidden rounded-[calc(1.6*var(--landing-rem))] bg-landing-lilac p-10', entry.photo && 'text-white')}>
      {entry.photo && (
        <>
          <Photo name={entry.photo} sizes="440px" className="transition-transform duration-700 group-landing-hover:scale-105" />
          <span className="absolute inset-0 bg-linear-to-b from-landing-ink/0 from-20% to-landing-ink/88" />
        </>
      )}
      {entry.art && (
        <span aria-hidden="true" className="absolute inset-x-0 top-0 flex h-150 items-start justify-center overflow-hidden pt-20 text-[calc(1.05*var(--landing-rem))] mask-b-from-70%"><Art name={entry.art} /></span>
      )}
      <span className="relative flex flex-col gap-4 px-8 pb-8">
        <span className="flex min-h-34 items-center gap-8 text-[calc(2*var(--landing-rem))]/[1.25] font-semibold">
          {entry.title}
        </span>
        {entry.desc && (
          <span className="mt-4 mb-10 text-[calc(1.6*var(--landing-rem))]/[1.35]">{entry.desc}</span>
        )}
        <MegaCue glass={!!entry.photo} />
      </span>
    </SiteLink>
  );
}
