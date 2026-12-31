const OPACITY = ['opacity-100', 'opacity-80', 'opacity-40', 'opacity-10'];

// Cuatro bloques de marca pegados al borde izquierdo de la pantalla (solo escritorio). Miden `w-4` para dejar aire al
// contenido, que empieza a los 32 px del borde (`lg:px-8`).
export const SideDecorations = () => (
  <div aria-hidden="true" className="absolute top-0 left-0 flex flex-col max-lg:hidden">
    {OPACITY.map((o) => (
      <span key={o} className={`block h-32 w-4 bg-brand ${o}`} />
    ))}
  </div>
);
