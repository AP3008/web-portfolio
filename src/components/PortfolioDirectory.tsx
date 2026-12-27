import { directory } from "@/content/navigation";
import { deskDescription, name, summary } from "@/content/profile";

export function PortfolioDirectory({ desk = false }: { desk?: boolean }) {
  return (
    <main className="mx-auto max-w-xl space-y-5 p-8 [@media(scripting:enabled)]:sr-only">
      <h1 className="text-2xl">{name}</h1>
      <p>{summary}</p>
      {desk && <p>{deskDescription}</p>}
      <nav aria-label="Portfolio">
        <ul>
          {directory.map(({ path, label }) => (
            <li key={path}><a className="underline" href={path}>{label}</a></li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
