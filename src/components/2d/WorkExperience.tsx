import { WORK_EXPERIENCE } from "@/content/experience";

/** Work entries; the Section switcher on /2d supplies the heading. */
export function WorkExperience() {
  return (
    <div className="flex flex-col gap-4">
      {WORK_EXPERIENCE.map((entry) => (
        <article
          key={`${entry.company}-${entry.dates}`}
          className="rounded-xl border p-4 sm:p-6"
          style={{
            background: "var(--rp-surface)",
            borderColor: "var(--rp-highlight-med)",
          }}
        >
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            {entry.url ? (
              <a
                href={entry.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-bold underline decoration-1 underline-offset-2 hover:decoration-2 sm:text-lg"
                style={{ color: "var(--rp-foam)" }}
              >
                {entry.company}
              </a>
            ) : (
              <span
                className="text-base font-bold sm:text-lg"
                style={{ color: "var(--rp-text)" }}
              >
                {entry.company}
              </span>
            )}
            <span
              className="text-xs tracking-wider sm:text-sm"
              style={{ color: "var(--rp-muted)" }}
            >
              {entry.dates}
            </span>
          </div>
          <p
            className="mt-1 text-sm tracking-wider sm:text-base"
            style={{ color: "var(--rp-iris)" }}
          >
            {entry.role}
          </p>
          <ul
            className="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed sm:text-base"
            style={{ color: "var(--rp-subtle)" }}
          >
            {entry.bullets.map((bullet, i) => (
              <li key={i}>{bullet}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
