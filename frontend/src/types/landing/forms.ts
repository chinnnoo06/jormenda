/** Regla por campo: devuelve el mensaje de error o `false`. */
export type TFormRules = Record<string, (value: string) => string | false>;

export type TLeadFormKind = 'demo' | 'prueba' | 'asesoria';
