import { useState } from 'react';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import { cn } from '@/utils/cn';
import { isMacPlatform } from '@/utils/platform';
import { IconButton } from '../../buttons/IconButton';
import { FOCUS_RING } from '../../styles';

type TSearchProps = {
  onOpen: () => void;
  placeholder?: string;
};

export const Search = ({ onOpen, placeholder = 'Buscar' }: TSearchProps) => {
  const [mac] = useState(isMacPlatform);

  return (
    <>
      <IconButton variant="outline" aria-label={placeholder} className="sm:hidden" onClick={onOpen}>
        <HiOutlineMagnifyingGlass aria-hidden />
      </IconButton>
      <button
        type="button"
        aria-keyshortcuts={mac ? 'Meta+K' : 'Control+K'}
        onClick={onOpen}
        className={cn(
          'hidden h-8 w-48 cursor-pointer items-center justify-between gap-2 rounded-xl border border-line bg-card px-2 text-xs text-secondary transition-colors duration-300 hover:bg-surface sm:flex lg:h-9 lg:w-64 lg:text-sm',
          FOCUS_RING,
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          <HiOutlineMagnifyingGlass aria-hidden className="size-4 shrink-0 lg:size-4.5" />
          <span className="truncate">{placeholder}</span>
        </span>
        <kbd className="rounded-xl border border-line bg-surface px-2 text-xs font-medium lg:text-sm pointer-coarse:hidden">
          {mac ? '⌘K' : 'Ctrl K'}
        </kbd>
      </button>
    </>
  );
};
