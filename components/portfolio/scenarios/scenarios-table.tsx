type Row = {
  id: string;
  scenario: string;
  case: string;
  data: string;
  expect: string;
  cat: "count" | "state" | "edge" | "sync" | "multi" | "err";
};

const catStyles: Record<Row["cat"], string> = {
  count: "bg-accent-soft text-accent",
  state: "bg-warn-soft text-warn",
  edge: "bg-accent-2-soft text-accent-2",
  sync: "bg-accent-3-soft text-accent-3",
  multi: "bg-danger-soft text-danger",
  err: "bg-white-softer text-text-dim",
};

const catLabels: Record<Row["cat"], string> = {
  count: "Conteo base",
  state: "Estados",
  edge: "Edge case",
  sync: "Sincronización",
  multi: "Multi-farmacia",
  err: "Errores",
};

type Props = {
  headers: readonly string[];
  rows: readonly Row[];
  title: string;
  metaHappy: string;
  metaPending: string;
};

export function ScenariosTable({ headers, rows, title, metaHappy, metaPending }: Props) {
  return (
    <div className="bg-[linear-gradient(135deg,var(--surface)_0%,var(--bg-2)_100%)] border border-edge rounded-xl overflow-hidden mt-8">
      <div className="bg-[linear-gradient(135deg,var(--surface-2)_0%,var(--surface)_100%)] px-6 py-5 border-b border-edge flex flex-wrap justify-between items-center gap-3">
        <h3 className="text-lg font-bold">{title}</h3>
        <div className="flex gap-4 text-sm text-text-dim">
          <span><strong className="text-text font-mono">{rows.length}</strong> total</span>
          <span><strong className="text-text font-mono">15</strong> {metaHappy}</span>
          <span><strong className="text-text font-mono">5</strong> {metaPending}</span>
        </div>
      </div>
      <div className="overflow-x-auto max-h-[640px] overflow-y-auto">
        <table className="w-full border-collapse text-base min-w-[900px]">
          <thead className="sticky top-0 bg-bg-2 z-[2]">
            <tr>
              {headers.map((h) => (
                <th
                  key={h}
                  className="text-left text-2xs font-semibold text-text-mute uppercase tracking-wider px-3.5 py-3 border-b border-edge whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-edge transition-colors hover:bg-accent-softer last:border-b-0">
                <td className="px-3.5 py-3 text-text align-top leading-[1.5] font-mono font-bold text-accent whitespace-nowrap">{row.id}</td>
                <td className="px-3.5 py-3 text-text align-top leading-[1.5]">{row.scenario}</td>
                <td className="px-3.5 py-3 text-text align-top leading-[1.5]">{row.case}</td>
                <td className="px-3.5 py-3 text-text-dim text-sm align-top leading-[1.5]">{row.data}</td>
                <td className="px-3.5 py-3 text-text-dim text-sm align-top leading-[1.5] border-l-2 border-l-accent-3-strong pl-3.5">{row.expect}</td>
                <td className="px-3.5 py-3 text-text align-top leading-[1.5] whitespace-nowrap">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${catStyles[row.cat]}`}>
                    {catLabels[row.cat]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
