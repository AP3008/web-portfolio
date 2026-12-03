"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { openSourceContributions } from "@/components/desk/data/openSource";
import { OpenSourceCarousel } from "@/components/open-source/OpenSourceCarousel";
import { WorkExperience } from "../WorkExperience";
import { ProjectTriangle } from "../ProjectTriangle";
import { SectionSwitcher, panelId, type HomeSection } from "./SectionSwitcher";

const ALL_SECTIONS: HomeSection[] = [
  { id: "work", label: "Work Experience", path: "~/work" },
  { id: "projects", label: "Featured Projects", path: "~/projects" },
  { id: "open-source", label: "Open Source Contributions", path: "~/open-source" },
];

const SECTIONS = ALL_SECTIONS.filter(
  (s) => s.id !== "open-source" || openSourceContributions.length > 0
);

const SLIDE_PX = 24;
const SLIDE_MS = 200;

/** The Section switcher plus all three Home sections; only the selected one is visible. */
const noSubscribe = () => () => {};
const sectionFromUrl = () => {
  const id = new URLSearchParams(window.location.search).get("section");
  return Math.max(0, SECTIONS.findIndex((s) => s.id === id));
};

export function HomeSections() {
  // Server snapshot is Work Experience (keeps /2d static); after hydration a ?section= link applies instantly.
  const fromUrl = useSyncExternalStore(noSubscribe, sectionFromUrl, () => 0);
  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? fromUrl;
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const anim = useRef<Animation | null>(null);

  useEffect(() => () => anim.current?.cancel(), []);

  const select = (next: number) => {
    if (next === active) return;
    const url = new URL(window.location.href);
    url.searchParams.set("section", SECTIONS[next].id);
    window.history.replaceState(null, "", url);

    anim.current?.cancel();
    anim.current = null;
    const el = panels.current[next];
    if (el && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const dx = next > active ? SLIDE_PX : -SLIDE_PX;
      anim.current = el.animate(
        [
          { opacity: 0, transform: `translateX(${dx}px)` },
          { opacity: 1, transform: "none" },
        ],
        { duration: SLIDE_MS, easing: "ease-out" }
      );
    }
    setPicked(next);
  };

  return (
    <section className="flex flex-col items-center gap-8 px-4 py-12 sm:px-8 sm:py-16 md:px-16 lg:px-24">
      <div className="flex w-full max-w-5xl flex-col gap-8">
        <SectionSwitcher sections={SECTIONS} active={active} onSelect={select} />

        {/* overflow-y clip: hidden absolute panels must not add scroll height. */}
        <div className="relative" style={{ overflowY: "clip" }}>
          {SECTIONS.map((s, i) => {
            const shown = i === active;
            return (
              <div
                key={s.id}
                ref={(el) => {
                  panels.current[i] = el;
                }}
                id={panelId(s.id)}
                role="tabpanel"
                aria-label={s.label}
                inert={!shown}
                style={
                  shown
                    ? undefined
                    : {
                        visibility: "hidden",
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        pointerEvents: "none",
                      }
                }
              >
                {s.id === "work" && <WorkExperience />}
                {s.id === "projects" && (
                  <div className="flex flex-col items-center gap-8">
                    <ProjectTriangle />
                    <Link
                      href={ROUTES.TWO_D_PROJECTS}
                      className="text-sm tracking-wider text-(--rp-foam) transition-colors duration-200 hover:text-(--rp-text) sm:text-base"
                    >
                      View all projects →
                    </Link>
                  </div>
                )}
                {s.id === "open-source" && (
                  <div className="mx-auto w-full max-w-xl">
                    <OpenSourceCarousel />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
