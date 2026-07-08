type Props = { items: readonly string[] };

export function CriteriaList({ items }: Props) {
  return (
    <ul className="list-none p-0 columns-1 lg:columns-2 gap-6 [column-fill:_balance]">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 mb-2 break-inside-avoid text-md text-text-dim"
        >
          <span className="text-ok font-bold flex-shrink-0 mt-0.5">✓</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
