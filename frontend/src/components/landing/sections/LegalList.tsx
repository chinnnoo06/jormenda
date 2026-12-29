/** Temas legales: nombre a la izquierda y explicación a la derecha. */
export function LegalList({ items }: { items: [string, string][] }) {
  return (
    <dl className="border-t border-landing-line">
      {items.map(([title, text]) => (
        <div key={title} className="grid gap-8 border-b border-landing-line py-22 md:py-32 lg:grid-cols-[4fr_7fr] lg:gap-60">
          <dt className="text-[calc(2*var(--landing-rem))]/[1.25] font-semibold md:text-[calc(2.4*var(--landing-rem))]/[1.25]">{title}</dt>
          <dd className="text-[calc(1.7*var(--landing-rem))]/[1.5] text-landing-mute-strong md:text-[calc(2*var(--landing-rem))]/[1.5]">{text}</dd>
        </div>
      ))}
    </dl>
  );
}
