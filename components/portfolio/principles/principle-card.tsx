type Props = {
  icon: string;
  title: string;
  desc: string;
};

export function PrincipleCard({ icon, title, desc }: Props) {
  return (
    <div className="surface-card p-7">
      <div className="w-11 h-11 rounded-sm bg-[linear-gradient(135deg,var(--accent-soft),var(--accent2-soft))] border border-accent-line flex items-center justify-center text-[22px] mb-[18px]">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-text-dim text-md leading-[1.6]">{desc}</p>
    </div>
  );
}
