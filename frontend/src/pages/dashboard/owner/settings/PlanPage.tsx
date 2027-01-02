import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { ActivationCard } from '@/components/dashboard/owner/activation/ActivationCard';
import { CurrentPlanCard } from '@/components/dashboard/owner/service-periods/CurrentPlanCard';
import { FounderCard } from '@/components/dashboard/owner/service-periods/FounderCard';
import { FounderOfferCard } from '@/components/dashboard/owner/service-periods/FounderOfferCard';
import { PricingCard } from '@/components/dashboard/owner/service-periods/PricingCard';
import { ServicePeriodsCard } from '@/components/dashboard/owner/service-periods/ServicePeriodsCard';
import { CardSkeleton } from '@/components/dashboard/ui/skeletons/CardSkeleton';
import { useGetCompanyPlan } from '@/hooks/company/useGetCompanyPlan';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import { useGetPricingCatalog } from '@/hooks/catalog/useGetPricingCatalog';

// /empresa/ajustes/plan: activar la cuenta (hasta el primer pago), el servicio de hoy, la fundadora (o su oferta, hasta el primer pago),
// los precios y los pagos.
// La zona horaria (para saber qué periodo es el vigente) sale de la sesión, que ya cargó el layout.
export const PlanPage = () => {
  const { data: companyPlan } = useGetCompanyPlan();
  const { data: pricing } = useGetPricingCatalog();
  const { data: session } = useGetOwnerMe();

  return (
    <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
      {companyPlan && pricing && session ? (
        <>
          <ActivationCard companyPlan={companyPlan} rejectionReason={session.company.rejectionReason} />
          <CurrentPlanCard companyPlan={companyPlan} />
          {companyPlan.founder && <FounderCard founder={companyPlan.founder} timeZone={session.company.timeZone} />}
          {!companyPlan.founder && companyPlan.servicePeriods.length === 0 && pricing.founder.isOpen && <FounderOfferCard founder={pricing.founder} />}
          <PricingCard pricing={pricing} companyPlan={companyPlan} />
          {companyPlan.servicePeriods.length > 0 && <ServicePeriodsCard servicePeriods={companyPlan.servicePeriods} timeZone={session.company.timeZone} />}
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
