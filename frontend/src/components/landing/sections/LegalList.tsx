/** Temas legales: nombre a la izquierda y explicación a la derecha. */
export function LegalList({ items }: { items: [string, string][] }) {
  return (
    <dl className="border-t border-line">
      {items.map(([title, text]) => (
        <div key={title} className="grid gap-2 border-b border-line py-5.5 md:py-8 lg:grid-cols-[4fr_7fr] lg:gap-15">
          <dt className="text-[20px]/[1.25] font-semibold md:text-[24px]/[1.25]">{title}</dt>
          <dd className="text-[17px]/[1.5] text-secondary md:text-[20px]/[1.5]">{text}</dd>
        </div>
      ))}
    </dl>
  );
}
