"use client";

import { useEffect, useRef, useState } from "react";
import type {
  ContributedPR,
  OpenSourceContribution,
} from "@/components/desk/data/openSource";

/** More contributed PRs than this scroll inside a capped box. */
const VISIBLE_PRS = 3;

const prNumber = (url: string) => "#" + url.split("/").pop();

function PRRow({ pr }: { pr: ContributedPR }) {
  return (
    <div className="flex flex-col gap-0.5">
      <a
        href={pr.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[var(--rp-text)] hover:underline"
      >
        <span className="text-[var(--rp-iris)]">✓ merged {prNumber(pr.url)}</span>{" "}
        {pr.title}
      </a>
      <span className="pl-4 text-[var(--rp-subtle)]">└ {pr.contribution}</span>
    </div>
  );
}

function PRList({ prs }: { prs: ContributedPR[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [atEnd, setAtEnd] = useState(false);
  const scrolls = prs.length > VISIBLE_PRS;

  const checkEnd = () => {
    const b = box.current;
    if (b) setAtEnd(b.scrollTop + b.clientHeight >= b.scrollHeight - 4);
  };

  // Re-check on resize: short PRs on a wide slide may not overflow at all.
  useEffect(() => {
    const b = box.current;
    if (!scrolls || !b) return;
    const observer = new ResizeObserver(checkEnd);
    observer.observe(b);
    return () => observer.disconnect();
  }, [scrolls]);

  return (
    <div className="relative">
      <div
        ref={box}
        onScroll={scrolls ? checkEnd : undefined}
        className={`flex flex-col gap-3 ${scrolls ? "max-h-52 overflow-y-auto pr-2" : ""}`}
        style={{ scrollbarWidth: "thin" }}
      >
        {prs.map((pr) => (
          <PRRow key={pr.url} pr={pr} />
        ))}
      </div>
      {scrolls && !atEnd && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-12 items-end justify-end bg-linear-to-t from-[var(--rp-base)] to-transparent">
          <span className="text-[var(--rp-muted)]">↓ {prs.length} merged, scroll</span>
        </div>
      )}
    </div>
  );
}

/** One open-source contribution, drawn as a terminal window. */
export function OpenSourceSlide({
  contribution: c,
  stars,
  peek,
}: {
  contribution: OpenSourceContribution;
  stars: number | null | undefined;
  /** Narrow to 88% on mobile so the next slide peeks in. Off when there's no next slide. */
  peek: boolean;
}) {
  return (
    <div className={`${peek ? "w-[88%] sm:w-full" : "w-full"} shrink-0 snap-start overflow-hidden rounded-lg border border-[var(--rp-highlight-med)] bg-[var(--rp-base)]`}>
      <div className="flex items-center justify-between gap-3 border-b border-[var(--rp-highlight-med)] bg-[var(--rp-overlay)] px-3 py-2">
        <a
          href={`https://github.com/${c.repo}`}
          target="_blank"
          rel="noopener noreferrer"
          className="min-w-0 break-all text-[var(--rp-foam)] hover:underline"
        >
          ~/{c.repo}
        </a>
        {stars != null && (
          <span className="flex shrink-0 items-baseline gap-1.5 leading-none">
            <span className="text-sm font-bold text-[var(--rp-gold)] sm:text-base">
              ★ {stars.toLocaleString()}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[var(--rp-muted)]">
              stars
            </span>
          </span>
        )}
      </div>
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <p className="text-[var(--rp-muted)]"># {c.description}</p>
        <p className="text-[var(--rp-text)]">
          <span className="text-[var(--rp-love)]">$</span> gh pr list --author AP3008
          --state merged
          {c.prs.length > 1 && (
            <span className="text-[var(--rp-muted)]">{"  "}# {c.prs.length}</span>
          )}
        </p>
        <PRList prs={c.prs} />
      </div>
    </div>
  );
}
