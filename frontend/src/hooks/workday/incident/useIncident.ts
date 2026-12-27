import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createIncident, voidIncident } from '@/services/workday/incident.service';
import type { TCreateIncidentForm, TVoidIncidentForm } from '@/schemas/workday/incident/incident.form.schemas';

type TVoidIncidentVariables = { incidentId: string; data: TVoidIncidentForm };

export const useIncident = ({ workerId }: { workerId: string }) => {
  const queryClient = useQueryClient();

  const [errorCreate, setErrorCreate] = useState<string | null>(null);
  const [successCreate, setSuccessCreate] = useState<string | null>(null);
  const [warningCreate, setWarningCreate] = useState<string | null>(null);

  const [errorVoid, setErrorVoid] = useState<string | null>(null);
  const [successVoid, setSuccessVoid] = useState<string | null>(null);

  // Sus incidencias y sus semanas (el día con incidencia ya no lleva el aviso de día sin registro); y la bitácora.
  const invalidateIncidents = () => {
    queryClient.invalidateQueries({ queryKey: ['worker', workerId] });
    queryClient.invalidateQueries({ queryKey: ['company', 'audit-logs'] });
  };

  const create = useMutation({
    mutationFn: (data: TCreateIncidentForm) => createIncident(workerId, data),
    onMutate: () => {
      setErrorCreate(null);
      setSuccessCreate(null);
      setWarningCreate(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorCreate(state.error);
      setWarningCreate(state.warning);
      setSuccessCreate(state.success);
      invalidateIncidents();
    },
  });

  const voidOne = useMutation({
    mutationFn: ({ incidentId, data }: TVoidIncidentVariables) => voidIncident(workerId, incidentId, data),
    onMutate: () => {
      setErrorVoid(null);
      setSuccessVoid(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorVoid(state.error);
      setSuccessVoid(state.success);
      invalidateIncidents();
    },
  });

  return {
    createIncident: {
      handleCreateIncident: create.mutate,
      loading: create.isPending,
      error: errorCreate,
      success: successCreate,
      warning: warningCreate,
    },
    voidIncident: {
      handleVoidIncident: voidOne.mutate,
      loading: voidOne.isPending,
      error: errorVoid,
      success: successVoid,
    },
  };
};
