import type { TResource } from '@/types/landing/resources';

/** `mark` es la cifra o palabra grande de la tarjeta. */
export const RESOURCES: TResource[] = [
  { href: '/recursos/guia-stps', mark: 'STPS', title: 'Las reglas de la STPS, explicadas', text: 'Qué datos lleva el registro, quién queda fuera y cuánto se guarda.', kind: 'Guía', tone: 'brand' },
  { href: '/recursos/calendario-laboral-2027', mark: '2027', title: 'Calendario laboral', text: 'Los descansos obligatorios y las fechas de la reforma.', kind: 'Guía', tone: 'ink' },
  { href: '/recursos/calculadora-horas-extra', mark: '×2 ×3', title: 'Calculadora de horas extra', text: 'Cuántas se pagan dobles y cuántas triples en una semana.', kind: 'Calculadora', tone: 'pink' },
  { href: '/recursos/acuerdo-de-registro', mark: 'Acuerdo', title: 'Acuerdo de registro', text: 'Un modelo en Word para firmar con cada trabajador.', kind: 'Formato', tone: 'pink' },
  { href: '/recursos/formato-de-registro', mark: '08:02', title: 'Formato de registro en Excel', text: 'Un mes por persona, con el total de horas.', kind: 'Formato', tone: 'brand' },
  { href: '/recursos/lista-de-preparacion', mark: '7 pasos', title: 'Lista de preparación', text: 'Lo que conviene resolver antes de tu fecha.', kind: 'Guía', tone: 'ink' },
];
