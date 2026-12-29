import lockup from '@/assets/media/jormenda-lockup-color.svg';

export function Logo({ className }: { className?: string }) {
  return <img src={lockup} alt="" width={173} height={34} className={className} />;
}
