import { ScenarioItem } from "./scenario-item";

type Group = {
  dot: "count" | "state" | "edge" | "sync" | "multi" | "err";
  name: string;
  count: string;
  desc: string;
  cps: string;
};

type Props = {
  title: string;
  meta: string;
  groups: readonly Group[];
};

export function ScenarioMap({ title, meta, groups }: Props) {
  return (
    <div className="surface-card p-7 mt-8 rounded-xl">
      <div className="flex justify-between items-center flex-wrap gap-3 pb-[18px] border-b border-edge mb-5">
        <h3 className="text-lg font-bold">{title}</h3>
        <span className="font-mono text-base text-accent-3 bg-accent-3-soft px-3.5 py-1.5 rounded-full border border-accent-3-line">
          {meta}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {groups.map((g) => (
          <ScenarioItem key={g.name} {...g} />
        ))}
      </div>
    </div>
  );
}
