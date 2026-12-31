// Un tramo de un texto con wipe: `brand` lo pinta en rojo e `image` agrega una imagen al final del tramo.
export type TWipePart = { text: string; brand?: boolean; image?: 'sello' | 'estado' };
