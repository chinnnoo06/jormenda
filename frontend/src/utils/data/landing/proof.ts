import type { TFaqItem, TMarkItem } from '@/types/landing/sections';

export const PROOF_NUMBERS: TMarkItem[] = [
  { mark: '1', title: 'Usuario por persona', text: 'Cada quien entra con el suyo y la hora de cada marca la pone el sistema.' },
  { mark: '15', title: 'Días para pedir una corrección', text: 'El trabajador ve las mismas horas que tú y puede pedir que se aclare un registro.' },
  { mark: '0', title: 'Registros borrados', text: 'Una corrección crea una entrada nueva. La hora original se queda a la vista.' },
  { mark: '1 año', title: 'Después de la baja', text: 'Las reglas de la STPS piden conservar el último año y uno más después de que termina la relación laboral.' },
];

export const PROOF_FAQ: TFaqItem[] = [
  { question: '¿Qué es la prueba plena?', answer: 'La que vale por sí misma, sin necesitar otras que la respalden. La ley se la da al registro electrónico si se acredita que lo acordaron las dos partes.' },
  { question: '¿Basta con que el trabajador use la app?', answer: 'No. Hay que poder mostrar que conoció y aceptó cómo se registra su jornada, y eso se firma aparte, en su contrato o en un acuerdo. La app guarda el registro de cada día.' },
  { question: '¿Qué pasa si el trabajador no está de acuerdo con un cambio?', answer: 'Su desacuerdo queda a la vista junto a la hora original y la corregida. Nadie lo puede borrar.' },
  { question: '¿Cuánto tiempo se guardan los registros?', answer: 'Las reglas de la STPS piden conservar al menos el último año y uno más después de que termina la relación laboral.' },
  { question: '¿Tienen un modelo de acuerdo?', answer: 'Sí. En Recursos hay uno en Word para adaptarlo con tu abogado.' },
];
