# Adding a project

Edit only `src/content/projects.ts`. Each personal project appears on `/2d/projects`, in the 3D projects modal, in the projects Markdown and full portfolio, and in the projects JSON-LD. The GitHub commits API derives its repository list from this array.

Add an entry to `projects` (they display in array order):

```ts
{
  id: "my-project",            // unique kebab-case
  title: "My Project",
  quote: "Optional opening quotation", // optional, italic on the site
  description: "What it does",
  subtitle: "Built for X | 2026",
  award: "1st place",          // optional
  techStack: ["Go", "React"],
  repoOwner: "AP3008",
  repoName: "my-project",
  devpostUrl: "https://devpost.com/...", // optional
},
```

Keep descriptions in plain text. The optional quote precedes the description. Keep IDs stable. The biography links to Janus by ID and uses its Devpost URL.

Only three projects appear in the featured triangle on `/2d`. Edit `featuredIds` in the same file to choose the top, bottom-left and bottom-right cards.

Follow [Editing content](editing-content.md) to verify the change.
