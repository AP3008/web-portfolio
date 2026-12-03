import { NextResponse } from "next/server";
import { unstable_cache } from "next/cache";
import { openSourceContributions } from "@/components/desk/data/openSource";

export const revalidate = 3600;

function getStars(repo: string): Promise<number> {
  return unstable_cache(
    async () => {
      const res = await fetch(`https://api.github.com/repos/${repo}`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      // Throw so a failed refresh keeps the last good count instead of caching the error.
      if (!res.ok) throw new Error(`GitHub ${res.status} for ${repo}`);
      const data: { stargazers_count: number } = await res.json();
      return data.stargazers_count;
    },
    ["github-stars", repo],
    { revalidate: 3600 }
  )();
}

export async function GET() {
  const repos = openSourceContributions.map((c) => c.repo);
  const counts = await Promise.all(repos.map((repo) => getStars(repo).catch(() => null)));
  const stars: Record<string, number | null> = Object.fromEntries(
    repos.map((repo, i) => [repo, counts[i]])
  );
  return NextResponse.json({ stars });
}
