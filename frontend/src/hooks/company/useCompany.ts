import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { approveCompany, reactivateCompany, rejectCompany, suspendCompany, updateCompanyLegalName } from '@/services/company/company.service';
import type { TApproveCompanyForm, TRejectCompanyForm, TSuspendCompanyForm, TUpdateCompanyLegalNameForm } from '@/schemas/company/company.form.schemas';

export const useCompany = ({ companyId }: { companyId: number }) => {
  const queryClient = useQueryClient();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['company'] });
    queryClient.invalidateQueries({ queryKey: ['companies'] });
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

  const approve = useMutation({
    mutationFn: (data: TApproveCompanyForm) => approveCompany(companyId, data),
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
    mutationFn: (data: TRejectCompanyForm) => rejectCompany(companyId, data),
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
    mutationFn: (data: TSuspendCompanyForm) => suspendCompany(companyId, data),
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
    mutationFn: () => reactivateCompany(companyId),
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
    mutationFn: (data: TUpdateCompanyLegalNameForm) => updateCompanyLegalName(companyId, data),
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
  };
};
