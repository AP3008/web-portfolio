# Editing portfolio content

Start in `src/content/`. The 2D site, 3D overlays and agent documents use the same source. Save the edit and rebuild the site. The generated responses update on deployment.

| To change | Edit |
| --- | --- |
| Name, greeting, role, degree subject, university, current employer, site URL, landing summary or desk description | `profile.ts` |
| Bio, interests, linked phrases or email | `about.ts` |
| Work entries, dates and bullet points | `experience.ts` |
| Project descriptions, awards, links, technologies or the three featured IDs | [projects.ts](adding-a-project.md) |
| Upstream repos and merged pull requests | [openSource.ts](adding-an-open-source-contribution.md) |
| Social profiles and icons | `socials.ts` |
| Résumé metadata | `resume.ts`. Replace the PDF under `public/` and update `ASSETS.RESUME_PDF` in `src/lib/constants.ts` if its filename changes. |
| Directory labels and destinations | `navigation.ts` uses the routes in `src/lib/constants.ts` |

For example, change Janus's `description` in `projects.ts` once. The card, modal, Markdown and structured data all use the new wording. For a linked phrase in the bio, put a token such as `{western}` in the paragraph and define its label and URL in `BIO_LINKS`. When changing jobs, point `employer` at the new organization, leave `savify` intact for past work, and update the bio and work dates. Keep résumé PDF content up to date separately.

## Read the portfolio

A normal request to `/` returns a short bio and links. Follow `/2d` for work experience, `/2d/about` for biography and contact, `/2d/projects` for all projects and open-source work, and `/2d/socials` for profiles. The desktop-only `/3d` also provides a text directory.

Request `Accept: text/markdown` on any of these six URLs for Markdown. The index at `/llms.txt` and complete document at `/llms-full.txt` are plain text containing Markdown. Live widgets and metrics stay out of those documents. The sitemap lists all six pages. Robots allows all crawlers, including AI crawlers.

## Verify an edit

Use Node 24. Run `npm run build`, then `npm run start -- -H 127.0.0.1 -p 3100`. In another terminal run the following commands.

```sh
node scripts/check-portfolio.mjs
curl -fsS http://127.0.0.1:3100/
curl -fsS -H 'Accept: text/markdown' http://127.0.0.1:3100/2d/projects
curl -fsS http://127.0.0.1:3100/llms-full.txt
```

The **Portfolio content** GitHub Actions check builds and tests the production responses on pull requests to main and pushes to main. It checks the content and link destinations in the responses without visiting external sites. To block merges on failure, make this check required in the branch rules for main.
