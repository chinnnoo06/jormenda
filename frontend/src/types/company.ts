// Lista de empresas del admin (datos de ejemplo hasta conectarla) y las acciones del detalle.

import type { TServiceStatus, TValidationStatus } from '@/schemas/company/company.schemas';

export type TPlanName = 'Inicial' | 'Pyme' | 'Empresa';

// Periodo de los datos de ejemplo de «Mi plan» del dueño (el del admin ya viene del backend: schemas/company/service-period).
export type TDemoServicePeriod = {
  id: string;
  plan: TPlanName;
  kind: 'Alta' | 'Renovación' | 'Cambio de plan';
  months: number;
  start: string;
  end: string;
  amount: string;
  status: 'Vigente' | 'Concluido' | 'Anulado';
  note?: string;
};

export type TAdminCompany = {
  id: string;
  tradeName: string;
  legalName: string;
  rfc: string;
  personType: 'Persona moral' | 'Persona física';
  industry: string;
  state: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  validation: TValidationStatus;
  service?: TServiceStatus;
  expiresAt?: string;
  activeWorkers: number;
  plan?: TPlanName;
  createdAt: string;
  rejectionReason?: string;
};

/** Filtro de la lista de empresas: un estado de validación (menos «aprobada», que se ve por su servicio) o un estado de servicio. El backend no deja combinarlos. */
export type TCompanyStatusFilter = Exclude<TValidationStatus, 'approved'> | TServiceStatus;
