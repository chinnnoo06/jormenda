import { SiteLink } from '@/components/landing/ui/SiteLink';
import { cn } from '@/utils/cn';

export function UnderlineLink({ children, href, className }: { children: string; href: string; className?: string }) {
  return (
    <SiteLink href={href} className={cn('relative inline-block font-semibold after:absolute after:-bottom-1 after:left-0 after:h-[calc(0.15*var(--landing-rem))] after:w-full after:bg-current after:transition-transform after:duration-200 landing-hover:text-landing-brand landing-hover:after:translate-y-3', className)}>
      {children}
    </SiteLink>
  );
}
