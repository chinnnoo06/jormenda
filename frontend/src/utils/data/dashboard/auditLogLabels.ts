import type { TAuditAction, TAuditActorType } from '@/schemas/audit-log/auditLog.schemas';

export const AUDIT_ACTION_LABEL: Record<TAuditAction, string> = {
  reset_worker_access: 'Restableció el acceso de un trabajador',
  update_worker: 'Editó a un trabajador',
  deactivate_worker: 'Dio de baja a un trabajador',
  reactivate_worker: 'Reactivó a un trabajador',
  update_company: 'Editó los datos de la empresa',
  suspend_company: 'Suspendió la empresa',
  reactivate_company: 'Reactivó la empresa',
  update_legal_name: 'Cambió la razón social',
  start_worker_condition: 'Registró una condición',
  end_worker_condition: 'Terminó una condición',
  update_worker_condition: 'Editó una condición',
  void_service_period: 'Anuló un periodo de servicio',
  update_service_period_note: 'Editó la nota de un periodo',
  apply_correction: 'Aplicó una corrección',
  dispute_correction: 'Impugnó una corrección',
  update_weekly_salary: 'Cambió un salario semanal',
  update_week_start: 'Cambió el inicio de semana',
  create_incident: 'Registró una incidencia',
  void_incident: 'Anuló una incidencia',
};

export const AUDIT_ACTOR_LABEL: Record<TAuditActorType, string> = {
  admin: 'Administrador',
  owner: 'Dueño',
  worker: 'Trabajador',
};
