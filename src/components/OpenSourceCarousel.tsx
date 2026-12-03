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
 */
export function OpenSourceCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [stars, setStars] = useState<Record<string, number | null>>({});

  useEffect(() => {
    fetch("/api/github-stars")
      .then((res) => res.json())
      .then((data) => setStars(data.stars ?? {}))
      .catch(() => {});
  }, []);

  const count = openSourceContributions.length;
  if (count === 0) return null;

  const stride = () => {
    const first = track.current?.children[0] as HTMLElement | undefined;
    return first ? first.offsetWidth + SLIDE_GAP_PX : 0;
  };

  const goTo = (i: number) => {
    track.current?.scrollTo({ left: i * stride(), behavior: "smooth" });
  };

  const step = (dir: -1 | 1) => goTo((index + dir + count) % count);

  const onScroll = () => {
    const s = stride();
    if (s && track.current) {
      setIndex(Math.min(count - 1, Math.round(track.current.scrollLeft / s)));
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
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto text-xs sm:text-sm"
        style={{ scrollbarWidth: "none" }}
      >
        {openSourceContributions.map((c) => (
          <OpenSourceSlide key={c.repo} contribution={c} stars={stars[c.repo]} />
        ))}
      </div>
      <OpenSourceCarouselControls
        labels={labels}
        index={index}
        onSelect={goTo}
        onStep={step}
      />
    </div>
  );
}
