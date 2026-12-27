import { useOutletContext } from 'react-router';
import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { CardSkeleton } from '@/components/dashboard/ui/skeletons/CardSkeleton';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { CompanyForm } from '@/components/dashboard/owner/settings/CompanyForm';
import { CompanyLegalCard } from '@/components/dashboard/owner/settings/CompanyLegalCard';
import { useGetCompanyForOwner } from '@/hooks/company/useGetCompanyForOwner';
import { useGetCompanyFormCatalog } from '@/hooks/catalog/useGetCompanyFormCatalog';

// /empresa/ajustes/empresa
export const CompanyDataPage = () => {
  const readOnly = useOutletContext<boolean>();
  const { data: company } = useGetCompanyForOwner();
  const { data: catalog } = useGetCompanyFormCatalog();

  return (
    <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
      {company && catalog ? (
        <>
          <Card title="Empresa" description="Aparecen en los registros, el corte semanal y la app de tu gente.">
            <CompanyForm company={company} catalog={catalog} readOnly={readOnly} />
          </Card>
          <CompanyLegalCard company={company} />
        </>
      ) : (
        <>
          <CardSkeleton fields={6} />
          <CardSkeleton fields={3} />
        </>
      )}
    </SettingsLayout>
  );
};
