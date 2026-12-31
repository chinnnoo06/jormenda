import { cn } from '@/utils/cn';

// Lo que aparece en un paso del bucle: sube un poco y se hace visible.
export const appear = (on: boolean) => cn('transition-all duration-300', on ? 'opacity-100' : 'translate-y-[0.5em] opacity-0');
