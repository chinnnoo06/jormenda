import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { CorrectionTimeChange as CorrectionTimeChangeBase } from '@/components/dashboard/corrections/CorrectionTimeChange';

// El cambio de hora en el panel del dueño: la zona de la empresa sale de su sesión.
export const CorrectionTimeChange = ({ correction }: { correction: TCorrection }) => {
  const { data: session } = useGetOwnerMe();
  return <CorrectionTimeChangeBase correction={correction} companyTimeZone={session?.company.timeZone ?? correction.timeZone} />;
};
