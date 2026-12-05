# Contributing

One useful case is better than a large batch of unverified links.

1. Choose a public, merged pull request with changed source or tests and a specific behavior described by its author.
2. Inspect the original PR and its **Files changed** tab. Write a review question a developer can answer by reading the diff and tests. Do not copy a patch into this repository.
3. Add `cases/<owner>-<pr-number>.json` with the fields below. `id` must match the filename. `changedFiles` must contain exact paths from that PR.
4. Run `npm test && npm run check && npm run build`. CI also checks the PR and paths against GitHub.
5. In your PR description, explain what you checked and what remains uncertain. Do not claim test execution unless you performed and documented it.

```json
{
  "id": "example-123",
  "repository": "owner/repo",
  "number": 123,
  "title": "A concrete behavior worth reviewing",
  "category": "behavior",
  "reportedBehavior": "The PR author reports that ...",
  "reviewQuestion": "Does the regression test cover ...?",
  "changedFiles": ["src/example.js", "test/example.test.js"]
}
```

Categories are `behavior`, `ci`, `data`, `security` and `tests`. The title, description and question must be original, specific, respectful and supported by the linked PR. A category groups reading topics; it does not certify a vulnerability. A case can come from a repository already represented in the collection, but the same PR cannot be submitted twice.

The GitHub Action validates merge state and changed paths. A maintainer reviews the prose against the linked PR before merging. External maintainers are not automatically notified.
