type Props = {
  tag: string;
  title: string;
  subtitle?: string;
};

export function SectionHeading({ tag, title, subtitle }: Props) {
  return (
    <div className="section-head">
      <div className="section-tag">{tag}</div>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
