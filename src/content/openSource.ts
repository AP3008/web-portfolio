export interface ContributedPR {
  url: string;
  title: string;
  /** One sentence on what Adam changed. */
  contribution: string;
}

export interface OpenSourceContribution {
  /** "owner/name" of the upstream repo. */
  repo: string;
  description: string;
  prs: ContributedPR[];
}

/** Builds one contribution and throws (failing the build) on a malformed entry. */
export function openSourceContribution(c: OpenSourceContribution): OpenSourceContribution {
  if (!/^[\w.-]+\/[\w.-]+$/.test(c.repo)) {
    throw new Error(`openSource: repo "${c.repo}" must be "owner/name"`);
  }
  if (c.prs.length === 0) {
    throw new Error(`openSource: ${c.repo} has no PRs`);
  }
  const prPrefix = `https://github.com/${c.repo}/pull/`;
  for (const pr of c.prs) {
    const n = pr.url.startsWith(prPrefix) ? pr.url.slice(prPrefix.length) : "";
    if (!/^\d+$/.test(n)) {
      throw new Error(`openSource: ${pr.url} is not a pull request in ${c.repo}`);
    }
    if (!pr.contribution.trim()) {
      throw new Error(`openSource: ${pr.url} has a blank contribution note`);
    }
  }
  return c;
}

function assertUnique(list: OpenSourceContribution[]): OpenSourceContribution[] {
  const repos = new Set<string>();
  const urls = new Set<string>();
  for (const c of list) {
    if (repos.has(c.repo)) throw new Error(`openSource: ${c.repo} is listed twice`);
    repos.add(c.repo);
    for (const pr of c.prs) {
      if (urls.has(pr.url)) throw new Error(`openSource: ${pr.url} is listed twice`);
      urls.add(pr.url);
    }
  }
  return list;
}

/** Display order: contributions and their PRs show in the order written here. */
export const openSourceContributions: OpenSourceContribution[] = assertUnique([
  openSourceContribution({
    repo: "shuxiachai/academic-commercialization-agent",
    description:
      "AI multi-agent tool that turns research papers into cited commercialization and tech-transfer assessments: TRL, patent landscape, market and risks.",
    prs: [
      {
        url: "https://github.com/shuxiachai/academic-commercialization-agent/pull/590",
        title: "Let Enter confirm input method text in the topic field",
        contribution:
          "Stopped Enter from submitting the form mid-composition, so IME users (Chinese, Japanese, Korean) can confirm their text first.",
      },
	  {
		url: "https://github.com/shuxiachai/academic-commercialization-agent/pull/729",
		title: "Clear passwords from the admin console when its dialogs close",
		contribution: "The admin console now clears both the admin's own password and a reset's temporary password whenever their dialog closes, including on Escape and Cancel, not only when Done is clicked."
	  },
    ],
  },
  ),
  openSourceContribution({
	  repo: "lingdojo/kana-dojo",
	  description: "Aesthetic, minimalist platform for learning Japanese inspired by Duolingo and Monkeytype, built with Next.js and sponsored by Vercel.",
	  prs: [
		{
			url: "https://github.com/lingdojo/kana-dojo/pull/35033",
			title: "feat(content): added new japanese idiom",
			contribution: "Added the Japanese idiom.",
		},
	  ],
  },)
]);
