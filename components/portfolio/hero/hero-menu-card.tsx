type Props = {
  icon: string;
  count: string;
  title: string;
  desc: string;
  cta: string;
  href: string;
};

export function HeroMenuCard({ icon, count, title, desc, cta, href }: Props) {
  return (
    <a href={href} className="menu-card group">
      <span className="absolute top-5 right-5 font-mono text-2xs text-accent-3 bg-accent-3-soft px-2.5 py-1 rounded-full border border-accent-3-line">
        {count}
      </span>
      <div className="ico">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
      <div className="go group-hover:gap-2.5 transition-all">
        {cta} <span aria-hidden>→</span>
      </div>
    </a>
  );
}
