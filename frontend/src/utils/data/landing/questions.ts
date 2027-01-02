import type { TPricingCatalog } from '@/schemas/catalog/catalog.response.schemas';
import type { TFaqItem } from '@/types/landing/sections';
import { pesosFromCents } from '@/utils/landing/pricing';

// Las preguntas de Jormenda llevan las cifras del catálogo de precios; sin catálogo, las respuestas van sin cifras.
export const getProductQuestions = (pricing?: TPricingCatalog): TFaqItem[] => {
  const baseTier = pricing?.tiers.find((tier) => tier.baseCents !== null);

  return [
    {
      question: '¿Qué es Jormenda?',
      answer: 'Una app web para llevar el registro electrónico de la jornada. Tu gente marca entrada, descansos y salida desde el celular y todo queda guardado.',
    },
    {
      question: '¿Cuánto cuesta?',
      answer: baseTier?.baseCents
        ? `Pagas por lugares (trabajadores activos a la vez) con precio por tramos: los primeros ${baseTier.maxWorkers} lugares cuestan ${pesosFromCents(baseTier.baseCents)} al mes, más IVA. En Precios calculas el tuyo.`
        : 'Pagas por lugares (trabajadores activos a la vez) con precio por tramos. En Precios calculas el tuyo.',
    },
    {
      question: '¿Puedo probarlo gratis?',
      answer: pricing
        ? `Sí. Son ${pricing.trial.days} días con todas las funciones y hasta ${pricing.trial.workerLimit} trabajadores, sin tarjeta. Si al terminar no contratas, tienes ${pricing.trial.readOnlyDays} días para consultar y exportar tus registros, y tus datos no se borran.`
        : 'Sí. Tienes unos días con todas las funciones, sin tarjeta. Si al terminar no contratas, todavía puedes consultar y exportar tus registros, y tus datos no se borran.',
    },
    { question: '¿Necesito comprar un checador?', answer: 'No. El registro se hace desde el celular de cada trabajador.' },
    { question: '¿El trabajador necesita correo?', answer: 'No. Entra con el usuario que le asignas.' },
    { question: '¿El trabajador ve su salario?', answer: 'No. Ve sus horas, ordinarias y extra, pero nunca montos. El salario y el pago estimado solo los ves tú.' },
    { question: '¿Se instala?', answer: 'Es una aplicación web: se abre en el navegador y se puede agregar a la pantalla de inicio del celular.' },
    {
      question: '¿Qué pasa si alguien olvida marcar?',
      answer: 'El trabajador pide la corrección desde su historial, con un motivo, y tú la apruebas o la rechazas. Si la corriges tú, él la acepta o la impugna.',
    },
    { question: '¿Se puede borrar una corrección?', answer: 'No. La bitácora suma cada cambio; no sobrescribe los anteriores.' },
    {
      question: '¿Tengo varias sucursales: es una cuenta o varias?',
      answer:
        'Una cuenta tiene una zona horaria, una semana laboral y sus lugares. Puedes llevar varias sucursales en la misma cuenta si comparten zona horaria, aunque los reportes no las separan. Si tienes sucursales en otra zona horaria, conviene una cuenta para cada una, con un correo distinto.',
    },
  ];
};

export const QUESTIONS_LAW: TFaqItem[] = [
  { question: '¿Todas las empresas están obligadas desde el 1 de enero de 2027?', answer: 'No. Ese día entraron en vigor las reglas de la STPS, pero la obligación llega por tamaño: 251 trabajadores o más, el 1 de mayo de 2027; de 51 a 250, el 1 de enero de 2029; de 11 a 50, el 1 de enero de 2030.' },
  { question: '¿Quién queda fuera de la obligación?', answer: 'Los centros de trabajo de 1 a 10 personas y varias actividades, entre ellas el autotransporte, el trabajo del hogar y el personal de confianza. Pueden usar un registro electrónico de forma voluntaria; los límites de jornada y las horas extra siguen aplicando.' },
  { question: '¿Con Jormenda ya cumplo con la ley?', answer: 'Jormenda ayuda a documentar la jornada y está pensado para el registro que pide el artículo 132, fracción XXXIV. El cumplimiento completo depende también de cómo organizas y pagas las jornadas.' },
  { question: '¿El registro sirve en un juicio?', answer: 'La ley dice que hace prueba plena si se acredita que lo acordaron trabajador y patrón. Quien valora cada caso es la autoridad.' },
  { question: '¿De cuánto es la multa?', answer: 'De 250 a 5,000 UMA: de $29,327.50 a $586,550.00 con la UMA de 2026. La autoridad decide el monto.' },
  { question: 'Si todavía no me toca, ¿para qué registrar?', answer: 'Para poder comprobar las horas extra que pagas y para que el cambio no te llegue de golpe.' },
];
