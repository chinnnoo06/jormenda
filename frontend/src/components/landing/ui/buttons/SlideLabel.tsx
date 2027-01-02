type TSlideLabelProps = { children: string };

// El texto de un botón de la landing: en hover (y con el foco) se desliza hacia arriba y entra una copia igual.
// La copia es CSS: ni el HTML ni los lectores de pantalla la repiten.
export const SlideLabel = ({ children }: TSlideLabelProps) => (
  <span className="inline-flex h-[1.25em] items-start overflow-hidden">
    <span
      data-label={children}
      className="flex flex-col items-center transition-transform duration-300 group-hover/btn:-translate-y-1/2 group-focus-visible/btn:-translate-y-1/2 after:flex after:h-[1.25em] after:shrink-0 after:items-center after:content-[attr(data-label)/'']"
    >
      <span className="flex h-[1.25em] shrink-0 items-center transition-opacity duration-300 group-hover/btn:opacity-0 group-focus-visible/btn:opacity-0">{children}</span>
    </span>
  </span>
);
