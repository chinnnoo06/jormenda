import type { TFaqItem } from '@/types/landing/sections';
import type { TSectorPage } from '@/types/landing/solutions';

const PHONE: TFaqItem = { question: '¿Y si alguien no tiene correo?', answer: 'No lo necesita. Entra con el usuario que le asignas y define su contraseña con un enlace.' };

const WARNINGS: TFaqItem = { question: '¿Los avisos cambian según el giro?', answer: 'Hoy son los mismos para todos: límite del día y de la semana, horas extra, descanso semanal, menores de edad, embarazo y lactancia. El giro solo describe a tu empresa.' };

const SIZE_RULE: [string, string] = ['Cuándo es obligatorio el registro', 'Depende del tamaño del centro de trabajo: de 251 personas o más desde el 1 de mayo de 2027, de 51 a 250 desde 2029 y de 11 a 50 desde 2030. De 1 a 10 no es obligatorio.'];

const LIMITS_RULE: [string, string] = ['Los límites son para todos', 'Aunque el registro no sea obligatorio, el tope de la semana (46 h en 2027), el límite del día y el pago de horas extra aplican igual.'];

export const WITH_JORMENDA = ['Cada quien registra en su celular', 'Las horas de la semana se suman solas', 'Cada cambio lleva motivo y respuesta', 'El reporte sale por persona y por fecha'];

export const SECTOR_PAGES: Record<string, TSectorPage> = {
  transporte: {
    name: 'Transporte', title: 'La jornada de tu operador', highlight: 'no pasa por la oficina',
    text: 'Un checador en la pared no sirve para quien trabaja en ruta. Aquí están las reglas que aplican y cómo se ve una semana real.',
    week: { label: 'Un operador en ruta, de 6:00 a 16:00 o más', hours: [10, 10, 11, 10, 9, 8, 0], note: 'Cada día pasa de 8 h, así que desde el lunes hay extra. El sábado solo caben 6 ordinarias: ya se llenaron las 46 de la semana.' },
    statement: { title: 'Exento del registro,', highlight: 'no de los límites', text: 'El autotransporte no tiene que llevar el registro electrónico, pero el tope de la semana y el pago de horas extra son los mismos que para cualquiera.' },
    law: [
      ['Exento del registro electrónico', 'Las disposiciones de la STPS dejan fuera el autotransporte (capítulo VI del Título Sexto de la LFT). Puedes llevarlo de forma voluntaria.'],
      LIMITS_RULE,
      ['Almacén y oficina, aparte', 'La excepción es para el trabajo en ruta. El personal de almacén u oficina sigue la regla del tamaño del centro de trabajo.'],
      ['La NOM-087 es otro registro', 'Limita la conducción a 14 h, con 8 h de descanso continuo y pausas de 30 min cada 5 h. Jormenda lleva la jornada laboral, no los tiempos de conducción.'],
    ],
    split: { photo: 'anden', alt: 'Remolque estacionado en el andén de una bodega', art: 'hours', title: 'Sabes cuántas horas lleva, no cuántas crees', text: 'El operador registra en el patio, en la base o en la terminal del cliente. Las horas de la semana se suman solas.', points: ['Horas ordinarias, dobles y triples por persona', 'Una espera que alarga la salida se corrige con su motivo', 'Reporte por persona y por fecha'] },
    today: ['Una libreta en la cabina', 'Llamadas para saber a qué hora salió', 'Esperas en andén que nadie anota', 'Horas que se calculan de memoria'],
    faq: [
      { question: '¿Sustituye la bitácora de horas de servicio de la NOM-087?', answer: 'No. Son dos registros distintos: uno documenta la jornada laboral y el otro los tiempos de conducción y descanso. Jormenda lleva solo el de la jornada.' },
      { question: '¿Si estoy exento, para qué lo llevo?', answer: 'Para calcular bien las horas extra y tener evidencia si algún día hay que aclarar cuánto trabajó cada quien.' },
      { question: '¿Tengo que comprar un aparato para cada unidad?', answer: 'No. El registro se hace desde el celular del trabajador.' },
      { question: '¿Y si no hay señal en la ruta?', answer: 'Hace falta conexión para registrar. Si no pudo, pide la marca que falta desde su historial, con su motivo, y tú la apruebas.' },
      PHONE, WARNINGS,
    ],
  },
  restaurantes: {
    name: 'Restaurantes', title: 'Turnos partidos,', highlight: 'horas claras',
    text: 'Comida, cena y el descanso en medio. Aquí están las reglas que más pesan en el servicio y cómo se ve una semana real.',
    week: { label: 'Un cocinero con turno partido, de 10:00 a 14:00 y de 15:30 a 19:30', hours: [0, 8, 8, 8, 8, 8, 8], note: 'El descanso de hora y media entre servicios no cuenta como trabajado, así que cada día suma 8 h. Aun así, seis días llegan a 48: 2 h son extra. El domingo lleva prima dominical.' },
    statement: { title: 'Un descanso de más de una hora', highlight: 'ya no cuenta como trabajado', text: 'Hasta una hora, el descanso es parte de la jornada y se paga (artículo 63 y jurisprudencia). En un turno partido, el tiempo entre servicios se descuenta.' },
    law: [
      SIZE_RULE,
      ['El descanso entre servicios', 'Si los descansos de la jornada suman una hora o menos, cuentan como trabajados. Si suman más, no cuentan.'],
      ['El domingo se paga más', 'Quien trabaja en domingo recibe una prima de por lo menos el 25 % de su salario diario (artículo 71).'],
      ['Menores de edad', 'Los menores de 18 no pueden trabajar después de las 22:00, en domingo ni hacer horas extra (artículos 175 a 178).'],
    ],
    split: { photo: 'barista', alt: 'Trabajador de una cafetería preparando café', art: 'hours', title: 'Las horas extra, antes de la nómina', text: 'Cocina, piso y barra registran en su celular. Sabes quién va cerca del tope de la semana cuando todavía puedes ajustar el turno.', points: ['Total de la semana por persona', 'Aviso del tope según el año', 'Reporte listo para quien lleva la nómina'] },
    today: ['Una libreta junto a la caja', 'Mensajes para saber quién cerró', 'Horas que se calculan de memoria', 'Discusiones el día de pago'],
    faq: [
      { question: '¿Sirve para turnos partidos?', answer: 'Sí. Cada quien marca el inicio y el fin de su descanso. Si pasa de una hora, ese tiempo no cuenta como trabajado.' },
      { question: '¿Las propinas se registran aquí?', answer: 'No. Jormenda lleva la jornada: entradas, descansos, salidas y horas.' },
      { question: '¿Y si alguien se quedó a cerrar?', answer: 'Corriges la salida con su motivo y la persona acepta o impugna el cambio. La hora original se conserva.' },
      PHONE, WARNINGS,
    ],
  },
  comercio: {
    name: 'Comercio', title: 'Abre la tienda.', highlight: 'El registro ya empezó',
    text: 'Quien abre, quien cubre y quien cierra registran desde su celular. Aquí están las reglas que aplican y cómo se ve una semana real.',
    week: { label: 'Una encargada de 9:00 a 18:00 con una hora de comida', hours: [9, 9, 9, 9, 9, 6, 0], note: 'La comida de una hora cuenta como trabajada, así que cada día suma 9 h: 1 h extra diaria. Hubo extra en 5 días y la ley permite 4.' },
    statement: { title: 'El domingo se paga', highlight: '25 % más', text: 'Quien trabaja en domingo recibe una prima de por lo menos una cuarta parte de su salario diario, sea o no su día de descanso (artículo 71).' },
    law: [
      SIZE_RULE,
      ['Cada tienda cuenta por separado', 'La STPS cuenta el tamaño por centro de trabajo. Si llevas varias tiendas en una cuenta, el aviso de si te toca puede llegar antes.'],
      ['Vendedores fuera de la tienda', 'Los agentes de comercio, vendedores y promotores que trabajan fuera del domicilio del patrón están exentos del registro electrónico.'],
      ['Un día de descanso por cada seis', 'Si trabaja su día de descanso, se le pagan dos salarios más (artículos 69 y 73).'],
    ],
    split: { photo: 'comercio', alt: 'Encargada de un local con los brazos cruzados', art: 'log', title: 'Si algo cambia, se sabe por qué', text: 'Cada corrección guarda la hora original, el motivo y lo que respondió la persona.', points: ['La hora original no se borra', 'Los dos ven el mismo registro', 'Se consulta por persona y por fecha'] },
    today: ['Un cuaderno en cada tienda', 'Fotos de la hora de llegada', 'Horarios en una hoja pegada', 'Cuentas distintas para cada quien'],
    faq: [
      { question: '¿Puedo llevar varias sucursales?', answer: 'Sí, en la misma cuenta si comparten zona horaria. Si tienes tiendas en otra zona horaria, conviene una cuenta por cada una.' },
      { question: '¿Necesito una computadora en cada tienda?', answer: 'No. Se registra desde el celular de cada persona.' },
      { question: '¿Qué pasa con la comida?', answer: 'Se marca como descanso. Si los descansos del día suman una hora o menos, cuentan como trabajados.' },
      PHONE, WARNINGS,
    ],
  },
  construccion: {
    name: 'Construcción', title: 'La jornada se registra', highlight: 'donde está la obra',
    text: 'Sin caseta ni checador que mover. Aquí están los límites que más se rebasan en obra y cómo se ve una semana real.',
    week: { label: 'Una cuadrilla en temporada de colados', hours: [10, 10, 10, 10, 10, 5, 0], note: 'Dos horas de más cada día suman 10 extra: 9 dobles y 1 triple. Hubo extra en 5 días y la ley permite 4.' },
    statement: { title: 'Nunca más de', highlight: '12 horas en un día', text: 'Entre ordinarias y extra, nadie debe pasar de 12 h en un día, ni de 4 h extra (artículos 66 y 68). Si pasa, Jormenda te avisa.' },
    law: [
      SIZE_RULE,
      ['Horas extra con límite', 'Máximo 4 h extra en un día y en 4 días de la semana. Las primeras 9 h extra de 2027 son dobles; las que siguen, triples.'],
      ['Un día de descanso por cada seis', 'Si trabaja su día de descanso, se le pagan dos salarios más (artículos 69 y 73).'],
      ['El tope baja cada año', 'De 46 h en 2027 a 40 en 2030. El mismo horario genera más horas extra cada año.'],
    ],
    split: { photo: 'obra-planos', alt: 'Trabajador de obra revisando planos', art: 'report', title: 'El residente deja de pasar lista', text: 'Cada quien registra al llegar y al terminar. Las horas de la cuadrilla llegan solas y quedan en orden por persona.', points: ['Entradas, descansos y salidas del día', 'Motivo de cada corrección', 'Reporte para exportar'] },
    today: ['Lista en papel que se moja o se pierde', 'El residente anota por todos', 'Horas que se aclaran el sábado', 'Nada firmado por el trabajador'],
    faq: [
      { question: '¿Tengo que instalar algo en la obra?', answer: 'No. Se abre en el navegador del celular.' },
      { question: '¿Necesita internet?', answer: 'Sí, hace falta conexión para registrar. Si alguien no pudo, pide la marca que falta con su motivo y tú la apruebas.' },
      { question: '¿Y si la cuadrilla cambia de obra?', answer: 'No pasa nada: el registro va en el celular de cada persona, no en la obra.' },
      PHONE, WARNINGS,
    ],
  },
  oficinas: {
    name: 'Oficinas y talleres', title: 'El horario de siempre,', highlight: 'ahora por escrito',
    text: 'Entradas parejas, comidas que se alargan y días que terminan tarde. Aquí están las reglas que aplican y cómo se ve una semana real.',
    week: { label: 'Alguien que sale una hora tarde de lunes a jueves', hours: [9, 9, 9, 9, 8, 0, 0], note: 'La semana suma 44 h, menos que el tope de 46. Aun así hay 4 h extra: cada día pasó del límite de 8.' },
    statement: { title: 'Una hora de más al día', highlight: 'ya es extra', text: 'Aunque la semana no llegue al tope, lo que pasa de 8 h en una jornada diurna es tiempo extra (artículo 61).' },
    law: [
      SIZE_RULE,
      ['Personal de confianza', 'Los trabajadores de confianza, directivos, gerentes, jefes y supervisores están exentos del registro electrónico. Los límites siguen aplicando.'],
      ['Desde casa también', 'Las disposiciones de la STPS contemplan la jornada híbrida y el teletrabajo.'],
      ['La comida de una hora o menos', 'Si los descansos del día suman una hora o menos, cuentan como trabajados.'],
    ],
    split: { photo: 'artesano', alt: 'Artesano trabajando en su taller', art: 'totals', title: 'Totales de la semana, sin hojas de cálculo', text: 'En la oficina, en el taller o en casa: se registra en el navegador. Las horas ordinarias y extra se suman solas.', points: ['Horas ordinarias, dobles y triples por persona', 'Correcciones con respuesta', 'Reporte listo para la nómina'] },
    today: ['Una hoja de cálculo que alguien olvida', 'Correos para avisar que saliste tarde', 'Horas extra sin comprobar', 'Datos repartidos en tres archivos'],
    faq: [
      { question: '¿Sirve para trabajo desde casa?', answer: 'Sí. El registro se hace desde el navegador, donde esté la persona.' },
      { question: '¿Se conecta con mi sistema de nómina?', answer: 'No hay una conexión directa. Exportas el reporte en PDF, Excel o CSV y lo compartes con quien hace la nómina.' },
      { question: '¿Tengo que registrar a los gerentes?', answer: 'No es obligatorio. Puedes darlos de alta si quieres llevar también sus horas.' },
      PHONE, WARNINGS,
    ],
  },
  hogar: {
    name: 'Trabajo del hogar', title: 'Una relación de confianza,', highlight: 'con horas claras',
    text: 'Quien trabaja en tu casa tiene reglas propias en la ley. Aquí están, y cómo se ve una semana real.',
    week: { label: 'Una trabajadora que vive en el domicilio', hours: [10, 10, 10, 10, 10, 4, 0], note: 'Tres horas libres entre la mañana y la tarde no cuentan como trabajadas. Aun así, 10 h al día pasan del límite de 8: 10 h extra en la semana.' },
    statement: { title: 'Día y medio', highlight: 'de descanso cada semana', text: 'De preferencia sábado y domingo. Por acuerdo, los dos medios días se pueden juntar cada dos semanas, pero cada semana lleva un día completo (artículo 336).' },
    law: [
      ['Exento del registro electrónico', 'Las disposiciones de la STPS dejan fuera el trabajo del hogar. Los límites de la jornada y el pago de horas extra siguen aplicando.'],
      ['Si vive en el domicilio', 'Tiene 9 h seguidas de descanso en la noche y 3 h entre las labores de la mañana y la tarde. Su jornada diurna no pasa de 8 h (artículo 333).'],
      ['El tiempo a disposición cuenta', 'Si no puede usar libremente su tiempo porque está atenta a lo que se necesite, ese tiempo cuenta. Lo que pasa de su jornada es extra (artículo 333).'],
      ['Los días de descanso obligatorio', 'También le corresponden (artículos 74 y 336).'],
    ],
    split: { photo: 'celular-sonrisa', alt: 'Mujer sonriendo mientras usa su celular', art: 'phone', title: 'Las dos partes ven las mismas horas', text: 'Ella registra en su celular y tú ves lo mismo. Si algo cambia, queda el motivo y su respuesta.', points: ['Horas ordinarias y extra de la semana', 'Correcciones con respuesta', 'Su historial, aunque no tenga señal'] },
    today: ['Horarios de palabra', 'Horas de más que nadie cuenta', 'Dudas sobre el día de descanso', 'Nada por escrito si hay desacuerdo'],
    faq: [
      { question: '¿Jormenda calcula el día y medio de descanso?', answer: 'No. Registra y suma sus horas con el límite del día y de la semana, y te avisa si trabaja su día de descanso. El medio día lo revisas tú.' },
      { question: '¿Cuánto cuesta para una sola persona?', answer: 'Los primeros 10 lugares tienen un precio base. Lo ves en la página de precios.' },
      { question: '¿Y si está a disposición aunque no esté trabajando?', answer: 'Ese tiempo cuenta. Si está atenta a lo que se necesite, no lo marquen como descanso.' },
      PHONE,
    ],
  },
};
