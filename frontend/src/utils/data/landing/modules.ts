import type { TModuleTab } from '@/types/landing/modules';

export const MODULE_TABS: TModuleTab[] = [
  {
    id: 'registro',
    label: 'Registro',
    heading: 'Funciones: registro',
    cards: [
      { title: 'Un botón y listo.', text: 'Tu gente ve la hora actual y toca el botón. La entrada queda registrada en ese momento, sin formatos ni hojas que firmar después.', ratio: [730, 822], art: 'clock' },
      { title: 'La jornada completa.', text: 'Entrada, pausas y salida en la misma pantalla. Cada persona ve lo que lleva registrado y lo que le falta.', ratio: [730, 832], art: 'day' },
      { title: 'Primero, el acuerdo.', text: 'Al activar su cuenta, el trabajador lee cómo se registra su jornada y lo acepta. Queda la fecha y la versión.', ratio: [730, 832], art: 'deal' },
      { title: 'Donde empieza su día.', text: 'En el patio, en el andén o en la terminal del cliente. Entra con el usuario que le da su patrón, desde el navegador del celular; no necesita correo ni instalar un aparato.', ratio: [1270, 826], photo: 'conductor', alt: 'Conductor al volante de su unidad' },
    ],
  },
  {
    id: 'jornadas',
    label: 'Jornadas',
    heading: 'Funciones: jornadas',
    cards: [
      { title: 'La semana de un vistazo.', text: 'Las horas de cada persona, día por día. Lo que se sale de lo normal resalta sin que tengas que buscarlo.', ratio: [730, 822], art: 'week' },
      { title: 'Las horas se suman solas.', text: 'Compara lo trabajado con el límite semanal, que baja de 48 a 40 horas entre 2026 y 2030.', ratio: [730, 832], art: 'hours' },
      { title: 'Horas extra a la vista.', text: 'Sabes cuántas lleva cada quien antes de que termine la semana, no cuando ya toca pagar. En 2026 y 2027 el tope es de 9 horas por semana (reforma a la LFT, DOF, 1 de mayo de 2026).', ratio: [980, 832], art: 'extra' },
      { title: 'Menos tiempo en hojas de cálculo.', text: 'Las jornadas llegan ordenadas desde donde ocurren. Dejas de juntar listas, fotos y mensajes para saber quién entró y a qué hora.', ratio: [1270, 826], photo: 'oficina-dos', alt: 'Dos personas revisando una computadora portátil' },
    ],
  },
  {
    id: 'correcciones',
    label: 'Correcciones',
    heading: 'Funciones: correcciones',
    cards: [
      { title: 'Corrige sin borrar.', text: 'Cambias la hora y anotas el motivo. La original se queda a la vista, junto a la nueva.', ratio: [730, 822], art: 'correction' },
      { title: 'La otra parte responde.', text: 'El trabajador recibe el cambio y lo acepta o lo impugna. Si no está de acuerdo, esa marca no se puede esconder.', ratio: [730, 832], art: 'team' },
      { title: 'Todo queda escrito.', text: 'La bitácora suma cada movimiento: quién, qué y cuándo. Nada se sobrescribe.', ratio: [980, 832], art: 'log' },
      { title: 'Los dos ven lo mismo.', text: 'El trabajador consulta las mismas horas que tú. Cuando hay una duda, se aclara esa semana y no meses después.', ratio: [1270, 826], photo: 'celular-pareja', alt: 'Dos personas revisando juntas un celular' },
    ],
  },
  {
    id: 'reportes',
    label: 'Reportes',
    heading: 'Funciones: reportes',
    cards: [
      { title: 'Listo para entregar.', text: 'El registro ordenado por persona y por fecha, con tu empresa identificada.', ratio: [730, 822], art: 'report' },
      { title: 'Todo en su lugar.', text: 'Jornadas, correcciones y acuerdos juntos. No hay que armar un expediente cuando alguien lo pide.', ratio: [730, 832], art: 'folder' },
      { title: 'Con las correcciones visibles.', text: 'Cada hora ajustada lleva su marca. Quien revisa el reporte no tiene que adivinar.', ratio: [980, 832], art: 'marked' },
      { title: 'Sin carpetas ni firmas atrasadas.', text: 'Si la autoridad te pide el registro de jornada, ya está hecho. No hay que reconstruir semanas de memoria.', ratio: [1270, 826], photo: 'tabla-registro', alt: 'Trabajador con chaleco llenando un registro en papel' },
    ],
  },
];
