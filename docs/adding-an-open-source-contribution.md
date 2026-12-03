# Adding an open-source contribution

An open-source contribution is an upstream repo Adam doesn't own, plus the contributed PRs (merged pull requests) he landed in it. Every contribution shows in the Open Source carousel on `/2d/projects` and in the 3D projects modal. You edit one file.

## `src/components/desk/data/openSource.ts`

### New open-source contribution

Add an `openSourceContribution(...)` entry inside the `openSourceContributions` array:

```ts
openSourceContribution({
  repo: "owner/name",          // upstream repo
  description: "What the project is, in one sentence.",
  prs: [
    {
      url: "https://github.com/owner/name/pull/123",
      title: "PR title as it reads on GitHub",
      contribution: "One sentence on what Adam changed.",
    },
  ],
}),
```

### New contributed PR in an existing contribution

Add `{ url, title, contribution }` to that contribution's `prs`, at the position it should show (see Order). Don't add a second entry for the same repo.

## Order

Adam chooses it. Contribution order in the array is the carousel slide order; PR order inside `prs` is the row order. Put the one to highlight first. When nothing needs highlighting, newest first.

A slide with more than 3 PRs scrolls inside a fixed-height box, so long lists are fine.

## Build-time checks

The file throws on a bad entry, so a mistake fails `npm run build`:

- `repo` must be `owner/name`.
- `prs` must not be empty.
- Each PR `url` must be `https://github.com/<repo>/pull/<number>`, with `<repo>` matching the entry's `repo`.
- `contribution` must not be blank.
- No repo listed twice.
- No PR url listed twice.

## Stars

The `/api/github-stars` route reads the repo list from this same file and fetches each repo's star count. Nothing else to add.
