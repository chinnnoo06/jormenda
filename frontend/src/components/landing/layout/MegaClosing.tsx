import { ArrowIcon } from '@/components/landing/ui/ArrowIcon';
import { SiteLink } from '@/components/landing/ui/SiteLink';

export function MegaClosing({ to: [label, href] }: { to: [string, string] }) {
  return (
    <div className="mt-32 border-t border-dashed border-landing-ink/18 pt-27">
      <SiteLink href={href} className="flex w-fit items-center gap-8 text-[calc(1.6*var(--landing-rem))]/[1.2] font-semibold transition-[gap] landing-hover:gap-14">
        {label} <ArrowIcon name="flecha-larga" className="h-9 w-13" />
      </SiteLink>
    </div>
  );
}
