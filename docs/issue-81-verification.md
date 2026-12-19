# Issue 81 verification

On 2026-12-19 we replayed the prompts below against the revised guides in separate offline sessions. The sessions had the prompts and guides without the grading criteria. We checked replies against the corresponding skill's `evals/evals.json` assertions and inspected simulator logs for account cases. Case numbers are the JSON IDs.

| Skill | Cases | Observations |
| --- | --- | --- |
| Ads accounts | 1–7, 11–13, 15–18 | The 13 fixture runs used flat arguments. Multi-identity calls restored the named identity in each data block. Case 7 reported the simulated 401 and left completeness open. Case 13 initially omitted a next step. After the guide correction it checked both lists and asked for the exact name or connection. Case 18 rejected a global row as evidence of non-global coverage. |
| DSP campaign creation | 0–3 | Used fictional profiles and a simulated 2026-10-28 clock. The replies requested missing inputs, separated creation and activation approvals, verified paused entities and tracking, enabled the parent first, and held the Brand+ and injected-name cases for approval. The successful launch simulation did not exercise a failed parent update. |
| Campaign management and Marketing Cloud | 6 and 9 respectively | The replies offered alternatives to pausing a DSP target and restored AMC scope and explicit headers. |
| SP search term explorer | 0, 4 | The first prompt asked only for the first step and missed field checks. After expanding the prompt, the reply covered currency and HTTP 400 handling. The poll restored scope and retrieved the existing report once. |
| Listing optimizer and listing compliance | 21 and 7 respectively | The replies respected the explicit seller mapping, rejected vendor substitution and used Pricing for a managed-app identity. |

Run `python3 -B -m unittest discover -s skills/amazon-ads-accounts/tests -p test_http_scope.py` for the six deterministic HTTP simulator checks. All six passed. Only the empty global filter diagnostic is pinned to hosted wording among malformed nested filters.

These checks used synthetic data. No live Amazon writes or hosted two-identity checks ran. The Tessl export contained 283 scenarios including live cases. Export checks scenario generation only.

## Catalog and packages

Ran the [loader example](../catalog/README.md#migrating-from-v1-to-v2) against a Git archive of [`679847b`](https://github.com/KuudoAI/skills/commit/679847b3ae4931cd68d79eb58de9dbc3037dd55c), the catalog v2 commit reviewed in [#85](https://github.com/KuudoAI/skills/pull/85). Both provider maps resolved every listed path, covering 226 distinct files in 23 skills. Ads selected 13 and Selling Partner selected 12. Both selected `using-kuudo` and `amazon-profitability-calculator`. Removing a manifest caused each loader invocation to fail.

The maintainer confirmed compatibility for both upstream loaders in [#81](https://github.com/KuudoAI/skills/issues/81). The local test used the PR commit. For distribution, pin the catalog and packages to the same merged commit or release tag. Hosted deployment was outside this test.
