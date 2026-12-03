"use client";

import { useEffect, useRef, useState } from "react";
import { openSourceContributions } from "@/components/desk/data/openSource";
import { OpenSourceSlide } from "./OpenSourceSlide";
import { OpenSourceCarouselControls } from "./OpenSourceCarouselControls";

/** Matches the track's gap-3. */
const SLIDE_GAP_PX = 12;

const labels = openSourceContributions.map((c) => c.repo);

/**
 * Swipeable carousel of open-source contributions, one terminal-window slide each.
 * Reads `var(--rp-*)`, so it must sit under an element that sets them (see `rosePineCssVars`).
 * Callers hide their whole section (heading included) when `openSourceContributions` is empty.
 */
export function OpenSourceCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  // Slide a smooth scroll is heading to, so quick repeat clicks step from it, not the stale index.
  const target = useRef<number | null>(null);
  const [stars, setStars] = useState<Record<string, number | null>>({});

  useEffect(() => {
    fetch("/api/github-stars")
      .then((res) => res.json())
      .then((data) => setStars(data.stars ?? {}))
      .catch(() => {});
  }, []);

  const count = openSourceContributions.length;

  const stride = () => {
    const first = track.current?.children[0] as HTMLElement | undefined;
    return first ? first.offsetWidth + SLIDE_GAP_PX : 0;
  };

  const goTo = (i: number) => {
    target.current = i;
    track.current?.scrollTo({ left: i * stride(), behavior: "smooth" });
  };

  const step = (dir: -1 | 1) => goTo(((target.current ?? index) + dir + count) % count);

  const onScroll = () => {
    const s = stride();
    const t = track.current;
    if (!s || !t) return;
    setIndex(Math.min(count - 1, Math.round(t.scrollLeft / s)));
    // On mobile the last (88%-wide) slide can't scroll to its own offset, so "arrived" there means the end.
    const atEnd = t.scrollLeft >= t.scrollWidth - t.clientWidth - 2;
    const arrived =
      target.current !== null &&
      (Math.abs(t.scrollLeft - target.current * s) < 2 || (atEnd && target.current === count - 1));
    if (arrived) {
      target.current = null;
    }
  };

  // ← → while the carousel has focus (click into it or tab to a control).
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    if (e.repeat) return;
    step(e.key === "ArrowLeft" ? -1 : 1);
  };

  return (
    <div
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className="flex w-full flex-col gap-3 outline-none"
      style={{ fontFamily: "'JetBrains Mono', monospace" }}
    >
      <div
        ref={track}
        onScroll={onScroll}
        onTouchStart={() => (target.current = null)}
        onWheel={() => (target.current = null)}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto text-xs sm:text-sm"
        style={{ scrollbarWidth: "none" }}
      >
        {openSourceContributions.map((c) => (
          <OpenSourceSlide key={c.repo} contribution={c} stars={stars[c.repo]} peek={count > 1} />
        ))}
      </div>
      {count > 1 && (
        <OpenSourceCarouselControls
          labels={labels}
          index={index}
          onSelect={goTo}
          onStep={step}
        />
      )}
    </div>
  );
}
