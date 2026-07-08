type Props = {
  letters: readonly string[];
  names: readonly string[];
};

export function AnatomyStrip({ letters, names }: Props) {
  return (
    <div className="flex bg-bg-2 border border-edge rounded-xs p-1 mb-[18px] gap-0.5 overflow-x-auto">
      {letters.map((letter, i) => (
        <div
          key={letter}
          className="flex-1 min-w-[100px] px-2.5 py-2 rounded-md text-left relative hover:bg-accent-soft transition-colors"
        >
          <span className="font-mono text-2xs font-bold text-accent bg-accent-soft px-1.5 py-px rounded-sm mr-1.5 inline-block">
            {letter}
          </span>
          <span className="text-xs font-semibold text-text">{names[i]}</span>
          {i < letters.length - 1 && (
            <span
              aria-hidden
              className="absolute right-0.5 top-1/2 w-[5px] h-[5px] border-t border-r border-edge -translate-y-1/2 rotate-45"
            />
          )}
        </div>
      ))}
    </div>
  );
}
