import { aboutData, bioParts } from "@/content/about";
import { WORK_EXPERIENCE } from "@/content/experience";
import { directory } from "@/content/navigation";
import { openSourceContributions } from "@/content/openSource";
import { deskDescription, name, site, summary } from "@/content/profile";
import { projects } from "@/content/projects";
import { socialLinks } from "@/content/socials";
import { ROUTES } from "./constants";

function link({ label, url }: { label: string; url: string }) {
  return `[${label}](${url})`;
}

const index = directory.map(({ label, path }) => `- ${link({ label, url: site + path })}`).join("\n");
const bio = aboutData.bio.map((text) =>
  bioParts(text).map((part) => typeof part === "string" ? part : link(part)).join("")
);
const about = ["## About me", ...bio, aboutData.links.map(link).join(" · ")].join("\n\n");

const work = ["## Work experience", ...WORK_EXPERIENCE.map((entry) => [
  `### ${entry.company} — ${entry.role}`,
  entry.dates,
  entry.url,
  ...entry.bullets.map((text) => `- ${text}`),
].filter(Boolean).join("\n"))].join("\n\n");

const projectList = [
  "## Personal projects",
  ...projects.map((p) => [
    `### ${p.title}`,
    p.subtitle,
    p.award,
    [p.quote, p.description].filter(Boolean).join(" "),
    p.techStack.join(", "),
    `[GitHub](https://github.com/${p.repoOwner}/${p.repoName})`,
    p.devpostUrl && `[Devpost](${p.devpostUrl})`,
  ].filter(Boolean).join("\n\n")),
  ...(openSourceContributions.length ? ["## Open-source contributions"] : []),
  ...openSourceContributions.map((c) => [
    `### [${c.repo}](https://github.com/${c.repo})`,
    c.description,
    ...c.prs.map((pr) => `- [${pr.title}](${pr.url}) — ${pr.contribution}`),
  ].join("\n\n")),
].join("\n\n");

const socials = ["## Socials", ...socialLinks.map(link)].join("\n\n");
const intro = `# ${name}\n\n${summary}`;
export const markdown: Record<string, string> = {
  [ROUTES.HOME]: [intro, index].join("\n\n"),
  [ROUTES.THREE_D]: [intro, deskDescription, index].join("\n\n"),
  [ROUTES.TWO_D]: [intro, work, index].join("\n\n"),
  [ROUTES.TWO_D_ABOUT]: [intro, about].join("\n\n"),
  [ROUTES.TWO_D_PROJECTS]: [intro, projectList].join("\n\n"),
  [ROUTES.TWO_D_SOCIALS]: [intro, socials].join("\n\n"),
};

export const fullPortfolio = [intro, about, work, projectList, socials, index].join("\n\n");
