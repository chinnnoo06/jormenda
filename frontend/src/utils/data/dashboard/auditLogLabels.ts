import type { TAuditAction, TAuditActorType, TAuditEntity } from '@/schemas/audit-log/auditLog.schemas';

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

// Los campos del trabajador que van a la bitácora al editarlo (con artículo, para armar «Cambió el nombre y el puesto»).
export const WORKER_FIELD_LABEL: Record<string, string> = {
  fullName: 'el nombre',
  employeeNumber: 'el número de empleado',
  birthDate: 'la fecha de nacimiento',
  curp: 'la CURP',
  position: 'el puesto',
  startTime: 'la hora de entrada',
  endTime: 'la hora de salida',
  restDay: 'el día de descanso',
  hireDate: 'la fecha de alta',
};

// Filtro por tipo de la bitácora: el texto y el valor de ?tipo= en la URL.
export const AUDIT_ENTITY_LABEL: Record<TAuditEntity, { label: string; param: string }> = {
  company: { label: 'Empresa', param: 'empresa' },
  service_period: { label: 'Periodos de servicio', param: 'periodos' },
  worker: { label: 'Trabajadores', param: 'trabajadores' },
  worker_condition: { label: 'Condiciones', param: 'condiciones' },
  correction: { label: 'Correcciones', param: 'correcciones' },
  weekly_salary: { label: 'Salarios', param: 'salarios' },
  incident: { label: 'Incidencias', param: 'incidencias' },
};

// Los tipos que ve cada panel (los mismos que acepta su endpoint).
export const ADMIN_AUDIT_ENTITIES: TAuditEntity[] = ['company', 'service_period'];
export const OWNER_AUDIT_ENTITIES: TAuditEntity[] = ['company', 'worker', 'worker_condition', 'correction', 'weekly_salary', 'incident'];
