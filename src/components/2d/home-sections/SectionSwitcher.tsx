"use client";

import { useRef } from "react";

export interface HomeSection {
  id: string;
  label: string;
  path: string;
}

const MONO = { fontFamily: "'JetBrains Mono', monospace" };

export const tabId = (id: string) => `home-tab-${id}`;
export const panelId = (id: string) => `home-panel-${id}`;

/** Picks the Home section: a tab row from sm up, a terminal-prompt <select> below it. */
export function SectionSwitcher({
  sections,
  active,
  onSelect,
}: {
  sections: readonly HomeSection[];
  active: number;
  onSelect: (i: number) => void;
}) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const n = sections.length;
    const next = (active + (e.key === "ArrowLeft" ? -1 : 1) + n) % n;
    onSelect(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <label
        className="flex w-full items-center gap-2 rounded-md border border-(--rp-highlight-med) bg-(--rp-surface) px-3 py-2 text-sm focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-(--rp-iris) sm:hidden"
        style={MONO}
      >
        <span className="text-(--rp-foam)">$</span>
        <span className="text-(--rp-subtle)">cd</span>
        <select
          aria-label="Section"
          value={active}
          onChange={(e) => onSelect(Number(e.target.value))}
          className="flex-1 cursor-pointer appearance-none bg-transparent text-(--rp-iris) outline-none"
        >
          {sections.map((s, i) => (
            <option key={s.id} value={i} className="bg-(--rp-surface) text-(--rp-text)">
              {s.path}
            </option>
          ))}
        </select>
        <span aria-hidden className="text-(--rp-muted)">
          ▾
        </span>
      </label>

      <div
        role="tablist"
        aria-label="Home sections"
        onKeyDown={onKeyDown}
        className="mx-auto hidden w-fit flex-wrap justify-center gap-x-6 gap-y-2 sm:flex lg:gap-x-8"
        style={MONO}
      >
        {sections.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={tabId(s.id)}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={panelId(s.id)}
              tabIndex={selected ? 0 : -1}
              onClick={() => onSelect(i)}
              className={`cursor-pointer whitespace-nowrap rounded text-sm font-bold tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--rp-iris) md:text-base lg:text-xl xl:text-2xl ${
                selected ? "text-(--rp-text)" : "text-(--rp-muted) hover:text-(--rp-text)"
              }`}
            >
              {/* Always laid out so the row doesn't shift when the selection moves. */}
              <span className={`text-(--rp-iris) ${selected ? "" : "invisible"}`}>{"> "}</span>
              {s.label}
            </button>
          );
        })}
      </div>
    </>
  );
}
