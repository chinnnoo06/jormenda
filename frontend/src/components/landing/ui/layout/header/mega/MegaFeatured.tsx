import { Link } from 'react-router';
import { Art } from '@/components/landing/illustrations/Art';
import { MegaCue } from '@/components/landing/ui/layout/header/mega/MegaCue';
import { Photo } from '@/components/landing/ui/Photo';
import type { TNavEntry } from '@/types/landing/navigation';
import { cn } from '@/utils/cn';

export const MegaFeatured = ({ entry }: { entry: TNavEntry }) => {
  return (
    <Link to={entry.href} className={cn('group relative flex min-h-78 w-80 flex-col xl:w-110 justify-end overflow-hidden rounded-3xl bg-brand/10 p-4 outline-none', entry.photo && 'text-on-brand')}>
      {entry.photo && (
        <>
          {/* El acercamiento de la foto es lento a propósito (700 ms): a 300 se ve brusco. */}
          <Photo name={entry.photo} sizes="440px" className="transition-transform duration-700 group-hover:scale-105 group-focus-visible:scale-105" />
          <span className="absolute inset-0 bg-linear-to-b from-main/0 from-20% to-main/88" />
        </>
      )}
      {entry.art && (
        <span aria-hidden="true" className="absolute inset-x-0 top-0 flex h-38 items-start justify-center overflow-hidden pt-4 text-[10.5px] mask-b-from-70%"><Art name={entry.art} /></span>
      )}
      <span className="relative flex flex-col gap-4">
        <span className="flex flex-col gap-1">
          <span className="text-lg font-semibold">{entry.title}</span>
          {entry.desc && <span className="text-base">{entry.desc}</span>}
        </span>
        <MegaCue glass={!!entry.photo} />
      </span>
    </Link>
  );
};
