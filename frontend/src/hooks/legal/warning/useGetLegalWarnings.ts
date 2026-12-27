import { useQuery } from '@tanstack/react-query';
import { getLegalWarnings } from '@/services/legal/warning.service';

// Bajo ['company']: cambia con el giro y con los trabajadores activos (registro obligatorio).
export const useGetLegalWarnings = () =>
  useQuery({
    queryKey: ['company', 'legal-warnings'],
    queryFn: getLegalWarnings,
  });
