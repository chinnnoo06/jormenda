import { useGetCompanyPlan } from './useGetCompanyPlan';

// ¿Ya no caben más trabajadores activos? Sale de la misma caché que la barra lateral. Es solo para avisar antes:
// el backend también revisa un periodo ya registrado con menos lugares y responde 409.
export const usePlanLimit = () => {
  const { data } = useGetCompanyPlan();

  return {
    isFull: !!data && data.activeWorkersCount >= data.workerLimit,
    isTrial: !!data && data.service.status.startsWith('trial'),
    workerLimit: data?.workerLimit ?? 0,
    activeWorkersCount: data?.activeWorkersCount ?? 0,
  };
};
