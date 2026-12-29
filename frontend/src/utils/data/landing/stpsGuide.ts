import type { TFaqItem } from '@/types/landing/sections';

export const STPS_DATA = [
  ['De la jornada', ['Fecha', 'Hora de inicio y de fin', 'Horas ordinarias y extra', 'Incidencias', 'Descansos, en su caso']],
  ['De la empresa', ['Nombre o razón social', 'RFC o registro patronal']],
  ['De la persona', ['Nombre', 'CURP', 'Puesto o categoría']],
] as const;

export const STPS_EXEMPT = ['Centros de trabajo de 1 a 10 personas', 'Autotransporte', 'Trabajo del hogar', 'Trabajo a domicilio', 'Industria familiar', 'Buques, tripulaciones aéreas y ferrocarril', 'Maniobras de servicio público', 'Deportistas profesionales', 'Artistas y producción ejecutiva', 'Minería en prospección y preparación', 'Plataformas marítimas', 'Agentes y vendedores que trabajan fuera', 'Personal de confianza, directivos y supervisores'];

export const STPS_ROWS: [string, string][] = [
  ['Fecha y hora automáticas', 'Cada entrada y salida queda con su hora exacta, sin que nadie la escriba.'],
  ['Identificar a cada persona', 'Puede ser con celular, tarjeta, código, huella u otro medio equivalente. La biometría no es obligatoria.'],
  ['Que nada se borre', 'Si algo se corrige, se conserva el dato original y se sabe quién hizo el cambio.'],
  ['Proteger los datos', 'Con medidas de seguridad y de acuerdo con la ley de datos personales.'],
  ['Entregar archivos', 'Documentos en PDF y en CSV o JSON para compartirlos cuando la autoridad los pida.'],
  ['Un plan para cuando falla', 'Otra forma de registrar si no hay internet o luz. Después se incorpora al sistema.'],
];

export const STPS_FAQ: TFaqItem[] = [
  { question: '¿Necesito un checador de huella?', answer: 'No. Las reglas son neutrales: aceptan celular, tarjeta, código u otro medio equivalente. Si usas biometría, tienes que avisarlo en el aviso de privacidad y usarla solo para la jornada.' },
  { question: '¿Hay una lista de sistemas aprobados?', answer: 'Las reglas no incluyen una lista. Cada empresa elige, compra o desarrolla el suyo y responde por que tenga los elementos que se piden.' },
  { question: '¿Aplica a quien trabaja desde casa?', answer: 'Si tu esquema es híbrido, el sistema debe registrar tanto los días presenciales como los de teletrabajo.' },
  { question: '¿Tengo que cambiar los contratos?', answer: 'Las reglas piden adecuarlos para incluir el uso del registro electrónico y cómo se va a implementar. Hazlo con tu abogado.' },
];
