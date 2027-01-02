import type { TFooterColumn, TFooterLink, TMegaKey, TMegaPanel } from '@/types/landing/navigation';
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
          { title: 'Cómo funciona', desc: 'De dar de alta a tu equipo a tener las horas de la semana, paso a paso.', href: '/como-funciona', icon: 'route' },
          { title: 'Sirve como prueba', desc: 'Por qué el registro se puede demostrar y cómo queda guardado.', href: '/sirve-como-prueba', icon: 'badge' },
          { title: 'Para trabajadores', desc: 'Lo que ve y lo que puede hacer cada persona desde su celular.', href: '/trabajadores', icon: 'users' },
          { title: 'Horas extra', desc: 'Dobles, triples y cómo baja el tope de la semana cada año.', href: '/horas-extra', icon: 'clock' },
          { title: 'Demo en video', desc: 'Mira cómo se registra, se corrige y se entrega una jornada.', href: '/demo', icon: 'phone' },
          { title: 'Nosotros', desc: 'Quiénes somos y por qué hicimos Jormenda.', href: '/nosotros', icon: 'building' },
        ],
        featured: { title: 'Un botón y la hora actual', desc: 'Sin correo, sin aparatos y sin capacitación larga.', href: '/como-funciona#registro', icon: 'phone', art: 'clock' },
        closing: ['Ver la demo', '/demo'],
      },
      {
        label: 'Cómo funciona',
        items: [
          { title: 'Tu equipo', desc: 'Das de alta a cada persona con su nombre y su usuario.', href: '/como-funciona#equipo', icon: 'users' },
          { title: 'Registro desde el celular', desc: 'Entrada, descansos y salida con un botón y la hora actual.', href: '/como-funciona#registro', icon: 'phone' },
          { title: 'Las horas de la semana', desc: 'Ordinarias y extra de cada quien, frente al tope del año.', href: '/como-funciona#jornadas', icon: 'clock' },
        ],
        featured: { title: 'La semana de un vistazo', desc: 'Quién trabajó, cuánto y cuántas horas fueron extra.', href: '/como-funciona#jornadas', icon: 'clock', art: 'week' },
        closing: ['Ver cómo funciona', '/como-funciona'],
      },
      {
        label: 'Para el trabajador',
        items: [
          { title: 'Tu día, en tres toques', desc: 'Llegas, descansas y terminas, cada vez con un botón.', href: '/trabajadores#dia', icon: 'phone' },
          { title: 'Si cambian una hora', desc: 'Acepta o impugna cada cambio que se haga a sus horas.', href: '/trabajadores#cambios', icon: 'pencil' },
          { title: 'Ve lo mismo que su patrón', desc: 'Sus horas de hoy, su semana y su historial, sin montos.', href: '/trabajadores#tus-horas', icon: 'users' },
        ],
        featured: { title: 'Sus horas también son suyas', desc: 'Pide una corrección desde su historial dentro de los 15 días.', href: '/trabajadores#tus-horas', icon: 'users', art: 'phone' },
        closing: ['Ver lo que ve el trabajador', '/trabajadores'],
      },
      {
        label: 'Sirve como prueba',
        items: [
          { title: 'El acuerdo por escrito', desc: 'Se firma con cada persona, en su contrato o con nuestro modelo.', href: '/sirve-como-prueba#acuerdo', icon: 'handshake' },
          { title: 'Correcciones', desc: 'Cada cambio lleva motivo y la hora original no se borra.', href: '/sirve-como-prueba#correcciones', icon: 'pencil' },
          { title: 'Bitácora', desc: 'Quién cambió qué y cuándo. Nada se sobrescribe.', href: '/sirve-como-prueba#bitacora', icon: 'list' },
          { title: 'Reporte de jornada', desc: 'En PDF, Excel o CSV, con el patrón identificado y los cambios visibles.', href: '/sirve-como-prueba#reporte', icon: 'file' },
        ],
        featured: { title: 'Nada cambia en silencio', desc: 'Cada cambio queda escrito y el trabajador lo acepta o lo impugna.', href: '/sirve-como-prueba#correcciones', icon: 'badge', art: 'correction' },
        closing: ['Ver por qué sirve como prueba', '/sirve-como-prueba'],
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
          { title: 'Trabajo del hogar', desc: 'Las dos partes ven las mismas horas.', href: '/giros/hogar', icon: 'home' },
        ],
        featured: { title: '¿No ves el tuyo?', desc: 'Si tu gente entra, descansa y sale, también funciona para ti.', href: '/giros#otros-giros', icon: 'building', photo: 'cocinero' },
        closing: ['Ver todos los giros', '/giros'],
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
        closing: ['Ver todos los tamaños', '/empresas'],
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

export const FOOTER_COLUMNS: TFooterColumn[] = [
  {
    title: 'Producto',
    links: [
      { label: 'Cómo funciona', href: '/como-funciona' },
      { label: 'Sirve como prueba', href: '/sirve-como-prueba' },
      { label: 'Horas extra', href: '/horas-extra' },
      { label: 'Para trabajadores', href: '/trabajadores' },
      { label: 'Precios', href: '/precios' },
      { label: 'Demo', href: '/demo' },
      { label: 'Prueba gratis', href: TRIAL_HREF },
    ],
  },
  {
    title: 'Soluciones',
    links: [
      { label: 'Todos los giros', href: '/giros' },
      { label: 'Transporte', href: '/giros/transporte' },
      { label: 'Restaurantes', href: '/giros/restaurantes' },
      { label: 'Comercio', href: '/giros/comercio' },
      { label: 'Construcción', href: '/giros/construccion' },
      { label: 'Oficinas y talleres', href: '/giros/oficinas' },
      { label: 'Trabajo del hogar', href: '/giros/hogar' },
    ],
  },
  {
    title: 'Por tamaño',
    links: [
      { label: 'Todos los tamaños', href: '/empresas' },
      { label: 'Hasta 10 personas', href: '/empresas/hasta-10' },
      { label: 'De 11 a 50', href: '/empresas/11-a-50' },
      { label: 'De 51 a 250', href: '/empresas/51-a-250' },
      { label: 'Más de 250', href: '/empresas/mas-de-250' },
    ],
  },
  {
    title: 'La ley',
    links: [
      { label: 'La reforma laboral', href: '/ley' },
      { label: '¿Desde cuándo me toca?', href: '/ley#cuando' },
      { label: 'Jornada de 40 horas', href: '/ley#jornada' },
      { label: 'Prueba plena', href: '/ley#prueba' },
      { label: 'La multa', href: '/ley#multa' },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Todos los recursos', href: '/recursos' },
      { label: 'Las reglas de la STPS', href: '/recursos/guia-stps' },
      { label: 'Calendario 2027', href: '/recursos/calendario-laboral-2027' },
      { label: 'Calculadora de horas extra', href: '/recursos/calculadora-horas-extra' },
      { label: 'Acuerdo de registro', href: '/recursos/acuerdo-de-registro' },
      { label: 'Formato en Excel', href: '/recursos/formato-de-registro' },
      { label: 'Lista de preparación', href: '/recursos/lista-de-preparacion' },
    ],
  },
  {
    title: 'Jormenda',
    links: [
      { label: 'Nosotros', href: '/nosotros' },
      { label: 'Preguntas frecuentes', href: '/preguntas' },
      { label: 'Contacto', href: '/contacto' },
      { label: 'Iniciar sesión', href: '/iniciar-sesion' },
    ],
  },
];

// Van en el pie del footer, junto al ©.
export const LEGAL_LINKS: TFooterLink[] = [
  { label: 'Aviso de privacidad', href: '/aviso-de-privacidad' },
  { label: 'Términos', href: '/terminos' },
  { label: 'Licencia y créditos', href: '/creditos' },
];
