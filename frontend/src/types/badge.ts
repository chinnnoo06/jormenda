// Tono visual de un Badge. Lo usan varios componentes y los datos de ejemplo.
export type TBadgeTone = 'active' | 'alert' | 'muted' | 'primary';

// Texto y tono de un estado, para mostrarlo en un Badge.
export type TBadgeLabel = { label: string; tone: TBadgeTone };
