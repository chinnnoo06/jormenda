import { useState } from 'react';
import type { IconType } from 'react-icons';
import { HiOutlineAdjustmentsHorizontal, HiOutlineBriefcase, HiOutlineHeart, HiOutlineScale } from 'react-icons/hi2';
import { LegalNoticeList } from '@/components/dashboard/owner/legal-notices/LegalNoticeList';
import { LegalRuleList } from '@/components/dashboard/owner/legal-notices/LegalRuleList';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { InfoList } from '@/components/dashboard/ui/data-display/InfoList';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { Notice } from '@/components/dashboard/ui/feedback/Notice';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { SegmentedControl } from '@/components/dashboard/ui/navigation/SegmentedControl';
import { CardSkeleton } from '@/components/dashboard/ui/skeletons/CardSkeleton';
import { useGetLegalWarnings } from '@/hooks/legal/warning/useGetLegalWarnings';
import type { TLegalWarning } from '@/schemas/legal/warning/warning.schemas';
import type { TLegalWarningsResponse } from '@/schemas/legal/warning/warning.response.schemas';
import { getLawRules, getProductDecisions } from '@/utils/data/dashboard/legalRules';
import { formatHours } from '@/utils/formatHours';

const TABS: { value: TLegalWarning['level']; label: string; icon: IconType; description: string; empty: string }[] = [
  { value: 'general', label: 'Generales', icon: HiOutlineScale, description: 'Aplican a todas las empresas.', empty: 'Por ahora no hay avisos generales.' },
  { value: 'condition', label: 'Por condición', icon: HiOutlineHeart, description: 'Aplican a menores de edad y a trabajadoras embarazadas o en lactancia.', empty: 'Por ahora no hay avisos por condición.' },
  { value: 'industry', label: 'De tu giro', icon: HiOutlineBriefcase, description: 'Aplican por el giro que registraste.', empty: 'Por ahora no hay avisos específicos para tu giro.' },
];

const toHours = (minutes: number) => formatHours(minutes / 60);

const limitItems = (limits: TLegalWarningsResponse['limits']) => [
  { label: 'Jornada diurna', value: `${toHours(limits.dailyOrdinaryMaxMinutes.day)} al día` },
  { label: 'Jornada nocturna', value: `${toHours(limits.dailyOrdinaryMaxMinutes.night)} al día` },
  { label: 'Jornada mixta', value: `${toHours(limits.dailyOrdinaryMaxMinutes.mixed)} al día` },
  { label: 'Ordinarias por semana', value: toHours(limits.weeklyOrdinaryMaxMinutes) },
  { label: 'Extra dobles por semana', value: toHours(limits.weeklyDoubleOvertimeMaxMinutes) },
  { label: 'Extra triples por semana', value: toHours(limits.weeklyTripleOvertimeMaxMinutes) },
  { label: 'Extra por día', value: `${toHours(limits.dailyOvertimeMaxMinutes)}, en máximo ${limits.overtimeMaxDaysPerWeek} días por semana` },
  { label: 'Total por día', value: `${toHours(limits.dailyTotalMaxMinutes)}, sumando ordinarias y extra` },
  { label: 'Descanso', value: `1 día por cada ${limits.workdaysPerRestDay} de trabajo` },
];

export const LegalNoticesPage = () => {
  const { data, isPending } = useGetLegalWarnings();
  const [tab, setTab] = useState<TLegalWarning['level']>('general');

  const current = TABS.find((item) => item.value === tab) ?? TABS[0];
  const warnings = data?.warnings.filter((warning) => warning.level === tab) ?? [];

  return (
    <>
      <PageHeading title="Avisos legales" description="Lo que dice la ley sobre la jornada y qué vigila Jormenda por ti." />
      <PageContent>
        {isPending || !data ? (
          <CardSkeleton fields={4} />
        ) : (
          <>
            <Notice title="Registro electrónico de jornada" tone={data.recordObligation.isRequired ? 'alert' : 'neutral'}>
              <div className="flex flex-col gap-1">
                <p>{data.recordObligation.message}</p>
                <p>{data.recordObligation.note}</p>
                {data.recordObligation.legalSource && <p>{data.recordObligation.legalSource}</p>}
              </div>
            </Notice>

            <Card title={`Límites de ${data.year}`} description="A partir de estos límites, las horas cuentan como extra.">
              <InfoList items={limitItems(data.limits)} />
            </Card>

            <Card title="Cómo se calcula" description="Lo que dice la ley y cómo lo aplica Jormenda en horas, extras y pago estimado." flush>
              <LegalRuleList rules={getLawRules(data.limits, data.rules)} icon={HiOutlineScale} />
            </Card>

            <Card title="Decisiones de Jormenda" description="Criterios propios donde la ley no dice cómo calcularlo. No son reglas oficiales." flush>
              <LegalRuleList rules={getProductDecisions(data.rules)} icon={HiOutlineAdjustmentsHorizontal} />
            </Card>

            <div className="flex flex-col gap-4">
              <SegmentedControl label="Tipo de aviso" value={tab} options={TABS} onChange={setTab} />
              <Card title={current.label} description={current.description} footer={data.disclaimer} flush>
                {warnings.length ? (
                  <LegalNoticeList warnings={warnings} />
                ) : (
                  <EmptyState title="Sin avisos">{current.empty}</EmptyState>
                )}
              </Card>
            </div>
          </>
        )}
      </PageContent>
    </>
  );
};
