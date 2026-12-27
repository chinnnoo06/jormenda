import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  approveCompany,
  deleteCompanyLogo,
  reactivateCompany,
  rejectCompany,
  resubmitCompany,
  suspendCompany,
  updateCompany,
  updateCompanyLegalName,
  updateCompanyLogo,
} from '@/services/company/company.service';
import type { TApproveCompanyForm, TRejectCompanyForm, TSuspendCompanyForm, TUpdateCompanyLegalNameForm } from '@/schemas/company/company.form.schemas';

// companyId solo para las acciones del admin; las del dueño (reenviar a revisión, editar sus datos y su logo) no lo mandan: su empresa sale de la sesión.
export const useCompany = ({ companyId }: { companyId?: number } = {}) => {
  const queryClient = useQueryClient();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['company', companyId] });
    queryClient.invalidateQueries({ queryKey: ['companies'] });
    queryClient.invalidateQueries({ queryKey: ['audit-logs', companyId] });
  };

  const [errorApproveCompany, setErrorApproveCompany] = useState<string | null>(null);
  const [successApproveCompany, setSuccessApproveCompany] = useState<string | null>(null);

  const [errorRejectCompany, setErrorRejectCompany] = useState<string | null>(null);
  const [successRejectCompany, setSuccessRejectCompany] = useState<string | null>(null);

  const [errorSuspendCompany, setErrorSuspendCompany] = useState<string | null>(null);
  const [successSuspendCompany, setSuccessSuspendCompany] = useState<string | null>(null);

  const [errorReactivateCompany, setErrorReactivateCompany] = useState<string | null>(null);
  const [successReactivateCompany, setSuccessReactivateCompany] = useState<string | null>(null);

  const [errorUpdateCompanyLegalName, setErrorUpdateCompanyLegalName] = useState<string | null>(null);
  const [successUpdateCompanyLegalName, setSuccessUpdateCompanyLegalName] = useState<string | null>(null);

  const [errorUpdateCompany, setErrorUpdateCompany] = useState<string | null>(null);
  const [successUpdateCompany, setSuccessUpdateCompany] = useState<string | null>(null);

  const [errorUpdateLogo, setErrorUpdateLogo] = useState<string | null>(null);
  const [successUpdateLogo, setSuccessUpdateLogo] = useState<string | null>(null);

  const [errorDeleteLogo, setErrorDeleteLogo] = useState<string | null>(null);
  const [successDeleteLogo, setSuccessDeleteLogo] = useState<string | null>(null);

  const [errorResubmitCompany, setErrorResubmitCompany] = useState<string | null>(null);
  const [successResubmitCompany, setSuccessResubmitCompany] = useState<string | null>(null);

  const approve = useMutation({
    mutationFn: (data: TApproveCompanyForm) => approveCompany(companyId as number, data),
    onMutate: () => {
      setErrorApproveCompany(null);
      setSuccessApproveCompany(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorApproveCompany(state.error);
      setSuccessApproveCompany(state.success);
      invalidate();
    },
  });

  const reject = useMutation({
    mutationFn: (data: TRejectCompanyForm) => rejectCompany(companyId as number, data),
    onMutate: () => {
      setErrorRejectCompany(null);
      setSuccessRejectCompany(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorRejectCompany(state.error);
      setSuccessRejectCompany(state.success);
      invalidate();
    },
  });

  const suspend = useMutation({
    mutationFn: (data: TSuspendCompanyForm) => suspendCompany(companyId as number, data),
    onMutate: () => {
      setErrorSuspendCompany(null);
      setSuccessSuspendCompany(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorSuspendCompany(state.error);
      setSuccessSuspendCompany(state.success);
      invalidate();
    },
  });

  const reactivate = useMutation({
    mutationFn: () => reactivateCompany(companyId as number),
    onMutate: () => {
      setErrorReactivateCompany(null);
      setSuccessReactivateCompany(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorReactivateCompany(state.error);
      setSuccessReactivateCompany(state.success);
      invalidate();
    },
  });

  const updateLegalName = useMutation({
    mutationFn: (data: TUpdateCompanyLegalNameForm) => updateCompanyLegalName(companyId as number, data),
    onMutate: () => {
      setErrorUpdateCompanyLegalName(null);
      setSuccessUpdateCompanyLegalName(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorUpdateCompanyLegalName(state.error);
      setSuccessUpdateCompanyLegalName(state.success);
      invalidate();
    },
  });

  // Dueño: el nombre comercial y el logo también salen en la barra lateral, así que se invalida la sesión.
  const invalidateOwnerCompany = () => {
    queryClient.invalidateQueries({ queryKey: ['company', 'owner'] });
    queryClient.invalidateQueries({ queryKey: ['session', 'owner'] });
  };

  const update = useMutation({
    mutationFn: updateCompany,
    onMutate: () => {
      setErrorUpdateCompany(null);
      setSuccessUpdateCompany(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorUpdateCompany(state.error);
      setSuccessUpdateCompany(state.success);
      invalidateOwnerCompany();
    },
  });

  const updateLogo = useMutation({
    mutationFn: updateCompanyLogo,
    onMutate: () => {
      setErrorUpdateLogo(null);
      setSuccessUpdateLogo(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorUpdateLogo(state.error);
      setSuccessUpdateLogo(state.success);
      invalidateOwnerCompany();
    },
  });

  const deleteLogo = useMutation({
    mutationFn: deleteCompanyLogo,
    onMutate: () => {
      setErrorDeleteLogo(null);
      setSuccessDeleteLogo(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorDeleteLogo(state.error);
      setSuccessDeleteLogo(state.success);
      invalidateOwnerCompany();
    },
  });

  // Ya queda pendiente: al recargar la sesión, la pantalla de la empresa sin verificar muestra «En revisión».
  const resubmit = useMutation({
    mutationFn: resubmitCompany,
    onMutate: () => {
      setErrorResubmitCompany(null);
      setSuccessResubmitCompany(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorResubmitCompany(state.error);
      setSuccessResubmitCompany(state.success);
      invalidateOwnerCompany();
    },
  });

  return {
    approveCompany: {
      handleApproveCompany: approve.mutate,
      loading: approve.isPending,
      error: errorApproveCompany,
      success: successApproveCompany,
    },
    rejectCompany: {
      handleRejectCompany: reject.mutate,
      loading: reject.isPending,
      error: errorRejectCompany,
      success: successRejectCompany,
    },
    suspendCompany: {
      handleSuspendCompany: suspend.mutate,
      loading: suspend.isPending,
      error: errorSuspendCompany,
      success: successSuspendCompany,
    },
    reactivateCompany: {
      handleReactivateCompany: reactivate.mutate,
      loading: reactivate.isPending,
      error: errorReactivateCompany,
      success: successReactivateCompany,
    },
    updateCompanyLegalName: {
      handleUpdateCompanyLegalName: updateLegalName.mutate,
      loading: updateLegalName.isPending,
      error: errorUpdateCompanyLegalName,
      success: successUpdateCompanyLegalName,
    },
    updateCompany: {
      handleUpdateCompany: update.mutate,
      loading: update.isPending,
      error: errorUpdateCompany,
      success: successUpdateCompany,
    },
    updateLogo: {
      handleUpdateLogo: updateLogo.mutate,
      loading: updateLogo.isPending,
      error: errorUpdateLogo,
      success: successUpdateLogo,
    },
    deleteLogo: {
      handleDeleteLogo: deleteLogo.mutate,
      loading: deleteLogo.isPending,
      error: errorDeleteLogo,
      success: successDeleteLogo,
    },
    resubmitCompany: {
      handleResubmitCompany: resubmit.mutate,
      loading: resubmit.isPending,
      error: errorResubmitCompany,
      success: successResubmitCompany,
    },
  };
};
