"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  slides: readonly ReactNode[];
  prevLabel: string;
  nextLabel: string;
};

export function BugCarousel({ slides, prevLabel, nextLabel }: Props) {
  const [index, setIndex] = useState(0);
  const total = slides.length;

  const goTo = useCallback(
    (i: number) => setIndex(Math.max(0, Math.min(total - 1, i))),
    [total]
  );

  const startXRef = useRef<number | null>(null);
  const indexRef = useRef(index);
  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
      if (e.key === "ArrowRight") setIndex((i) => Math.min(total - 1, i + 1));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [total]);

  const onTouchStart = (e: React.TouchEvent) => {
    startXRef.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = startXRef.current;
    startXRef.current = null;
    if (start === null) return;
    const dx = e.changedTouches[0].clientX - start;
    if (Math.abs(dx) > 50) {
      if (dx < 0) goTo(indexRef.current + 1);
      else goTo(indexRef.current - 1);
    }
  };

  return (
    <div className="relative mt-10">
      <button
        type="button"
        onClick={() => goTo(index - 1)}
        disabled={index === 0}
        aria-label={prevLabel}
        className="absolute top-1/2 -translate-y-1/2 -left-6 md:left-2 w-12 h-12 rounded-full bg-surface border border-edge text-text text-lg z-[5] flex items-center justify-center shadow-card transition-colors hover:bg-accent hover:border-accent disabled:opacity-30 disabled:cursor-not-allowed"
      >
        ‹
      </button>

      <div className="overflow-hidden rounded-xl">
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform"
          style={{ transform: `translateX(-${index * 100}%)` }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {slides.map((slide, i) => (
            <div key={i} className="flex-[0_0_100%] min-w-0">
              {slide}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => goTo(index + 1)}
        disabled={index === total - 1}
        aria-label={nextLabel}
        className="absolute top-1/2 -translate-y-1/2 -right-6 md:right-2 w-12 h-12 rounded-full bg-surface border border-edge text-text text-lg z-[5] flex items-center justify-center shadow-card transition-colors hover:bg-accent hover:border-accent disabled:opacity-30 disabled:cursor-not-allowed"
      >
        ›
      </button>

      <div className="flex justify-center gap-2 mt-6">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-2 rounded-full border-none cursor-pointer p-0 transition-all ${
              i === index ? "bg-accent w-6 rounded" : "bg-edge w-2"
            }`}
          />
        ))}
      </div>

      <div className="text-center mt-3 font-mono text-sm text-text-mute">
        {index + 1} / {total}
      </div>
    </div>
  );
}
