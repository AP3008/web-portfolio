"use client";

import { useEffect, useRef, useState } from "react";

const FLASH_MS = 180;

const FOCUS_RING =
  "outline-none focus-visible:ring-2 focus-visible:ring-[var(--rp-iris)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--rp-base)]";

const UNDERLINE =
  "absolute inset-x-1.5 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-200 group-hover:scale-x-100";

type Direction = "prev" | "next";

/** `‹ prev` [■□□] `next ›`, terminal-text carousel controls. */
export function OpenSourceCarouselControls({
  labels,
  index,
  onSelect,
  onStep,
}: {
  /** One label per slide, for the block buttons' aria-labels. */
  labels: string[];
  index: number;
  onSelect: (i: number) => void;
  onStep: (dir: -1 | 1) => void;
}) {
  const [flash, setFlash] = useState<Direction | null>(null);
  const flashTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(flashTimer.current), []);

  const step = (dir: Direction) => {
    setFlash(dir);
    clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(null), FLASH_MS);
    onStep(dir === "prev" ? -1 : 1);
  };

  const stepClass = (dir: Direction) =>
    `group relative px-1.5 py-0.5 text-[var(--rp-foam)] transition-colors duration-150 hover:text-[var(--rp-iris)] ${FOCUS_RING} ${
      flash === dir ? "bg-[var(--rp-iris)] text-[var(--rp-base)]!" : ""
    }`;

  return (
    <div className="flex items-center justify-between px-1 text-xs sm:text-sm">
      <button
        type="button"
        onClick={() => step("prev")}
        aria-label="Previous contribution"
        className={stepClass("prev")}
      >
        ‹ prev
        <span className={UNDERLINE} />
      </button>
      <div className="flex items-center text-[var(--rp-muted)]">
        [
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Show ${label}`}
            aria-current={i === index}
            className={`px-0.5 transition-transform duration-150 hover:-translate-y-0.5 hover:text-[var(--rp-iris)] active:scale-75 ${FOCUS_RING} ${
              i === index ? "text-[var(--rp-iris)]" : ""
            }`}
          >
            {i === index ? "■" : "□"}
          </button>
        ))}
        ]
      </div>
      <button
        type="button"
        onClick={() => step("next")}
        aria-label="Next contribution"
        className={stepClass("next")}
      >
        next ›
        <span className={UNDERLINE} />
      </button>
    </div>
  );
}
