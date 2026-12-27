import { useParams } from 'react-router';
import { HiOutlineBookOpen } from 'react-icons/hi2';
import { ApproveCompanyButton } from '@/components/dashboard/admin/companies/detail/approve/ApproveCompanyButton';
import { CompanyDataCard } from '@/components/dashboard/admin/companies/detail/CompanyDataCard';
import { CompanyOwnerCard } from '@/components/dashboard/admin/companies/detail/CompanyOwnerCard';
import { CompanyStats } from '@/components/dashboard/admin/companies/detail/CompanyStats';
import { CompanyStatusBadges } from '@/components/dashboard/admin/companies/CompanyStatusBadges';
import { ReactivateCompanyButton } from '@/components/dashboard/admin/companies/detail/reactivate/ReactivateCompanyButton';
import { SameRfcNotice } from '@/components/dashboard/admin/companies/detail/SameRfcNotice';
import { RejectCompanyButton } from '@/components/dashboard/admin/companies/detail/reject/RejectCompanyButton';
import { ServicePeriodsCard } from '@/components/dashboard/admin/companies/service-periods/ServicePeriodsCard';
import { SuspendCompanyButton } from '@/components/dashboard/admin/companies/detail/suspend/SuspendCompanyButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { Notice } from '@/components/dashboard/ui/feedback/Notice';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { useGetCompanyForAdmin } from '@/hooks/company/useGetCompanyForAdmin';
import { NotFoundPage } from '@/pages/dashboard/errors/NotFoundPage';

export const AdminCompanyDetailPage = () => {
  const { companyId } = useParams();
  const { data: company } = useGetCompanyForAdmin({ companyId });

  if (company === undefined) return <DashboardSkeleton />;
  if (company === null) return <NotFoundPage embedded />;

  const isPendingValidation = company.validationStatus === 'pending';
  const isApproved = company.validationStatus === 'approved';

  return (
    <>
      <PageHeading
        back={{ href: '/admin/empresas', label: 'Empresas' }}
        title={company.tradeName ?? company.legalName}
        description={
          <span className="flex flex-wrap items-center gap-2">
            {company.tradeName && `${company.legalName} `}
            <CompanyStatusBadges validation={company.validationStatus} service={company.service?.status} />
          </span>
        }
        actions={
          <>
            <LinkButton href={`/admin/empresas/${company.id}/bitacora`} variant="outline">
              <HiOutlineBookOpen aria-hidden />
              Bitácora
            </LinkButton>
            {isPendingValidation && (
              <>
                <RejectCompanyButton company={company} />
                <ApproveCompanyButton company={company} />
              </>
            )}
            {isApproved && (company.isSuspended ? <ReactivateCompanyButton company={company} /> : <SuspendCompanyButton company={company} />)}
          </>
        }
      />
      <PageContent>
        {company.sameRfcCompanies.length > 0 && <SameRfcNotice company={company} />}
        {company.rejectionReason && <Notice title="Motivo del rechazo">{company.rejectionReason}</Notice>}
        {company.isSuspended && company.suspensionReason && <Notice title="Motivo de la suspensión">{company.suspensionReason}</Notice>}
        <CompanyStats company={company} />
        <div className="flex flex-col gap-4 lg:flex-row">
          <CompanyDataCard company={company} />
          <CompanyOwnerCard company={company} />
        </div>
        <ServicePeriodsCard company={company} />
      </PageContent>
    </>
  );
};
