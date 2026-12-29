import type { TArtCard, TFaqItem } from '@/types/landing/sections';

export const PROOF_CARDS: TArtCard[] = [
  { art: 'log', title: 'La bitácora', text: 'Si alguien corrige una hora, queda escrito quién y cuándo. La hora original sigue ahí.' },
  { art: 'report', title: 'El reporte', text: 'Identifica al patrón y muestra las correcciones junto a cada hora. Quien lo revisa no tiene que adivinar.' },
];

export const PROOF_FAQ: TFaqItem[] = [
  { question: '¿Qué es la prueba plena?', answer: 'La que vale por sí misma, sin necesitar otras que la respalden. La ley se la da al registro electrónico si se acredita que lo acordaron las dos partes.' },
  { question: '¿Basta con que el trabajador use la app?', answer: 'Lo importante es poder mostrar que conoció y aceptó cómo se registra su jornada. Por eso el acuerdo va antes del primer registro.' },
  { question: '¿Qué pasa si el trabajador no está de acuerdo con un cambio?', answer: 'Su desacuerdo queda a la vista junto a la hora original y la corregida. Nadie lo puede borrar.' },
  { question: '¿Cuánto tiempo se guardan los registros?', answer: 'Las reglas de la STPS piden conservar al menos el último año y uno más después de que termina la relación laboral.' },
  { question: '¿Tienen un modelo de acuerdo?', answer: 'Sí. En Recursos hay uno en Word para adaptarlo con tu abogado.' },
];
