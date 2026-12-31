import { Logo } from '@/components/ui/Logo';

export const AuthBrandPanel = () => (
  <aside aria-hidden className="sticky top-0 hidden h-dvh overflow-hidden bg-linear-155 from-page via-brand/35 to-brand lg:block lg:min-w-0 lg:flex-1">
    <div className="absolute inset-0 bg-radial-[at_0%_0%] from-page via-page/40 to-transparent to-60%" />
    <svg viewBox="0 0 100 100" className="absolute right-[-12%] bottom-[-16%] h-[85%] opacity-25">
      <path d="M64 41 V59 A18 18 0 0 1 28 59" fill="none" className="stroke-on-brand" strokeWidth="15" />
      <circle cx="64" cy="24.5" r="9" className="fill-on-brand" />
    </svg>
    <div className="absolute bottom-12 left-12">
      <Logo className="h-10 opacity-90" />
    </div>
  </aside>
);
