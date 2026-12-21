import { Outlet } from 'react-router';
import { AuthBrandPanel } from '@/components/dashboard/auth/AuthBrandPanel';
import { AuthFooter } from '@/components/dashboard/ui/layout/footer/AuthFooter';
import { AuthHeader } from '@/components/dashboard/ui/layout/header/AuthHeader';

export const AuthLayout = () => (
  <div className="flex min-h-dvh bg-page text-main">
    <div className="flex min-w-0 flex-1 flex-col lg:flex-[0.70] px-4 lg:px-8">
      <AuthHeader />

      <main className="mx-auto flex w-full h-full max-w-140 flex-col justify-center gap-6 py-8">
        <Outlet />
      </main>

      <AuthFooter />
    </div>

    <AuthBrandPanel />
  </div>
);
