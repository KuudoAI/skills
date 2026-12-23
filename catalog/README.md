# Skill catalog

The generated [`catalog/skills.json`](skills.json) is the repository's machine-readable skill catalog. It carries the standard Agent Skills discovery fields from each `SKILL.md`—`name`, `description`, `license`, `compatibility`, `metadata`, and `allowed-tools` when present—alongside provider assignments (`providers`), reviewed package paths (`files`), repository status, provenance, maintainers and registry metadata.

## Loading skills by MCP provider

Sync the repository once. Read `catalog/skills.json` and the `skills/` directory from the same commit or release tag. The Claude plugin and individual skill ZIPs use these same file lists. They omit the catalog itself.

Each object in `skills` has a top-level `providers` array. Load a skill when the array contains your server's provider ID. Order has no meaning.

| `providers` | Servers that load the skill | Example |
| --- | --- | --- |
| `["ads"]` | Amazon Ads, including Amazon Marketing Cloud | `amazon-ads-sp-campaign-auditor` |
| `["sp"]` | Selling Partner, including Seller Central and Vendor Central | `amazon-product-image` |
| `["ads", "sp"]` | Both | `amazon-profitability-calculator`, `using-kuudo` |

All cataloged skills are available to their assigned providers. `status` records certification. The server knows its own provider and needs no host declaration in a skill.

### Migrating from v1 to v2

Update both upstream loaders before switching their pinned revisions. Version 2 requires a package-relative `files` array. A loader that only understands v1 should stop on v2. A v2 loader must reject a v1 catalog or a missing manifest. Never fall back to enumerating a directory.

If either server tracks `main`, pin it to the last validated v1 revision before the v2 merge. Test both loaders against the same v2 commit, verify shared skills on both servers, then switch their pins. Retain the previous revision for rollback.

The v1 example returned a `string[]` of directories such as `["skills/using-kuudo/"]`. The v2 example returns a `Map<string, string[]>` keyed by skill name. For example, `adsPackages.get("using-kuudo")` returns `["skills/using-kuudo/LICENSE.txt", "skills/using-kuudo/SKILL.md"]`. Iterate over the map entries and serve only those paths.

Run this Node.js example at the root of a trusted, validated checkout. It builds a map from package names to the exact file paths each provider may serve.

```js
import { readFile } from "node:fs/promises";

const catalog = JSON.parse(await readFile("catalog/skills.json", "utf8"));
if (catalog.catalogVersion !== 2 || !Array.isArray(catalog.skills)) {
  throw new Error("Expected skill catalog v2");
}

function packagesFor(provider) {
  const packages = new Map();
  for (const { name, providers, files } of catalog.skills) {
    if (!Array.isArray(providers) || !Array.isArray(files) || !files.includes("SKILL.md")) {
      throw new Error(`Incomplete manifest for ${name}`);
    }
    if (providers.includes(provider)) {
      packages.set(name, files.map(file => `skills/${name}/${file}`));
    }
  }
  return packages;
}

const adsPackages = packagesFor("ads");
const spPackages = packagesFor("sp");
```

Load `SKILL.md` as the entry point. Resolve resource requests by exact lookup in the selected file list. Keep every file pinned to the catalog commit and reject missing files before activating an update. When combining provider maps from that revision, deduplicate by skill name. Check `compatibility` and the instructions for client requirements. Serving a helper never runs it.

### Client-side helpers

All paths below are relative to the skill's `scripts/` directory. Helpers run on the client with the user's approval and the dependencies for that workflow.

| Skill | Helper scripts and requirements | If unavailable |
| --- | --- | --- |
| Budget pacing | `allocate.py` and `report.py` require Python 3.10+ | Prepare inputs. Stop before proposing amounts or writing changes. |
| Profitability | `margin.py` and `pnl.py` require Python 3 | Explain inputs and request computed results. |
| Competitor research | Optional `plan_run.py` uses Python 3 and prints call estimates | Use the [batch calculations](../skills/amazon-sp-competitor-research/references/analysis-methods.md) in the available environment. |
| Listing optimizer | `validate_image.py` needs Pillow. Optional `stage_artifact.py` needs approved storage, credentials and the matching SDK below. | Request a validated asset and an approved URL. Preserve preview and approval steps. |
| Selling Partner reports | Optional `report_request.py` and `fetch_report_document.py` use Python 3.10+. Downloads need HTTPS and encrypted storage. | Use the [request rules](../skills/amazon-sp-reporting-api/references/request-planning.md) and native client downloads or process in memory. |
| Sales and traffic | Optional `compute_metrics.py` example uses Python 3.10+ | Compute in memory or use verified aggregates and answer inline. |
| Stockout prevention | `planning_report.py` needs Python and report access | Label estimates and explain partial coverage. |

SQP analysis includes optional code examples in the [acquisition](../skills/amazon-sp-sqp-asin-ngram/references/report-acquisition.md) and [theme](../skills/amazon-sp-sqp-asin-ngram/references/theme-analysis.md) references. Clients may implement the calculations in their own environment. No standalone SQP script is required or distributed.

For image staging install only the SDK for the chosen destination. S3 uses `boto3`, Google Cloud Storage uses `google-cloud-storage`, Cloudinary uses `cloudinary`, and Google Drive uses `google-api-python-client` and `google-auth`. Confirm permission to expose the image to Amazon before staging. See the [image workflow](../skills/amazon-sp-listing-optimizer/references/07-ai-image-generation.md) for configuration and access rules.

## Maintaining the catalog

The source records in [`entries/`](entries/) hold governance data, while portable skill packages remain in [`../skills/`](../skills/). Set `providers` in each entry, including third-party imports. The [schema](schema.json) requires at least one ID and rejects duplicates and unknown values. Run `npm run catalog:build` after changing a skill or entry and `npm run catalog:check` before submitting a change.

Review each package's `files` array in its source entry. Include `SKILL.md`, the applicable license, required references, assets and reviewed client helpers. Use exact paths with forward slashes. Keep development files, fixtures, tests, changelogs, placeholders and host metadata out. Preserve imported license terms.

Validation follows local Markdown links relative to the referring document. In prose and code examples it recognizes package paths such as `references/start.md`, `<skill-dir>/scripts/run.py` and existing sibling filenames. Use `skills/<other-name>/references/...` for a cross-skill mention and a separate directory such as `./out/` for generated output. The checker follows simple static Python imports of bundled modules. Write out concrete package paths for dynamic imports and other computed dependencies.

Every listed resource must be reachable from `SKILL.md`, except root license files and notices. Include imported `LICENSE`, `COPYING` and `NOTICE` files, including their `.txt` or `.md` variants.

The format follows the [Agent Skills specification](https://agentskills.io/specification): `SKILL.md` remains the source of truth for portable instructions and frontmatter, and the catalog is generated from it.

A `reference` entry is not yet KuudoAI-certified. The separate `origin` field records whether it is maintained by KuudoAI or contributed by a third party, so first-party reference skills are not labeled as community contributions. Third-party entries must record an HTTPS source repository, an immutable Git revision, and the repository-relative source path. A `certified` entry must include both positive and negative trigger cases in `evals/<skill>/trigger-cases.json`.
