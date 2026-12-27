// Opciones fijas de los formularios (las mismas que acepta el backend) y textos de ayuda comunes.

// Valores que espera el backend (enums MexicoTimeZone y WeekDay).
export const MEXICO_TIME_ZONES = [
  { value: 'America/Mexico_City', label: 'Centro (Ciudad de México)' },
  { value: 'America/Monterrey', label: 'Centro (Monterrey)' },
  { value: 'America/Merida', label: 'Centro (Mérida)' },
  { value: 'America/Matamoros', label: 'Centro (Matamoros)' },
  { value: 'America/Cancun', label: 'Sureste (Cancún)' },
  { value: 'America/Chihuahua', label: 'Centro (Chihuahua)' },
  { value: 'America/Ciudad_Juarez', label: 'Montaña (Ciudad Juárez)' },
  { value: 'America/Ojinaga', label: 'Centro (Ojinaga)' },
  { value: 'America/Mazatlan', label: 'Pacífico (Mazatlán)' },
  { value: 'America/Bahia_Banderas', label: 'Centro (Bahía de Banderas)' },
  { value: 'America/Hermosillo', label: 'Pacífico (Hermosillo)' },
  { value: 'America/Tijuana', label: 'Noroeste (Tijuana)' },
] as const;

export const WEEK_DAY_OPTIONS = [
  { value: 'monday', label: 'Lunes' },
  { value: 'tuesday', label: 'Martes' },
  { value: 'wednesday', label: 'Miércoles' },
  { value: 'thursday', label: 'Jueves' },
  { value: 'friday', label: 'Viernes' },
  { value: 'saturday', label: 'Sábado' },
  { value: 'sunday', label: 'Domingo' },
] as const;

export const PASSWORD_HELP = 'De 8 a 72 caracteres.';
