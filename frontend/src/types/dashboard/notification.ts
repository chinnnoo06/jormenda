import type { ElementType } from 'react';

// Una notificación lista para pintarse (dueño o trabajador): el texto ya armado según su tipo.
export type TNotificationItem = {
  id: string;
  icon: ElementType;
  /** `warning` para lo que pide atención (tope de extra, servicio vencido…). */
  tone: 'neutral' | 'warning';
  title: string;
  detail?: string;
  date: string;
  read: boolean;
  /** A dónde lleva al abrirla. */
  href?: string;
};
