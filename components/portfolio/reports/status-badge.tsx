type Props = {
  variant: "ok" | "warn" | "danger" | "neutral";
  children: React.ReactNode;
};

const styles: Record<Props["variant"], string> = {
  ok: "bg-[rgba(0,167,111,0.12)] text-[#00a76f]",
  warn: "bg-[rgba(255,181,71,0.15)] text-[#b8761f]",
  danger: "bg-[rgba(217,45,32,0.12)] text-[#d92d20]",
  neutral: "bg-[#f1f4fb] text-[#6b7390]",
};

export function StatusBadge({ variant, children }: Props) {
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${styles[variant]}`}>
      {children}
    </span>
  );
}
