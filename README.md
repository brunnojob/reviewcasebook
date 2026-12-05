# Review Casebook

**Practice reviewing real pull requests.** Each case links to an original merged PR, summarizes behavior reported by its author, and asks one question a reviewer can investigate in the diff. The collection starts with ten cases from ten unrelated repositories.

This is a reading and contribution resource. It does not claim to have reproduced upstream tests, discovered the original bug, or proved a proposed root cause. Patches remain in their source repositories; this repository stores links and original review questions.

## Use it

Open the [case browser](https://brunnojob.github.io/reviewcasebook/) or browse [`cases/`](cases/). Choose a case, read the question, inspect the original PR and its changed files, then decide what evidence would make you approve the change. Filter by category or search by repository and behavior.

The website is a static build of the JSON files. It uses no account, analytics, external scripts, or API at runtime.

## Contribute a case

Add one `cases/<slug>.json` file for a **public merged PR** with a concrete behavior and changed code or tests. Use the [contribution guide](CONTRIBUTING.md); CI checks format, unique PRs, merge state and that listed files belong to the original PR. Changes to the catalog do not post to, tag, or otherwise contact upstream maintainers.

Contributions to the validator, accessibility and browsing experience are welcome too. Please report a misleading case through an issue or PR with the source link.

## Run locally

Requires Node.js 22 or later. No packages to install.

```sh
npm test
npm run check
npm run build
```

Serve `dist/` with any local static server, such as `python3 -m http.server --directory dist 8000`, and open `http://localhost:8000`. Opening `index.html` directly via `file://` will block its JSON fetch in many browsers.

`npm run check:remote` also asks the GitHub API whether each PR is merged and whether its listed files occur in that PR. For authenticated runs, set `GITHUB_TOKEN`; the workflow uses a read-only token. Remote validation checks metadata, **not** the accuracy of every prose interpretation. Reviewers check that separately.

## Scope and trust

- A case is a reading prompt, not a verdict on the quality or safety of the upstream PR.
- “Reported behavior” attributes a statement to the PR author. A merged PR does not independently prove the explanation or show that the catalog ran its test suite.
- Do not submit secrets, private repositories, copied source patches, or personal information.
- Repository and PR links can become unavailable or change. Metadata is checked when a contributor opens a PR; maintainers can correct or remove stale cases.

MIT license applies to the code and original writing here. Linked upstream projects retain their own licenses.
