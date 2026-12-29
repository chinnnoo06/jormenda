import type { TSizePage } from '@/types/landing/solutions';
import { BASE, MAX_LISTED, TRIAL } from '@/utils/data/landing/pricing';
import { monthly, pesos } from '@/utils/landing/pricing';

const range = (a: number, b: number) => `De ${pesos(monthly(a)!)} a ${pesos(monthly(b)!)} al mes + IVA`;

/** Páginas por tamaño. La clave es el `slug` de SIZES, en law.ts, de donde sale la fecha. */
export const SIZE_PAGES: Record<string, TSizePage> = {
  'hasta-10': {
    size: 'Hasta 10 personas', nav: 'Registro voluntario', title: 'Pocas personas, cuentas claras', text: 'No estás obligado al registro electrónico, pero sí a pagar bien las horas. Tenerlas por escrito te ahorra discusiones.',
    photo: 'comercio', alt: 'Encargada de un local con delantal y brazos cruzados', price: `${pesos(BASE.price)} al mes + IVA, para todos`,
    priority: ['Orden sin trámites', 'Sin aparatos y sin capacitación larga'], lit: 'Cuando son cinco, todo se arregla platicando. Hasta que alguien recuerda las horas de otra manera.',
    cards: [
      { art: 'clock', title: 'Un botón', text: 'Tu gente abre su celular, ve la hora y registra. No necesita correo.' },
      { art: 'week', title: 'Una sola tabla', text: 'La semana completa de todos, sin libreta ni hoja de cálculo.' },
      { art: 'correction', title: 'Los olvidos se arreglan', text: 'Corriges la hora con su motivo y la persona responde si está de acuerdo.' },
    ],
    split: { photo: 'cafe', alt: 'Persona preparando café de filtro', art: 'hours', title: 'Las horas extra también cuentan aquí', text: 'La excepción es solo para el registro electrónico. Los límites de la semana y el pago de horas extra son iguales para todos.', points: ['Suma de la semana por persona', 'Límite según el año', 'Un precio fijo hasta 10 personas'] },
    faq: [{ question: '¿Estoy obligado al registro electrónico?', answer: 'No, si tu centro de trabajo tiene de 1 a 10 personas. Puedes llevarlo de forma voluntaria.' },
      { question: '¿Y si contrato a la persona número 11?', answer: 'Pasas al siguiente tamaño: el registro será obligatorio para ti a partir del 1 de enero de 2030, salvo que tu actividad esté exceptuada.' },
      { question: '¿Me conviene si somos tres?', answer: `Depende de cuánto cambian los horarios. Si hay turnos u horas extra, te sirve. Pruébalo ${TRIAL.days} días y decide.` }],
  },
  '11-a-50': {
    size: 'De 11 a 50 personas', nav: 'Obligatorio desde enero de 2030', title: 'Ya no te sabes los horarios de memoria', text: 'Con más de diez personas, los turnos se cruzan y las horas se pierden. Llega a 2030 con el registro resuelto.',
    photo: 'cocina-pase', alt: 'Cocina de un restaurante durante el servicio', price: range(11, 50),
    priority: ['Horas extra bajo control', 'La semana baja cada año, aunque tu fecha sea 2030'], lit: 'Faltan años para que el registro sea obligatorio para ti. Las horas extra ya las pagas hoy.',
    cards: [
      { art: 'team', title: 'Quién está hoy', text: 'Ves quién llegó, quién está en pausa y quién terminó, sin llamar a nadie.' },
      { art: 'extra', title: 'Quién va cerca del límite', text: 'Las horas de la semana se suman por persona antes de que toque pagar.' },
      { art: 'report', title: 'El cierre, sin perseguir hojas', text: 'Un reporte por persona y por fecha para quien hace tu nómina.' },
    ],
    split: { photo: 'oficina-dos', alt: 'Dos personas revisando una computadora portátil', art: 'log', title: 'Una sola versión de cada hora', text: 'Cuando alguien más empieza a ayudarte a administrar, hace falta saber quién cambió qué.', points: ['Motivo en cada corrección', 'Respuesta del trabajador', 'La hora original no se borra'] },
    faq: [{ question: '¿Desde cuándo es obligatorio para mí?', answer: 'Desde el 1 de enero de 2030 si tienes de 11 a 50 personas y tu actividad no está exceptuada.' },
      { question: '¿Para qué empezar antes?', answer: 'Para comprobar las horas extra que pagas hoy y para que tu equipo ya tenga la costumbre cuando llegue la fecha.' },
      { question: '¿Cuánto pagaría?', answer: 'Depende de cuántos son. En la página de precios lo calculas con tu número exacto.' }],
  },
  '51-a-250': {
    size: 'De 51 a 250 personas', nav: 'Obligatorio desde enero de 2029', title: 'Muchos turnos, un solo registro', text: 'Varias áreas, varios encargados y una nómina que no espera. Todos trabajan sobre las mismas horas.',
    photo: 'obra-equipo', alt: 'Cuadrilla de obra con cascos y chalecos, reunida', price: range(51, 250),
    priority: ['El mismo criterio en todas las áreas', 'Cada corrección con motivo y respuesta'], lit: 'Con cien personas, cinco minutos de duda por cada una son más de ocho horas de trabajo.',
    cards: [
      { art: 'totals', title: 'Totales por persona', text: 'Horas ordinarias y extra de la semana, frente al límite del año.' },
      { art: 'marked', title: 'Los cambios saltan a la vista', text: 'Las horas corregidas se marcan en el reporte, con lo que decían antes.' },
      { art: 'deal', title: 'Un acuerdo por persona', text: 'Cada quien acepta cómo se registra su jornada, con fecha y versión.' },
    ],
    split: { photo: 'almacen', alt: 'Pasillo de un almacén con anaqueles', art: 'hours', title: 'Ajusta el turno antes de pagar de más', text: 'Dos horas extra por persona no se notan. Multiplicadas por cien, sí. Calcula cuánto te cuesta mantener el turno de hoy.', points: ['Límite de 46 horas en 2027', 'Horas dobles y triples', 'Costo por año hasta 2030'] },
    faq: [{ question: '¿Desde cuándo es obligatorio para mí?', answer: 'Desde el 1 de enero de 2029 si tienes de 51 a 250 personas y tu actividad no está exceptuada.' },
      { question: '¿Me ayudan a arrancar?', answer: 'Sí. Pide una asesoría y vemos cuántas personas son, en qué turnos trabajan y por dónde conviene empezar.' },
      { question: '¿Se conecta con mi nómina?', answer: 'Hoy no hay una conexión directa. El reporte se comparte con quien hace la nómina.' }],
  },
  'mas-de-250': {
    size: 'Más de 250 personas', nav: 'Obligatorio desde mayo de 2027', title: 'Tu fecha es la primera', text: 'El registro electrónico es obligatorio para las empresas de 251 personas o más desde el 1 de mayo de 2027. Conviene llegar con el equipo ya acostumbrado.',
    photo: 'obra-frente', alt: 'Trabajador con casco y chaleco en una obra', price: `${range(251, MAX_LISTED)}; después, a la medida`,
    priority: ['Llegar a mayo con tiempo', 'Acuerdo, capacitación y una prueba antes de la fecha'], lit: 'De enero a mayo hay cuatro meses. En ese tiempo hay que elegir sistema, adecuar contratos y capacitar a todos.',
    cards: [
      { art: 'deal', title: 'Primero, el acuerdo', text: 'Cada persona conoce y acepta cómo se registra. Es lo que da valor al registro.' },
      { art: 'team', title: 'Luego, un área piloto', text: 'Empieza con un grupo, encuentra los olvidos y después suma a los demás.' },
      { art: 'folder', title: 'Al final, todo en orden', text: 'El registro queda por persona y por fecha, listo para cuando lo pidan.' },
    ],
    split: { photo: 'oficina', alt: 'Hombre en una reunión de trabajo', art: 'log', title: 'Cada cambio tiene autor', text: 'Con muchos encargados corrigiendo horas, lo importante es que nada cambie en silencio.', points: ['Quién, cuándo y por qué', 'La hora original a la vista', 'Acuerdo o desacuerdo del trabajador'] },
    faq: [{ question: '¿Desde cuándo es obligatorio para mí?', answer: 'Desde el 1 de mayo de 2027 si tienes 251 personas o más y tu actividad no está exceptuada.' },
      { question: '¿Qué pasa si no lo llevo?', answer: 'La ley prevé una multa de 250 a 5,000 UMA para el patrón obligado que no lleve el registro. La autoridad decide el monto.' },
      { question: `¿Y si somos más de ${MAX_LISTED}?`, answer: 'Preparamos una cotización a tu medida. Pídela desde la página de asesoría.' }],
  },
};
