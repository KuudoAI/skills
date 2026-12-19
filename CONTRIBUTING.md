# Contributing

This repository follows the [Agent Skills specification](https://agentskills.io/specification) and its [authoring guidance](https://agentskills.io/skill-creation/best-practices). The open specification governs portable packages; `certified` is a KuudoAI repository trust label, not a format feature.

## First-party skills

Install the repository tooling once with `npm run setup` (Node.js 22 or later). Its dependencies and lockfile live in `tooling/`. Keep the repository root free of a lockfile: the root is also the Claude Code plugin, and Claude Code installs the packages of any plugin root that has one.

1. Create the initial package, catalog entry, and evaluation file with `npm run skill:new -- <skill-name>`.
2. Replace all scaffold placeholders and author `skills/<skill-name>/SKILL.md` according to the specification. Add only resources the skill needs. Check `metadata.display-name`, the human-readable label that catalogs and skill pickers show (for example, "Amazon Ads Create DSP Campaign"). The specification has no display-name field, so it lives in `metadata`. The scaffold title-cases it from the folder name; correct acronyms such as `Dsp` to `DSP`.
3. Complete `catalog/entries/<skill-name>.json` with maintainer, license, classification, origin, and registry information. Replace the empty `providers` array with `["ads"]`, `["sp"]`, or `["ads", "sp"]` according to [which MCP servers should load the skill](catalog/README.md#loading-skills-by-mcp-provider). Review the `files` list for distribution. Keep the entry point and license, and list only required references, assets and reviewed helpers. Describe local execution requirements and the fallback for each helper. Start new work as `reference` unless it has completed certification review. The `origin` field distinguishes first-party and third-party work.
4. Run `npm run catalog:build`, then use the aggregate `npm test` gate before opening a pull request. It includes TypeScript typechecking, unit tests, repository validation, and generated-artifact checks. You can run `npm run typecheck`, `npm run validate`, `npm run catalog:check`, or `npm run test:unit` individually while iterating.

## Licensing

All KuudoAI-authored repository content is licensed under the PolyForm Shield License 1.0.0. `npm run skill:new` adds the license frontmatter and `LICENSE.txt` to a new skill. Keep both, and set the catalog entry's `license` to `PolyForm-Shield-1.0.0`. By contributing, you confirm that you have the right to submit the contribution and grant KuudoAI the right to license it as part of the repository under those terms. Third-party imports keep their upstream license and are never relicensed.

## Third-party imports

Do not alter a third-party skill package to add KuudoAI metadata. Preserve its instructions, scripts, links, assets, and upstream license terms. Record the import in its catalog entry as `third-party`, including the HTTPS source repository, the source path, and an immutable Git revision. Inspect every external instruction and script before execution; generated `THIRD_PARTY_NOTICES.md` derives its attribution from these records.

## Certification

Certification requires owner review, successful repository validation, and at least one positive and one negative trigger case in `evals/<skill-name>/trigger-cases.json`. Describe the evidence supporting any `certified` claim in the pull request. Community skills remain installable but must not be represented as KuudoAI-certified.

## Registry registration

Run `npm run catalog:build` to generate supported registry metadata and `npm run catalog:check` to detect drift. Submit a skill only through a registry's documented submission format, documented contract, or supported CLI. Do not call undocumented registry APIs or scrape registry websites. For skills.sh metadata, use its [published schema](https://skills.sh/schemas/skills.sh.schema.json); do not hand-edit generated manifests.

Tessl scores a published plugin with evaluation scenarios. `npm run evals:export -- tessl --out <dir>` converts each skill's `evals/evals.json` into [Tessl scenarios](https://docs.tessl.io/improving-your-skills/evaluate-skill-quality-using-scenarios): `task.md` holds the prompt and asks the agent to write its answer to `answer.md`, because Tessl's judge grades the files a solution leaves rather than the chat; the agent never sees the expected answer, and `criteria.json` turns the assertions into the judge's checklist. Cases with a `fixture` or `mode: live-read` need live or mocked Amazon tools, so they are skipped unless you pass `--include-live`; `--skill <name>`, `--scenario <skill>-<id>`, and `--limit <n>` narrow an export. Write the scenarios into the publish copy rather than the repository root, whose `evals/` directory holds trigger cases.

## Releases

There are two kinds of version in this repository, and each has one owner.

**Skill versions are yours.** Every first-party skill declares `metadata.version` in `SKILL.md`, follows the bump rules in its `CHANGELOG.md` (patch for non-behavioral edits, minor for new rules or triggers, major for contract changes), and keeps `evals/evals.json` `skill_version` equal to it. When a pull request changes anything under `skills/<name>/`, bump that skill's version and add the matching `CHANGELOG.md` entry in the same pull request. `npm run validate` checks that the version, the top changelog entry, and the eval version agree, and on pull requests `npm run skills:version-check -- --base origin/main` fails if a changed skill was not bumped.

**The plugin release is automated.** Write every commit in [Conventional Commits](https://www.conventionalcommits.org/) form (`feat:`, `fix:`, `docs:`, `chore:`, and so on, with `!` for breaking changes); `npm run commits:check -- --base origin/main` enforces this on pull requests because the release notes are generated from those subjects. On every push to `main`, [the release workflow](.github/workflows/release.yml) validates the commit and then runs [release-please](https://github.com/googleapis/release-please), which keeps a `chore: release X.Y.Z` pull request open. That pull request bumps the synchronized version in `package.json`, the Claude and Codex plugin manifests, and the Gemini CLI extension manifest, and prepends the generated notes to [RELEASE-NOTES.md](RELEASE-NOTES.md). Merging it tags `vX.Y.Z` and publishes the GitHub release. Before `1.0.0`, `feat` commits raise the minor version and `fix` commits the patch.

Each published release also gets the archives people upload to Claude Desktop and claude.ai: `kuudo-skills.zip` (the plugin) and one `<skill-name>.zip` per skill, built from the released tag by `npm run package` ([`scripts/package.sh`](scripts/package.sh)). Their file names never change, because Claude replaces an upload only when the file name matches; `releases/latest/download/<name>` always serves the newest. Run `npm run package` locally to inspect them in `dist/`. Both ZIP formats include only the skill files listed in the selected commit's v2 catalog. The plugin also carries its manifest, hook, README and notices. Use `bash scripts/package.sh <output-directory> <git-ref>` for another v2 revision. To reproduce historical v1 releases, use the packaging script from that release.

Keep [`.version-bump.json`](.version-bump.json) and the `extra-files` in [`release-please-config.json`](release-please-config.json) in step; a test fails if they diverge. `npm run version:check` verifies the synchronized files, and `npm run version:bump -- X.Y.Z` remains for an emergency manual release.

Pull requests merge into `main` by squash only, so each pull request becomes one commit and one release-note entry. A single-commit pull request lands with that commit's message; a pull request with several commits lands under its title, so write the title in Conventional Commits form too. Merge commits are disabled because release-please counted each change twice: once for the original commit and once for the conventional message GitHub copies into the merge commit.

The release pull request is opened with the workflow's default token, so its Validate run waits with `action_required` and the required check stays pending. Approve the waiting run from the pull request, or push any commit to the release branch, and the check runs normally. Alternatively, add a `RELEASE_PLEASE_TOKEN` repository secret (a fine-grained token or GitHub App token with contents and pull-requests write access) so the Validate workflow runs there without approval.

After merging the release pull request, wait for its Release run to finish before merging anything else, Dependabot `ci:` updates included. release-please tags the release commit only after the run's validation job, and the default token cannot create a tag on a commit whose `.github/workflows` files differ from the newest `main`. A workflow change merged in that window fails the release with `Resource not accessible by integration`, and re-running the job cannot fix it. To recover, publish the release yourself: create `vX.Y.Z` at the release pull request's merge commit with its section of RELEASE-NOTES.md as the notes, upload the archives from `bash scripts/package.sh dist <merge-commit>`, and change the pull request's `autorelease: pending` label to `autorelease: tagged`. Until that label changes, release-please retries the old release on every push and opens no new release pull request.
