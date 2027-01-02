import type { TFaqItem, TMarkItem } from '@/types/landing/sections';
import type { TSizeCard, TSizePage } from '@/types/landing/solutions';

export const SIZE_CARDS: TSizeCard[] = [
  { href: '/empresas/hasta-10', size: 'Hasta 10 personas', mark: 'Voluntario', text: 'No estás obligado al registro, pero sí a pagar bien las horas extra.', tone: 'pink' },
  { href: '/empresas/11-a-50', size: 'De 11 a 50 personas', mark: '2030', text: 'Obligatorio desde el 1 de enero de 2030.', tone: 'ink' },
  { href: '/empresas/51-a-250', size: 'De 51 a 250 personas', mark: '2029', text: 'Obligatorio desde el 1 de enero de 2029.', tone: 'ink' },
  { href: '/empresas/mas-de-250', size: 'Más de 250 personas', mark: 'Mayo 2027', text: 'Obligatorio desde el 1 de mayo de 2027: las primeras.', tone: 'brand' },
];

/** Cómo se cuenta el tamaño, para la página de todos los tamaños. */
export const SIZE_STORY: TMarkItem[] = [
  { mark: 'Mayo 2027', title: '251 personas o más', text: 'Las primeras obligadas. El 1 de mayo de 2027 el registro ya tiene que estar funcionando.' },
  { mark: '2029', title: 'De 51 a 250', text: 'Desde el 1 de enero de 2029. Hay tiempo para prepararse, pero las horas extra ya hay que poder comprobarlas.' },
  { mark: '2030', title: 'De 11 a 50', text: 'Desde el 1 de enero de 2030, el mismo año en que la semana llega a 40 horas.' },
  { mark: 'Voluntario', title: 'Hasta 10', text: 'Quedan fuera del registro electrónico, pero los límites de jornada y el pago de horas extra aplican igual.' },
];

export const SIZE_COUNT: [string, string][] = [
  ['Por centro de trabajo', 'La STPS cuenta las personas de cada centro de trabajo, no las de toda la empresa.'],
  ['Hay excepciones por actividad', 'El autotransporte, el trabajo del hogar, los vendedores que trabajan fuera y el personal de confianza, entre otros, no tienen que llevar el registro electrónico.'],
  ['Los límites son para todos', 'Con o sin obligación del registro, el tope de la semana y el pago de horas extra aplican igual.'],
  ['Una cuenta de Jormenda', 'Si juntas varias sucursales en una cuenta, el aviso de si te toca cuenta a todas las personas activas y puede decir que es obligatorio antes de tu fecha.'],
];

const BEFORE: [string, string] = ['Antes de tu fecha', 'Adecuar los contratos para incluir el sistema y enseñarle a tu gente a registrar, pedir correcciones y consultar sus horas (disposiciones de la STPS).'];

const LOWER: [string, string] = ['El tope baja cada año', 'De 46 h a la semana en 2027 a 40 en 2030. El mismo horario genera más horas extra cada año.'];

const PAYROLL: TFaqItem = { question: '¿Se conecta con mi nómina?', answer: 'No hay una conexión directa. Exportas el reporte en PDF, Excel o CSV y lo compartes con quien hace la nómina.' };

/** Páginas por tamaño. La clave es el `slug` de SIZES, en law.ts, de donde sale la fecha. */
export const SIZE_PAGES: Record<string, TSizePage> = {
  'hasta-10': {
    size: 'Hasta 10 personas', title: 'Pocas personas,', highlight: 'cuentas claras', seats: [1, 10],
    text: 'No estás obligado al registro electrónico, pero sí a pagar bien las horas extra. Esto es lo que aplica a tu tamaño.',
    priority: ['Orden sin trámites', 'Sin aparatos y sin capacitación larga'],
    statement: { title: 'Exento del registro,', highlight: 'no de los límites', text: 'Los centros de trabajo de 1 a 10 personas no tienen que llevar el registro electrónico. El tope de la semana y el pago de horas extra son los mismos que para cualquiera.' },
    duties: [
      ['Es voluntario', 'Puedes llevar un registro electrónico si quieres. Te sirve para comprobar las horas extra si algún día hay que aclararlas.'],
      ['Los límites sí aplican', 'El tope de la semana (46 h en 2027), el límite del día y el pago de horas dobles y triples son iguales para todos.'],
      ['Con la persona 11', 'Pasas al siguiente tamaño: el registro será obligatorio para ti desde el 1 de enero de 2030, salvo que tu actividad esté exceptuada.'],
      LOWER,
    ],
    split: { photo: 'cafe', alt: 'Persona preparando café de filtro', art: 'week', title: 'La semana de todos, en una sola tabla', text: 'Tu gente registra desde su celular, sin correo. Ves sus horas de la semana sin libreta ni hoja de cálculo.', points: ['Suma de la semana por persona', 'Horas extra dobles y triples', 'Los olvidos se corrigen con su motivo'] },
    faq: [
      { question: '¿Estoy obligado al registro electrónico?', answer: 'No, si tu centro de trabajo tiene de 1 a 10 personas. Puedes llevarlo de forma voluntaria.' },
      { question: '¿Y si contrato a la persona número 11?', answer: 'Pasas al siguiente tamaño: el registro será obligatorio para ti desde el 1 de enero de 2030, salvo que tu actividad esté exceptuada.' },
      { question: '¿Me conviene si somos tres?', answer: 'Depende de cuánto cambian los horarios. Si hay turnos u horas extra, te sirve. Pruébalo gratis y decide.' },
      { question: '¿Cuánto cuesta?', answer: 'Los primeros 10 lugares tienen un solo precio en total, el mismo seas uno o diez.' },
    ],
  },
  '11-a-50': {
    size: 'De 11 a 50 personas', title: 'Ya no te sabes los horarios', highlight: 'de memoria', seats: [11, 50],
    text: 'Con más de diez personas, los turnos se cruzan y las horas se pierden. Esto es lo que aplica a tu tamaño.',
    priority: ['Horas extra bajo control', 'La semana baja cada año, aunque tu fecha sea 2030'],
    statement: { title: 'Obligatorio desde el', highlight: '1 de enero de 2030', text: 'Para los centros de trabajo de 11 a 50 personas, salvo que tu actividad esté exceptuada. Las horas extra ya las pagas hoy.' },
    duties: [
      ['Tu fecha', 'El 1 de enero de 2030 (disposiciones de la STPS, transitorio segundo).'],
      LOWER,
      BEFORE,
      ['Con la persona 51', 'Tu fecha se adelanta al 1 de enero de 2029.'],
    ],
    split: { photo: 'oficina-dos', alt: 'Dos personas revisando una computadora portátil', art: 'log', title: 'Una sola versión de cada hora', text: 'Cuando alguien más empieza a ayudarte a administrar, hace falta saber quién cambió qué.', points: ['Motivo en cada corrección', 'Respuesta del trabajador', 'La hora original no se borra'] },
    faq: [
      { question: '¿Desde cuándo es obligatorio para mí?', answer: 'Desde el 1 de enero de 2030 si tienes de 11 a 50 personas y tu actividad no está exceptuada.' },
      { question: '¿Para qué empezar antes?', answer: 'Para comprobar las horas extra que pagas hoy y para que tu equipo ya tenga la costumbre cuando llegue la fecha.' },
      { question: '¿Cuánto pagaría?', answer: 'Depende de cuántos son. En la página de precios lo calculas con tu número exacto.' },
      PAYROLL,
    ],
  },
  '51-a-250': {
    size: 'De 51 a 250 personas', title: 'Muchos turnos,', highlight: 'un solo registro', seats: [51, 250],
    text: 'Varias áreas, varios encargados y una nómina que no espera. Esto es lo que aplica a tu tamaño.',
    priority: ['El mismo criterio en todas las áreas', 'Cada corrección con motivo y respuesta'],
    statement: { title: 'Obligatorio desde el', highlight: '1 de enero de 2029', text: 'Para los centros de trabajo de 51 a 250 personas, salvo que tu actividad esté exceptuada.' },
    duties: [
      ['Tu fecha', 'El 1 de enero de 2029 (disposiciones de la STPS, transitorio segundo).'],
      BEFORE,
      ['Lo que lleva el registro', 'Fecha, hora de inicio y fin, horas ordinarias y extra, incidencias y descansos; los datos del patrón y del trabajador, con su CURP y su puesto.'],
      ['Cuánto se guarda', 'Por lo menos el último año, y un año después de que termina la relación de trabajo.'],
    ],
    split: { photo: 'almacen', alt: 'Pasillo de un almacén con anaqueles', art: 'hours', title: 'Ajusta el turno antes de pagar de más', text: 'Dos horas extra por persona no se notan. Multiplicadas por cien, sí. Calcula cuánto te cuesta mantener el turno de hoy.', points: ['Tope de 46 horas en 2027', 'Horas dobles y triples', 'Costo por año hasta 2030'] },
    faq: [
      { question: '¿Desde cuándo es obligatorio para mí?', answer: 'Desde el 1 de enero de 2029 si tienes de 51 a 250 personas y tu actividad no está exceptuada.' },
      { question: '¿Me ayudan a arrancar?', answer: 'Sí. Escríbenos por WhatsApp y vemos cuántas personas son, en qué turnos trabajan y por dónde conviene empezar.' },
      { question: '¿Las correcciones se ven en el reporte?', answer: 'Sí. Cada marca corregida conserva su hora original, y si el trabajador no estuvo de acuerdo, queda marcada.' },
      PAYROLL,
    ],
  },
  'mas-de-250': {
    size: 'Más de 250 personas', title: 'Tu fecha', highlight: 'es la primera', seats: [251, 500],
    text: 'El registro electrónico es obligatorio para los centros de trabajo de 251 personas o más. Esto es lo que te toca antes de la fecha.',
    priority: ['Llegar a mayo con tiempo', 'Contratos, capacitación y una prueba antes de la fecha'],
    statement: { title: 'Obligatorio desde el', highlight: '1 de mayo de 2027', text: 'Son las primeras empresas obligadas. De enero a mayo hay cuatro meses para elegir sistema, adecuar contratos y capacitar a todos.' },
    duties: [
      ['Primero, los contratos', 'Los contratos individuales y, en su caso, los colectivos deben incluir el uso del sistema (disposiciones de la STPS). En Recursos hay un modelo de acuerdo en Word.'],
      ['Luego, la capacitación', 'Cada persona debe saber registrar, pedir una corrección y consultar su información.'],
      ['Después, un área piloto', 'Empieza con un grupo, encuentra los olvidos y suma a los demás. Es una recomendación nuestra, no de la ley.'],
      ['Si no lo llevas', 'La ley prevé una multa de 250 a 5,000 UMA para el patrón obligado que no lleve el registro (artículo 994, fracción IV Bis). La autoridad decide el monto.'],
    ],
    split: { photo: 'oficina', alt: 'Hombre en una reunión de trabajo', art: 'log', title: 'Cada cambio tiene autor', text: 'Con muchos encargados corrigiendo horas, lo importante es que nada cambie en silencio.', points: ['Quién, cuándo y por qué', 'La hora original a la vista', 'Acuerdo o desacuerdo del trabajador'] },
    faq: [
      { question: '¿Desde cuándo es obligatorio para mí?', answer: 'Desde el 1 de mayo de 2027 si tienes 251 personas o más y tu actividad no está exceptuada.' },
      { question: '¿Qué pasa si no lo llevo?', answer: 'La ley prevé una multa de 250 a 5,000 UMA para el patrón obligado que no lleve el registro. La autoridad decide el monto.' },
      { question: '¿Y si somos más de 500?', answer: 'Acordamos el precio contigo. Escríbenos por WhatsApp y preparamos tu cotización.' },
      PAYROLL,
    ],
  },
};
