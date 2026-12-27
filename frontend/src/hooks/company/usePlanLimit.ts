import { useGetCompanyPlan } from './useGetCompanyPlan';

// ¿Ya no caben más trabajadores activos? Sale de la misma caché que la barra lateral. Es solo para avisar antes:
// el backend también revisa una renovación ya registrada con un plan menor y responde 409.
export const usePlanLimit = () => {
  const { data } = useGetCompanyPlan();
  const plan = data?.plan ?? null;

  return {
    isFull: !!data && !!plan && data.activeWorkersCount >= plan.workerLimit,
    planName: plan?.name ?? '',
    workerLimit: plan?.workerLimit ?? 0,
    activeWorkersCount: data?.activeWorkersCount ?? 0,
  };
};
