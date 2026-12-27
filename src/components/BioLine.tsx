import { BIO_LINKS } from "@/content/about";

export function BioLine({ text, color = "var(--rp-foam)" }: { text: string; color?: string }) {
  const parts = text.split(/(\{\w+\})/g);

  return (
    <>
      {parts.map((part, i) => {
        const link = BIO_LINKS[part];
        if (link) {
          return (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-1 underline-offset-2 hover:decoration-2"
              style={{ color }}
            >
              {link.label}
            </a>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
