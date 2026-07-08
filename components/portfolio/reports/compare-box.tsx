type Props = {
  variant: "expected" | "actual";
  label: string;
  children: React.ReactNode;
};

const styles: Record<Props["variant"], { box: string; label: string }> = {
  expected: {
    box: "border-accent-3-line",
    label: "text-ok",
  },
  actual: {
    box: "border-danger-line",
    label: "text-danger",
  },
};

export function CompareBox({ variant, label, children }: Props) {
  const s = styles[variant];
  return (
    <div className={`p-3.5 rounded-xs border bg-bg-2 ${s.box}`}>
      <div className={`text-2xs font-semibold tracking-wider mb-1.5 flex items-center gap-1.5 ${s.label}`}>
        {label}
      </div>
      <p className="text-base text-text">{children}</p>
    </div>
  );
}
