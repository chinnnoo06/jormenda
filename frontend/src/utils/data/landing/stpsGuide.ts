import type { TFaqItem } from '@/types/landing/sections';

export const STPS_DATA: { title: string; items: string[] }[] = [
  { title: 'De la jornada', items: ['Fecha', 'Hora de inicio y de fin', 'Horas ordinarias y extra', 'Incidencias', 'Descansos, en su caso'] },
  { title: 'De la empresa', items: ['Nombre o razón social', 'RFC o registro patronal'] },
  { title: 'De la persona', items: ['Nombre', 'CURP', 'Puesto o categoría'] },
];

export const STPS_EXEMPT = [
  'Centros de trabajo de 1 a 10 personas',
  'Autotransporte',
  'Trabajo del hogar',
  'Trabajo a domicilio',
  'Industria familiar',
  'Buques, tripulaciones aéreas y ferrocarril',
  'Maniobras de servicio público',
  'Deportistas profesionales',
  'Artistas',
  'Minería en prospección y preparación',
  'Plataformas marítimas',
  'Agentes de comercio, de seguros, vendedores y promotores que trabajan fuera',
  'Personal de confianza, directivos, gerentes, jefes y supervisores',
];

export const STPS_ROWS: [string, string][] = [
  ['Fecha y hora automáticas', 'Cada entrada y salida queda con su hora exacta, sin que nadie la escriba.'],
  ['Identificar a cada persona', 'Con contraseña, celular, código u otro medio. La biometría solo si es estrictamente necesaria.'],
  ['Que nada se borre', 'Si algo se corrige, se conserva el dato original y se sabe quién hizo el cambio y cuándo.'],
  ['Proteger los datos', 'Con medidas de seguridad y de acuerdo con la ley de datos personales.'],
  ['Entregar archivos', 'Documentos en PDF, y en CSV o JSON, para compartirlos cuando la autoridad los pida.'],
  ['Un plan para cuando falla', 'Otra forma de registrar si no hay internet o luz. Después se incorpora al sistema con la hora en que ocurrió.'],
  ['Guardar los registros', 'Por lo menos el último año, y uno más después de que termina la relación laboral.'],
];

export const STPS_FAQ: TFaqItem[] = [
  { question: '¿Necesito un checador de huella?', answer: 'No. Las reglas aceptan contraseña, celular, código u otro medio. La huella y otros datos biométricos se permiten solo si son estrictamente necesarios, y se tratan como datos sensibles.' },
  { question: '¿Hay una lista de sistemas aprobados?', answer: 'Las reglas no incluyen una lista. Cada empresa elige, compra o desarrolla el suyo y responde por que tenga lo que se pide.' },
  { question: '¿Qué es una incidencia?', answer: 'Algo que impide o afecta el registro normal: una falla técnica, una marca que se olvidó, una corrección, una falta justificada, vacaciones, una incapacidad o una comisión de trabajo.' },
  { question: '¿Aplica a quien trabaja desde casa?', answer: 'Sí. Si el esquema es híbrido o de teletrabajo, el sistema debe registrar también esos días.' },
  { question: '¿Tengo que cambiar los contratos?', answer: 'Las reglas piden adecuarlos para incluir el uso del registro electrónico y cómo se va a implementar. Hazlo con tu abogado.' },
  {
    question: '¿Jormenda cubre todo esto?',
    answer:
      'Casi todo: hora automática en cada marca, un usuario por persona, correcciones que no borran el dato original, incidencias, CURP, consulta y corrección en 15 días y exportación en PDF y CSV. Lo que todavía no tiene es marcar sin conexión: si no hay señal, la marca se agrega después como corrección, con su motivo.',
  },
];
