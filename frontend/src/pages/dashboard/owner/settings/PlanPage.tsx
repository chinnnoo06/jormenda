import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { CurrentPlanCard } from '@/components/dashboard/owner/service-periods/CurrentPlanCard';
import { PlansCard } from '@/components/dashboard/owner/service-periods/PlansCard';
import { ServicePeriodsCard } from '@/components/dashboard/owner/service-periods/ServicePeriodsCard';
import { CardSkeleton } from '@/components/dashboard/ui/skeletons/CardSkeleton';
import { useGetCompanyPlan } from '@/hooks/company/useGetCompanyPlan';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import { useGetPlansCatalog } from '@/hooks/catalog/useGetPlansCatalog';

// /empresa/ajustes/plan. La zona horaria (para saber qué periodo es el vigente) sale de la sesión, que ya cargó el layout.
export const PlanPage = () => {
  const { data: companyPlan } = useGetCompanyPlan();
  const { data: plansCatalog } = useGetPlansCatalog();
  const { data: session } = useGetOwnerMe();

  return (
    <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
      {companyPlan && plansCatalog && session ? (
        <>
          <CurrentPlanCard companyPlan={companyPlan} />
          <PlansCard plans={plansCatalog.plans} currentPlanName={companyPlan.plan?.name ?? null} />
          <ServicePeriodsCard servicePeriods={companyPlan.servicePeriods} timeZone={session.company.timeZone} />
        </>
      ) : (
        <>
          <CardSkeleton fields={4} />
          <CardSkeleton fields={3} />
        </>
      )}
    </SettingsLayout>
  );
};
