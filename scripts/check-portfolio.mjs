import assert from "node:assert/strict";
import { projects } from "../src/content/projects.ts";
import { socialLinks } from "../src/content/socials.ts";
import { openSourceContributions } from "../src/content/openSource.ts";
import { name, site, summary } from "../src/content/profile.ts";

const origin = process.env.PORTFOLIO_URL || "http://127.0.0.1:3100";
const paths = ["/", "/2d", "/2d/about", "/2d/projects", "/2d/socials", "/3d"];
async function read(path, type, accept = type) {
  const response = await fetch(origin + path, { headers: { accept } });
  assert.equal(response.status, 200, path);
  assert.ok(response.headers.get("content-type")?.startsWith(type), path + " expected " + type);
  return response.text();
}

function contains(text, value) {
  assert.ok(text?.includes(value), "Missing " + value);
}

// Ignore framework payloads and structured data when checking the readable HTML.
function textOf(html) {
  return html.replace(/<[^>]+>/g, "").replaceAll("&quot;", '"').replaceAll("&#x27;", "'")
    .replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
}

const index = await read("/llms.txt", "text/plain");
const full = await read("/llms-full.txt", "text/plain");
const sitemap = await read("/sitemap.xml", "application/xml");
const robots = await read("/robots.txt", "text/plain");
contains(robots, "User-Agent: *");
contains(robots, "Allow: /");
contains(robots, site + "/sitemap.xml");

const html = {};
const docs = {};
const schemas = {};
for (const path of paths) {
  docs[path] = await read(path, "text/markdown");
  const page = await read(path, "text/html");
  html[path] = page.split("<body")[1].replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
  schemas[path] = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]));
  contains(docs[path], name);
  contains(html[path], "<a ");
  contains(sitemap, `<loc>${site}${path}</loc>`);
  if (path !== "/") {
    contains(html["/"], `href="${path}"`);
    contains(index, site + path);
  }
}
contains(textOf(html["/"]), summary);
contains(textOf(html["/3d"]), name);
assert.equal(docs["/"], index);
await read("/", "text/html", "text/markdown;q=0, text/html");
await read("/", "text/html", "*/*");

for (const path of ["/2d", "/2d/about"]) {
  const entries = path === "/2d"
    ? html[path].match(/<article\b[^>]*>[\s\S]*?<\/article>/g)
    : html[path].match(/<p\b[^>]*>[\s\S]*?<\/p>/g);
  assert.ok(entries?.length, "Missing work history or biography");
  for (const entry of entries) {
    const lines = path === "/2d" ? entry.match(/<(li|p|a|span)\b[^>]*>[\s\S]*?<\/\1>/g) : [entry];
    for (const line of lines) {
      for (const doc of [docs[path], full]) {
        contains(doc.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"), textOf(line));
      }
    }
  }
}

const projectPath = "/2d/projects";
const cards = html[projectPath].match(/<article\b[^>]*>[\s\S]*?<\/article>/g) ?? [];
assert.equal(cards.length, projects.length);
const sections = [docs[projectPath], full].map((doc) =>
  doc.split("## Personal projects")[1].split("## Open-source contributions")[0].split("\n### ").slice(1)
);
for (const list of sections) assert.equal(list.length, projects.length);
for (const [i, p] of projects.entries()) {
  const links = [`https://github.com/${p.repoOwner}/${p.repoName}`, p.devpostUrl].filter(Boolean);
  const card = cards[i];
  for (const url of links) contains(card, `href="${url.replaceAll("&", "&amp;")}"`);
  const item = schemas[projectPath][0].itemListElement[i].item;
  assert.equal(item.name, p.title);
  assert.equal(item.codeRepository, links[0]);
  assert.equal(item.url, p.devpostUrl);
  const description = [p.quote, p.description].filter(Boolean).join(" ");
  assert.equal(item.description, description);
  assert.equal(textOf(card.match(/<p\b[^>]*>[\s\S]*?<\/p>/g).at(-1)), description);
  for (const section of sections) assert.ok(section[i].split("\n\n").includes(description), p.title);
  for (const value of [p.title, p.quote, p.description, p.subtitle, p.award, ...p.techStack].filter(Boolean)) {
    contains(textOf(card), value);
    for (const section of sections) contains(section[i], value);
  }
  for (const section of sections) for (const url of links) contains(section[i], `](${url})`);
}

for (const c of openSourceContributions) {
  for (const value of [c.repo, c.description, ...c.prs.flatMap((pr) => [pr.title, pr.contribution])]) {
    contains(textOf(html[projectPath]), value);
    contains(docs[projectPath], value);
    contains(full, value);
  }
  for (const url of [`https://github.com/${c.repo}`, ...c.prs.map((pr) => pr.url)]) {
    contains(html[projectPath], `href="${url}"`);
    contains(docs[projectPath], url);
    contains(full, url);
  }
}
for (const { url } of socialLinks) {
  contains(html["/2d/socials"], `href="${url}"`);
  contains(docs["/2d/socials"], url);
  contains(full, url);
}
assert.equal(schemas["/"][0]?.name, name);
assert.equal(schemas[projectPath][0]?.itemListElement.length, projects.length);
console.log(`Verified ${paths.length} routes, ${projects.length} projects and ${openSourceContributions.length} upstream repositories.`);
