type Props = {
  dot: "count" | "state" | "edge" | "sync" | "multi" | "err";
  name: string;
  count: string;
  desc: string;
  cps: string;
};

const dotColors: Record<Props["dot"], string> = {
  count: "bg-accent",
  state: "bg-warn",
  edge: "bg-accent-2",
  sync: "bg-accent-3",
  multi: "bg-danger",
  err: "bg-text-dim",
};

export function ScenarioItem({ dot, name, count, desc, cps }: Props) {
  return (
    <div className="bg-bg-2 border border-edge rounded-sm p-4 transition-all hover:border-accent hover:-translate-y-0.5">
      <div className="flex justify-between items-center mb-2">
        <div className="font-semibold text-md text-text flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${dotColors[dot]}`} />
          {name}
        </div>
        <span className="font-mono text-sm text-text-dim bg-white-soft px-2 py-0.5 rounded">
          {count}
        </span>
      </div>
      <div className="text-base text-text-dim leading-[1.5]">{desc}</div>
      <div className="mt-2.5 pt-2.5 border-t border-dashed border-edge font-mono text-2xs text-text-mute tracking-wide">
        {cps}
      </div>
    </div>
  );
}
