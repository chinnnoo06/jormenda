/** Textos provisionales: se sustituyen por los definitivos antes de publicar. */
export const TERMS: [string, string][] = [
  ['Sin cobros', 'En esta versión no se paga nada. Los precios son informativos y no incluyen IVA.'],
  ['Información legal', 'Lo que publicamos sobre la reforma es orientativo y no sustituye la asesoría de un abogado.'],
  ['Términos del servicio', 'Los términos completos se publicarán aquí antes de abrir la prueba gratis y los pagos.'],
];

const FULL_NOTICE: [string, string] = ['Aviso de privacidad', 'El aviso completo se publicará aquí antes de que el sitio reciba datos personales.'];

/** `id` es el ancla: otras pantallas enlazan a ellas. */
export const PRIVACY: { id: string; title: string; items: [string, string][] }[] = [
  {
    id: 'contacto',
    title: 'Para quien nos contacta',
    items: [
      ['Este sitio es una vista previa', 'Los formularios de demo, prueba y asesoría son una muestra. Lo que escribes no se guarda ni se envía.'],
      ['Contacto por WhatsApp', 'El formulario de contacto abre WhatsApp con tu mensaje escrito. Solo nos llega si tú lo envías, y WhatsApp aplica sus propias condiciones.'],
    ],
  },
  { id: 'duenos', title: 'Para dueños de empresa', items: [FULL_NOTICE] },
  { id: 'trabajadores', title: 'Para trabajadores', items: [FULL_NOTICE] },
];
