import type { TFaqItem } from '@/types/landing/sections';
import { TRIAL } from '@/utils/data/landing/pricing';

export const QUESTIONS_PRODUCT: TFaqItem[] = [
  { question: '¿Qué es Jormenda?', answer: 'Una app web para llevar el registro electrónico de la jornada. Tu gente marca entrada, descansos y salida desde el celular y todo queda guardado.' },
  { question: '¿Necesito comprar un checador?', answer: 'No. El registro se hace desde el celular.' },
  { question: '¿El trabajador necesita correo?', answer: 'No. Entra con el usuario que le asignas.' },
  { question: '¿Se instala?', answer: 'Es una aplicación web: se abre en el navegador y se puede agregar a la pantalla de inicio del celular.' },
  { question: '¿Puedo probarlo gratis?', answer: `Sí. Son ${TRIAL.days} días con todas las funciones y sin tarjeta. Al terminar, tienes ${TRIAL.readOnlyDays} días para consultar y exportar tus registros.` },
  { question: '¿Qué pasa si alguien olvida marcar?', answer: 'Tú corriges la hora con un motivo. El trabajador recibe el cambio y lo acepta o lo impugna.' },
  { question: '¿Se puede borrar una corrección?', answer: 'No. La bitácora suma cada cambio; no sobrescribe los anteriores.' },
  { question: '¿Cuándo sale?', answer: 'En enero de 2027, empezando por empresas de transporte.' },
];

export const QUESTIONS_LAW: TFaqItem[] = [
  { question: '¿Todas las empresas están obligadas desde el 1 de enero de 2027?', answer: 'No. Ese día entran en vigor las reglas de la STPS, pero la obligación llega por tamaño: 251 trabajadores o más, el 1 de mayo de 2027; de 51 a 250, el 1 de enero de 2029; de 11 a 50, el 1 de enero de 2030.' },
  { question: '¿Quién queda fuera de la obligación?', answer: 'Los centros de trabajo de 1 a 10 personas y varias actividades, entre ellas el autotransporte, el trabajo del hogar y el personal de confianza. Pueden usar un registro electrónico de forma voluntaria; los límites de jornada y las horas extra siguen aplicando.' },
  { question: '¿Con Jormenda ya cumplo con la ley?', answer: 'Jormenda ayuda a documentar la jornada y está pensado para el registro que pide el artículo 132, fracción XXXIV. El cumplimiento completo depende también de cómo organizas y pagas las jornadas.' },
  { question: '¿El registro sirve en un juicio?', answer: 'La ley dice que hace prueba plena si se acredita que lo acordaron trabajador y patrón. Quien valora cada caso es la autoridad.' },
  { question: '¿De cuánto es la multa?', answer: 'De 250 a 5,000 UMA: de $29,327.50 a $586,550.00 con la UMA de 2026. La autoridad decide el monto.' },
  { question: 'Si todavía no me toca, ¿para qué registrar?', answer: 'Para poder comprobar las horas extra que pagas y para que el cambio no te llegue de golpe.' },
];
