import type { TMegaKey, TMegaPanel } from '@/types/landing/navigation';
import { TRIAL_HREF } from '@/utils/data/landing/pricing';

export const NAV_ITEMS: { key: TMegaKey; label: string }[] = [
  { key: 'producto', label: 'Producto' },
  { key: 'soluciones', label: 'Soluciones' },
  { key: 'ley', label: 'La ley' },
  { key: 'recursos', label: 'Recursos' },
];

export const NAV_LINKS = [
  { title: 'Precios', href: '/precios' },
  { title: 'Contacto', href: '/contacto' },
];

export const MEGA: Record<TMegaKey, TMegaPanel> = {
  producto: {
    kind: 'master',
    families: [
      {
        label: 'Conoce Jormenda',
        items: [
          { title: 'Cómo funciona', desc: 'De dar de alta a tu equipo a tener el registro listo, paso a paso.', href: '/como-funciona', icon: 'route' },
          { title: 'Sirve como prueba', desc: 'Por qué importa que lo acuerden los dos y cómo queda guardado.', href: '/sirve-como-prueba', icon: 'badge' },
          { title: 'Demo en video', desc: 'Mira cómo se registra, se corrige y se entrega una jornada.', href: '/demo', icon: 'phone' },
          { title: 'Nosotros', desc: 'Quiénes somos y por qué hicimos Jormenda.', href: '/nosotros', icon: 'building' },
        ],
        featured: { title: 'Lo acuerdan los dos', desc: 'Cada cambio queda escrito y el trabajador lo acepta o lo impugna.', href: '/sirve-como-prueba', icon: 'badge', art: 'correction' },
      },
      {
        label: 'Para el trabajador',
        items: [
          { title: 'Registro desde el celular', desc: 'Entrada, pausas y salida con un botón y la hora actual.', href: '/como-funciona#registro', icon: 'phone' },
          { title: 'Acuerdo del trabajador', desc: 'Lee y acepta cómo se registra su jornada al activar su cuenta.', href: '/sirve-como-prueba#acuerdo', icon: 'handshake' },
          { title: 'Respuesta a correcciones', desc: 'Acepta o impugna cada cambio que se haga a sus horas.', href: '/sirve-como-prueba#correcciones', icon: 'badge' },
          { title: 'Lo que ve el trabajador', desc: 'Sus horas, sus descansos y lo que le toca responder.', href: '/trabajadores', icon: 'users' },
        ],
        featured: { title: 'Un botón y la hora actual', desc: 'Sin correo, sin aparatos y sin capacitación larga.', href: '/como-funciona', icon: 'phone', art: 'clock' },
      },
      {
        label: 'Para el patrón',
        items: [
          { title: 'Tu equipo', desc: 'Das de alta a cada persona con su nombre y su usuario.', href: '/como-funciona#equipo', icon: 'users' },
          { title: 'Horas extra', desc: 'Las horas de cada quien frente al límite de la semana.', href: '/horas-extra', icon: 'clock' },
          { title: 'Correcciones', desc: 'Ajustas una hora con su motivo; la original no se borra.', href: '/sirve-como-prueba#correcciones', icon: 'pencil' },
        ],
        featured: { title: 'La semana de un vistazo', desc: 'Quién trabajó, cuánto y qué falta por aceptar.', href: '/como-funciona#jornadas', icon: 'clock', art: 'week' },
      },
      {
        label: 'Para demostrarlo',
        items: [
          { title: 'Bitácora', desc: 'Quién cambió qué y cuándo. Nada se sobrescribe.', href: '/sirve-como-prueba#bitacora', icon: 'list' },
          { title: 'Reporte de jornada', desc: 'Ordenado, con el patrón identificado y los cambios visibles.', href: '/sirve-como-prueba#reporte', icon: 'file' },
        ],
        featured: { title: 'Listo para entregar', desc: 'Si la autoridad pide el registro, ya está hecho.', href: '/sirve-como-prueba#reporte', icon: 'file', art: 'report' },
      },
    ],
    closing: ['Ver cómo funciona', '/como-funciona'],
  },
  soluciones: {
    kind: 'master',
    families: [
      {
        label: 'Por giro',
        items: [
          { title: 'Transporte', desc: 'Jornadas en ruta, sin pasar por un checador.', href: '/giros/transporte', icon: 'truck' },
          { title: 'Restaurantes', desc: 'Turnos partidos y cambios de último minuto.', href: '/giros/restaurantes', icon: 'store' },
          { title: 'Comercio', desc: 'Una tienda o varias, en el mismo panel.', href: '/giros/comercio', icon: 'receipt' },
          { title: 'Construcción', desc: 'El registro va con la cuadrilla, de obra en obra.', href: '/giros/construccion', icon: 'tools' },
          { title: 'Oficinas y talleres', desc: 'El horario de siempre, por escrito.', href: '/giros/oficinas', icon: 'building' },
          { title: 'Trabajo del hogar', desc: 'Las dos partes ven las mismas horas.', href: '/giros#hogar', icon: 'home' },
        ],
        featured: { title: 'Todos los giros', desc: 'Cambia el lugar y cambia la hora. La pregunta es la misma.', href: '/giros', icon: 'building', photo: 'cocinero' },
      },
      {
        label: 'Por tamaño',
        items: [
          { title: 'Hasta 10 personas', desc: 'Registro voluntario.', href: '/empresas/hasta-10', icon: 'users' },
          { title: 'De 11 a 50', desc: 'Obligatorio desde enero de 2030.', href: '/empresas/11-a-50', icon: 'users' },
          { title: 'De 51 a 250', desc: 'Obligatorio desde enero de 2029.', href: '/empresas/51-a-250', icon: 'users' },
          { title: 'Más de 250', desc: 'Obligatorio desde mayo de 2027.', href: '/empresas/mas-de-250', icon: 'users' },
        ],
        featured: { title: '¿Desde cuándo me toca?', desc: 'La fecha depende de cuántas personas trabajan contigo.', href: '/ley#cuando', icon: 'calendar', photo: 'oficina-dos' },
      },
    ],
    closing: ['Ver todos los giros', '/giros'],
  },
  ley: {
    kind: 'resources',
    items: [
      { title: '¿Desde cuándo me toca?', desc: 'La fecha según el tamaño de tu empresa', href: '/ley#cuando', icon: 'calendar' },
      { title: 'Jornada de 40 horas', desc: 'Cómo baja la semana laboral de 2026 a 2030', href: '/ley#jornada', icon: 'clock' },
      { title: 'Prueba plena', desc: 'Qué significa y qué se necesita', href: '/ley#prueba', icon: 'scale' },
      { title: 'La multa', desc: 'El rango, la cuenta y la fuente', href: '/ley#multa', icon: 'receipt' },
      { title: 'Qué pide la ley', desc: 'Registrar, conservar y entregar', href: '/ley#pide', icon: 'list' },
      { title: 'Las reglas de la STPS', desc: 'Qué datos pide y quién queda fuera', href: '/recursos/guia-stps', icon: 'file' },
    ],
    featured: { title: 'Listo para la reforma laboral', desc: 'Qué cambia, cuándo te toca y cómo prepararte.', href: '/ley', icon: 'scale', art: 'hours' },
    closing: ['Leer la reforma sin jerga', '/ley'],
  },
  recursos: {
    kind: 'resources',
    items: [
      { title: 'Las reglas de la STPS', desc: 'Qué datos lleva el registro, quién queda fuera y cuánto se guarda.', href: '/recursos/guia-stps', icon: 'scale' },
      { title: 'Calendario laboral', desc: 'Los descansos obligatorios y las fechas de la reforma.', href: '/recursos/calendario-laboral-2027', icon: 'calendar' },
      { title: 'Calculadora de horas extra', desc: 'Cuántas se pagan dobles y cuántas triples en una semana.', href: '/recursos/calculadora-horas-extra', icon: 'clock' },
      { title: 'Acuerdo de registro', desc: 'Un modelo en Word para firmar con cada trabajador.', href: '/recursos/acuerdo-de-registro', icon: 'handshake' },
      { title: 'Formato de registro en Excel', desc: 'Un mes por persona, con el total de horas.', href: '/recursos/formato-de-registro', icon: 'file' },
      { title: 'Lista de preparación', desc: 'Lo que conviene resolver antes de tu fecha.', href: '/recursos/lista-de-preparacion', icon: 'list' },
    ],
    featured: { title: 'Preguntas frecuentes', desc: 'Lo que más nos preguntan del registro, la ley y la prueba.', href: '/preguntas', icon: 'help', photo: 'oficina-cerca' },
    closing: ['Ver todos los recursos', '/recursos'],
  },
};

export const FOOTER_COLUMNS: { title: string; links: [string, string][] }[] = [
  { title: 'Producto', links: [['Cómo funciona', '/como-funciona'], ['Sirve como prueba', '/sirve-como-prueba'], ['Horas extra', '/horas-extra'], ['Para trabajadores', '/trabajadores'], ['Precios', '/precios'], ['Demo', '/demo'], ['Prueba gratis', TRIAL_HREF]] },
  { title: 'Soluciones', links: [['Transporte', '/giros/transporte'], ['Restaurantes', '/giros/restaurantes'], ['Comercio', '/giros/comercio'], ['Construcción', '/giros/construccion'], ['Oficinas y talleres', '/giros/oficinas'], ['Hasta 10 personas', '/empresas/hasta-10'], ['De 11 a 50', '/empresas/11-a-50'], ['De 51 a 250', '/empresas/51-a-250'], ['Más de 250', '/empresas/mas-de-250']] },
  { title: 'La ley', links: [['¿Desde cuándo me toca?', '/ley#cuando'], ['Jornada de 40 horas', '/ley#jornada'], ['Prueba plena', '/ley#prueba'], ['La multa', '/ley#multa'], ['Las reglas de la STPS', '/recursos/guia-stps']] },
  { title: 'Recursos', links: [['Calendario 2027', '/recursos/calendario-laboral-2027'], ['Calculadora de horas extra', '/recursos/calculadora-horas-extra'], ['Acuerdo de registro', '/recursos/acuerdo-de-registro'], ['Formato en Excel', '/recursos/formato-de-registro'], ['Lista de preparación', '/recursos/lista-de-preparacion']] },
  { title: 'Jormenda', links: [['Nosotros', '/nosotros'], ['Preguntas frecuentes', '/preguntas'], ['Contacto', '/contacto'], ['Términos', '/terminos'], ['Aviso de privacidad', '/aviso-de-privacidad']] },
];
