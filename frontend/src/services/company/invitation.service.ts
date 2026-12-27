import { isAxiosError } from 'axios';
import { CreateInvitationFormSchema, type TCreateInvitationForm } from '@/schemas/company/invitation/invitation.form.schemas';
import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import { TokenFormSchema } from '@/schemas/common/common.form.schemas';
import type { TInvitationStatus } from '@/schemas/company/invitation/invitation.schemas';
import { CreateInvitationResponseSchema, InvitationsResponseSchema, type TInvitationsResponse } from '@/schemas/company/invitation/invitation.response.schemas';
import type { TInvitation } from '@/schemas/company/invitation/invitation.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { api, isAccountStateError, isNoSessionError, parseApiError } from '../api';

export const checkInvitation = async (token: string): Promise<boolean> => {
  const parsed = TokenFormSchema.safeParse(token);
  if (!parsed.success) return false;

  try {
    const { data } = await api.post('/auth/owner/invitation/check', { token: parsed.data });

    const result = SuccessResponseSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de POST /auth/owner/invitation/check');

    return true;
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 400) return false;
    throw error;
  }
};

export const getInvitations = async (cursor: number | null, search: string, status?: TInvitationStatus): Promise<TInvitationsResponse> => {
  const { data } = await api.get('/admin/invitations', {
    params: { cursor: cursor ?? undefined, status, search: search.trim() || undefined },
  });

  const result = InvitationsResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /admin/invitations');

  return result.data;
};

export const createInvitation = async (data: TCreateInvitationForm): Promise<TActionState & { link: string }> => {
  const parsed = CreateInvitationFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '', link: '' };

  try {
    const { data: json } = await api.post('/admin/invitations', { recipientNote: parsed.data.recipientNote || undefined });

    const result = CreateInvitationResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /admin/invitations', success: '', link: '' };

    return { error: '', success: result.data.message, link: `${window.location.origin}/registro?token=${result.data.token}` };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code, link: '' };
  }
};

export const revokeInvitation = async (invitationId: TInvitation['id']): Promise<TActionState> => {
  try {
    const { data: json } = await api.patch(`/admin/invitations/${invitationId}/revoke`);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /admin/invitations/:invitationId/revoke', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
