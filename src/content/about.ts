import { savify, name, role, subject, university } from "./profile";
import { projects } from "./projects";
import { socialLinks } from "./socials";

const janus = projects.find((project) => project.id === "janus")!;
const BIO_LINKS: Record<string, { label: string; url: string }> = {
  "{western}": university,
  "{savify}": savify,
  "{janus}": { label: janus.title, url: `https://github.com/${janus.repoOwner}/${janus.repoName}` },
  "{genaigenesis}": { label: "GenAIGenesis 2026", url: janus.devpostUrl! },
  "{ignitionhacks}": { label: "Ignition Hacks V7", url: "https://www.ignitionhacks.org/" },
};

export function bioParts(text: string) {
  return text.split(/(\{\w+\})/g).map((part) => {
    if (!/^\{\w+\}$/.test(part)) return part;
    const link = BIO_LINKS[part];
    if (!link) throw new Error(`Unknown biography link: ${part}`);
    return link;
  });
}

export const aboutData = {
  name,
  bio: [
    `Currently studying ${subject} at {western}. Working on a startup made with other students from ${university.short} called {savify}. I love to spend my free time building and learning, with a major focus on Full-Stack Development.`,
    "I love participating and organizing hackathons, one of my more notable projects is {janus} which won 1st in the Google Sustainability AI Hack track at {genaigenesis} as a solo competitor against 1200+ participants with over 200+ submissions. I have also helped organize {ignitionhacks} as a Development & UI/UX Executive, from creating Figma's for the instagram and webpage to implementing them on the website.",
    `Outside of software I enjoy bodybuilding, music and volunteering. But my ultimate goal is to work as a ${role}.`,
  ],
  links: [
    socialLinks.find((link) => link.label === "GitHub")!,
    socialLinks.find((link) => link.label === "LinkedIn")!,
    {
      label: "Email",
      url: "mailto:adam.porbanderwalla@gmail.com",
      iconPath:
        "M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67zM22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z",
      viewBox: "0 0 24 24",
    },
  ],
};
