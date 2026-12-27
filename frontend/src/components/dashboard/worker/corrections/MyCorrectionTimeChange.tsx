import { useGetWorkerMe } from '@/hooks/auth/useGetWorkerMe';
import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { CorrectionTimeChange } from '@/components/dashboard/corrections/CorrectionTimeChange';

// El cambio de hora en la app del trabajador: la zona de su empresa sale de su sesión.
export const MyCorrectionTimeChange = ({ correction }: { correction: TCorrection }) => {
  const { data: session } = useGetWorkerMe();
  return <CorrectionTimeChange correction={correction} companyTimeZone={session?.company.timeZone ?? correction.timeZone} />;
};
