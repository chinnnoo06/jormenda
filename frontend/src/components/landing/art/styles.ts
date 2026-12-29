import { cn } from '@/utils/cn';

export const FLOAT = 'shadow-[0_1.6em_3em_-0.8em_rgba(33,26,28,0.22)]';

export const dim = (on: boolean) => cn('transition-all duration-500', on ? 'opacity-100' : 'translate-y-[0.5em] opacity-0');
