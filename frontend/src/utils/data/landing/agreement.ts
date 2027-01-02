import type { TFaqItem } from '@/types/landing/sections';

export const AGREEMENT_CLAUSES = ['Qué se registra', 'Cómo se registra', 'Consulta de los registros', 'Correcciones y aclaraciones', 'Si el sistema falla', 'Datos personales', 'Conservación', 'Capacitación'];

export const AGREEMENT_ROWS: [string, string][] = [
  ['1. Qué se registra', 'Fecha, hora de inicio y de fin, descansos, horas ordinarias y extra, e incidencias.'],
  ['2. Cómo se registra', 'Con qué sistema y desde qué dispositivo, cómo se identifica la persona y que la hora la pone el sistema.'],
  ['3. Consulta', 'Dónde puede consultar la persona sus registros.'],
  ['4. Correcciones', 'Toda corrección conserva el dato original, con quién, cuándo y por qué. La persona puede pedir una aclaración dentro de los 15 días siguientes, y su desacuerdo queda anotado.'],
  ['5. Si el sistema falla', 'Con qué se documenta la jornada sin internet o sin luz, y que después se incorpora con la hora en que ocurrió.'],
  ['6. Datos personales', 'Que se usan solo para documentar la jornada, conforme al aviso de privacidad que recibió.'],
  ['7. Conservación', 'Por lo menos el último año y uno más después de que termina la relación laboral.'],
  ['8. Capacitación', 'Que la persona recibió una explicación para registrar, reportar incidencias y consultar su información.'],
];

export const AGREEMENT_STEPS: [string, string][] = [
  ['Complétalo', 'Llena los datos entre corchetes: la empresa, la persona, el sistema, el medio de consulta y el plan si falla.'],
  ['Revísalo', 'Ajústalo a tu empresa con tu abogado, sobre todo si usas datos biométricos o tienes contrato colectivo.'],
  ['Fírmalo', 'Con cada persona, las que entran y las que ya trabajan contigo, en dos ejemplares.'],
  ['Guárdalo', 'Junto con su expediente, el tiempo que conserves sus registros.'],
];

export const AGREEMENT_FAQ: TFaqItem[] = [
  { question: '¿Por qué conviene firmarlo?', answer: 'El registro electrónico hace prueba plena si se acredita que lo acordaron la persona trabajadora y la empresa. Un acuerdo firmado es la forma más clara de demostrarlo.' },
  { question: '¿Reemplaza al contrato?', answer: 'No. Las reglas de la STPS también piden adecuar los contratos individuales y, en su caso, el colectivo para incluir el uso del registro. El acuerdo lo complementa.' },
  { question: '¿Sirve con cualquier sistema?', answer: 'Sí. Es un modelo general: escribe el nombre de tu sistema y cómo funciona en tu empresa.' },
  { question: '¿Y con quienes ya trabajan conmigo?', answer: 'También. Se firma con cada persona, sin importar cuándo entró.' },
];
