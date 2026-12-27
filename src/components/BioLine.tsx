import { bioParts } from "@/content/about";

export function BioLine({ text, color = "var(--rp-foam)" }: { text: string; color?: string }) {
  return (
    <>
      {bioParts(text).map((part, i) => {
        if (typeof part !== "string") {
          return (
            <a
              key={i}
              href={part.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-1 underline-offset-2 hover:decoration-2"
              style={{ color }}
            >
              {part.label}
            </a>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
