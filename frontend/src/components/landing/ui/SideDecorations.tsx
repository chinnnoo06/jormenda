/** Cuatro bloques de marca pegados al borde izquierdo (solo escritorio). */
export function SideDecorations() {
  return (
    <div aria-hidden="true" className="absolute top-0 left-0 flex flex-col max-md:hidden">
      {['opacity-100', 'opacity-80', 'opacity-40', 'opacity-10'].map((o) => (
        <span key={o} className={`block h-125 w-30 bg-landing-brand ${o}`} />
      ))}
    </div>
  );
}
