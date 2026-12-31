import type { TFaqItem } from '@/types/landing/sections';
import type { TSectorPage } from '@/types/landing/solutions';

const WHEN: TFaqItem = { question: '¿Ya está disponible para mi giro?', answer: 'Lanzamos en enero de 2027 con empresas de transporte y seguimos con los demás giros. Escríbenos y te decimos cuándo puedes empezar.' };

const PHONE: TFaqItem = { question: '¿Y si alguien no tiene correo?', answer: 'No lo necesita. Entra con el usuario que le asignas.' };

export const WITH_JORMENDA = ['Cada quien registra en su celular', 'Las horas de la semana se suman solas', 'Cada cambio lleva motivo y respuesta', 'El reporte sale por persona y por fecha'];

export const SECTOR_PAGES: Record<string, TSectorPage> = {
  transporte: {
    name: 'Transporte', title: 'La jornada de tu operador no pasa por la oficina', text: 'Un checador en la pared no sirve para quien trabaja en ruta. Con Jormenda, tu operador registra desde su celular.',
    photo: 'conductor', alt: 'Conductor al volante de su unidad', lit: 'Sale de madrugada, espera en andén y duerme lejos. Su jornada también merece quedar bien escrita.',
    cardsTitle: 'Hecho para el trabajo en ruta',
    cards: [
      { art: 'clock', title: 'Registra donde empieza su día', text: 'En el patio, en la base o en la terminal del cliente. Entra con su usuario y toca un botón.' },
      { art: 'correction', title: 'Las esperas también cuentan', text: 'Una descarga que se alarga mueve la hora de salida. Se corrige con su motivo y el operador responde.' },
      { art: 'team', title: 'Todos en un panel', text: 'Operadores, almacén y oficina, aunque cada quien empiece a una hora y en un lugar distintos.' },
    ],
    split: { photo: 'anden', alt: 'Remolque estacionado en el andén de una bodega', art: 'hours', title: 'Sabes cuántas horas lleva, no cuántas crees', text: 'Las horas de la semana se suman solas y se comparan con el límite del año.', points: ['Horas ordinarias y extra por persona', 'Correcciones con motivo y respuesta', 'Reporte por persona y por fecha'] },
    today: ['Una libreta en la cabina', 'Llamadas para saber a qué hora salió', 'Esperas en andén que nadie anota', 'Horas que se calculan de memoria'],
    faq: [{ question: '¿Sustituye la bitácora de horas de servicio de la NOM-087?', answer: 'No. Son dos registros distintos: uno documenta la jornada laboral y el otro los tiempos de conducción y descanso. Hoy Jormenda lleva solo el de la jornada.' },
      { question: '¿Es obligatorio para mis operadores?', answer: 'Las disposiciones de la STPS exceptúan el trabajo de autotransporte del registro electrónico obligatorio. Puedes llevarlo de forma voluntaria, y los límites de jornada y el pago de horas extra siguen vigentes. Para almacén y oficina, revisa tu caso con tu abogado.' },
      { question: '¿Tengo que comprar un aparato para cada unidad?', answer: 'No. El registro se hace desde el celular del trabajador.' },
      PHONE],
  },
  restaurantes: {
    name: 'Restaurantes', title: 'Turnos partidos, horas claras', text: 'Comida, cena y el descanso en medio. Tu gente registra cada tramo desde su celular y tú ves el total del día.',
    photo: 'cocina-pase', alt: 'Cocina de un restaurante durante el servicio', lit: 'Uno abre, otro cierra y alguien se queda a cubrir. Al final de la semana, las horas tienen que cuadrar para todos.',
    cardsTitle: 'Hecho para el ritmo del servicio',
    cards: [
      { art: 'day', title: 'El descanso entre servicios', text: 'La pausa se registra con un botón y no se confunde con tiempo trabajado.' },
      { art: 'correction', title: 'Cambios de último minuto', text: 'Si alguien se quedó a cerrar, corriges la salida con su motivo y la persona responde.' },
      { art: 'team', title: 'Cocina, piso y barra', text: 'Ves quién ya llegó y quién está en pausa, aunque cada área tenga su horario.' },
    ],
    split: { photo: 'barista', alt: 'Trabajador de una cafetería preparando café', art: 'hours', title: 'Las horas extra, antes de la nómina', text: 'Sabes quién va cerca del límite de la semana cuando todavía puedes ajustar el turno.', points: ['Total de la semana por persona', 'Aviso del límite según el año', 'Reporte listo para quien lleva la nómina'] },
    today: ['Una libreta junto a la caja', 'Mensajes para saber quién cerró', 'Horas que se calculan de memoria', 'Discusiones el día de pago'],
    faq: [{ question: '¿Sirve para turnos partidos?', answer: 'Sí. La pausa entre servicios se registra y el total del día cuenta solo el tiempo trabajado.' },
      { question: '¿Las propinas se registran aquí?', answer: 'No. Jormenda lleva la jornada: entradas, pausas, salidas y horas.' },
      PHONE, WHEN],
  },
  comercio: {
    name: 'Comercio', title: 'Abre la tienda. El registro ya empezó', text: 'Quien abre, quien cubre y quien cierra registran desde su celular, aunque tú estés en otra sucursal.',
    photo: 'comercio-cerca', alt: 'Encargada de un local con delantal', lit: 'No puedes estar en el mostrador, en la bodega y en la otra tienda al mismo tiempo. Tampoco hace falta.',
    cardsTitle: 'Para una tienda o para varias',
    cards: [
      { art: 'clock', title: 'La apertura, a su hora', text: 'La entrada queda con fecha y hora en cuanto tu gente toca el botón.' },
      { art: 'team', title: 'Quién está hoy', text: 'Consultas quién empezó, quién está en pausa y quién terminó, sin llamar a la tienda.' },
      { art: 'week', title: 'La semana completa', text: 'Fines de semana, descansos y turnos de más se ven en una sola tabla.' },
    ],
    split: { photo: 'comercio', alt: 'Encargada de un local con los brazos cruzados', art: 'log', title: 'Si algo cambia, se sabe por qué', text: 'Cada corrección guarda la hora original, el motivo y lo que respondió la persona.', points: ['La hora original no se borra', 'Los dos ven el mismo registro', 'Se consulta por persona y por fecha'] },
    today: ['Un cuaderno en cada tienda', 'Fotos de la hora de llegada', 'Horarios en una hoja pegada', 'Cuentas distintas para cada quien'],
    faq: [{ question: '¿Puedo ver varias sucursales?', answer: 'Todas las personas aparecen en el mismo panel. Cuéntanos cuántas tiendas tienes y vemos tu caso.' },
      { question: '¿Necesito una computadora en cada tienda?', answer: 'No. Se registra desde el celular de cada persona.' },
      PHONE, WHEN],
  },
  construccion: {
    name: 'Construcción', title: 'La jornada se registra donde está la obra', text: 'Sin caseta ni checador que mover. Tu cuadrilla registra desde su celular al llegar y al terminar.',
    photo: 'obra-equipo', alt: 'Cuadrilla de obra con cascos y chalecos, reunida', lit: 'La obra cambia de lugar, el colado se alarga y la cuadrilla rota. El registro va con ellos.',
    cardsTitle: 'Va de una obra a la siguiente',
    cards: [
      { art: 'clock', title: 'Un botón y a trabajar', text: 'Registran su entrada antes de ponerse el casco. No hay fila ni hoja que llenar.' },
      { art: 'correction', title: 'El colado que se alargó', text: 'La salida se corrige con el motivo real y el trabajador dice si está de acuerdo.' },
      { art: 'extra', title: 'Las horas de más, a la vista', text: 'Ves quién lleva horas extra en la semana antes de asignar la siguiente jornada.' },
    ],
    split: { photo: 'obra-planos', alt: 'Trabajador de obra revisando planos', art: 'report', title: 'El residente deja de pasar lista', text: 'Las horas de la cuadrilla llegan solas y quedan en orden por persona.', points: ['Entradas, pausas y salidas del día', 'Motivo de cada corrección', 'Reporte para exportar'] },
    today: ['Lista en papel que se moja o se pierde', 'El residente anota por todos', 'Horas que se aclaran el sábado', 'Nada firmado por el trabajador'],
    faq: [{ question: '¿Tengo que instalar algo en la obra?', answer: 'No. Se abre en el navegador del celular.' },
      { question: '¿Necesita internet?', answer: 'Sí, hace falta conexión para registrar. Si alguien no pudo, se agrega después con una corrección y su motivo.' },
      PHONE, WHEN],
  },
  oficinas: {
    name: 'Oficinas y talleres', title: 'El horario de siempre, ahora por escrito', text: 'Entradas parejas, comidas que se alargan y días que terminan tarde. Todo queda registrado sin perseguir a nadie.',
    photo: 'oficina-dos', alt: 'Dos personas revisando una computadora portátil', lit: 'Que todos entren a las nueve no quiere decir que todos salgan a las seis.',
    cardsTitle: 'Simple, porque el día ya tiene bastante',
    cards: [
      { art: 'phone', title: 'Se abre en el navegador', text: 'En la oficina, en el taller o en casa. Sin aparatos y sin instalar programas.' },
      { art: 'totals', title: 'Totales de la semana', text: 'Horas ordinarias y extra por persona, sin fórmulas ni hojas de cálculo.' },
      { art: 'report', title: 'Listo para la nómina', text: 'Exportas el periodo y se lo pasas a quien hace los pagos.' },
    ],
    split: { photo: 'artesano', alt: 'Artesano trabajando en su taller', art: 'deal', title: 'Las reglas se acuerdan desde el inicio', text: 'Cada persona conoce y acepta cómo se registra su jornada antes de empezar.', points: ['Aceptación con fecha', 'El mismo registro para los dos', 'Correcciones con respuesta'] },
    today: ['Una hoja de cálculo que alguien olvida', 'Correos para avisar que saliste tarde', 'Horas extra sin comprobar', 'Datos repartidos en tres archivos'],
    faq: [{ question: '¿Sirve para trabajo desde casa?', answer: 'Sí. El registro se hace desde el navegador, donde esté la persona.' },
      { question: '¿Se conecta con mi sistema de nómina?', answer: 'Hoy no hay una conexión directa. Exportas el reporte y lo compartes con quien hace la nómina.' },
      PHONE, WHEN],
  },
};
