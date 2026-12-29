export type TResource = {
  href: string;
  /** Cifra o palabra grande de la tarjeta. */
  mark: string;
  title: string;
  text: string;
  kind: 'Calculadora' | 'Guía' | 'Formato';
  tone: 'brand' | 'ink' | 'pink';
};
