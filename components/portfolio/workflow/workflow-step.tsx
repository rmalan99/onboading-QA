type Props = {
  num: string;
  title: string;
  desc: string;
  arrow: "right" | "down" | "none";
};

export function WorkflowStep({ num, title, desc, arrow }: Props) {
  return (
    <div
      className={`relative bg-surface border border-edge rounded-sm px-5 py-[22px] text-left ${
        arrow === "right"
          ? "after:content-['→'] after:absolute after:right-[-14px] after:top-1/2 after:-translate-y-1/2 after:text-accent after:text-lg after:z-[2] after:bg-bg after:w-4 after:text-center"
          : ""
      } ${
        arrow === "down"
          ? "after:content-['↓'] after:absolute after:right-1/2 after:top-auto after:bottom-[-22px] after:translate-x-1/2 after:text-accent after:text-lg after:z-[2] after:bg-bg after:w-4 after:text-center"
          : ""
      }`}
    >
      <div className="font-mono text-2xs text-accent mb-2 tracking-wider">{num}</div>
      <h4 className="text-md font-semibold mb-1.5">{title}</h4>
      <p className="text-base text-text-dim leading-[1.5]">{desc}</p>
    </div>
  );
}
