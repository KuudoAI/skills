# Skill catalog

The generated [`catalog/skills.json`](skills.json) is the repository's machine-readable skill catalog. It carries the standard Agent Skills discovery fields from each `SKILL.md`—`name`, `description`, `license`, `compatibility`, `metadata`, and `allowed-tools` when present—alongside repository status, provenance, maintainers, and registry metadata.

## Loading skills by MCP provider

Sync the repository once. Read `catalog/skills.json` and the `skills/` directory from the same commit or release tag. The Claude plugin ZIP omits the catalog.

Each object in `skills` has a top-level `providers` array. Load a skill when the array contains your server's provider ID. Order has no meaning.

| `providers` | Servers that load the skill | Example |
| --- | --- | --- |
| `["ads"]` | Amazon Ads, including Amazon Marketing Cloud | `amazon-ads-sp-campaign-auditor` |
| `["sp"]` | Selling Partner, including Seller Central and Vendor Central | `amazon-product-image` |
| `["ads", "sp"]` | Both | `amazon-profitability-calculator`, `using-kuudo` |

This Node.js example returns package directories relative to the repository root.

```js
import { readFile } from "node:fs/promises";

const catalog = JSON.parse(await readFile("catalog/skills.json", "utf8"));
if (catalog.catalogVersion !== 1 || catalog.skills.some(skill => !Array.isArray(skill.providers))) {
  throw new Error("Expected a v1 skill catalog with provider assignments");
}

function packagesFor(provider) {
  return catalog.skills
    .filter(skill => skill.providers.includes(provider))
    .map(skill => `skills/${skill.name}/`);
}

const adsPackages = packagesFor("ads");
const spPackages = packagesFor("sp");
```

Read `SKILL.md` from each selected directory and keep its bundled resources available. If one process combines both lists, deduplicate by package path. Provider membership controls distribution. Check `compatibility` and the skill instructions for tool requirements.

Older v1 catalogs lack `providers`. Check for the field before loading skills, as shown above. Name prefixes are unreliable because `sp` can also mean Sponsored Products within Amazon Ads.

## Maintaining the catalog

The source records in [`entries/`](entries/) hold governance data, while portable skill packages remain in [`../skills/`](../skills/). Set `providers` in each entry, including third-party imports. The [schema](schema.json) requires at least one ID and rejects duplicates and unknown values. Run `npm run catalog:build` after changing a skill or entry and `npm run catalog:check` before submitting a change.

The format follows the [Agent Skills specification](https://agentskills.io/specification): `SKILL.md` remains the source of truth for portable instructions and frontmatter, and the catalog is generated from it.

A `reference` entry is not yet KuudoAI-certified. The separate `origin` field records whether it is maintained by KuudoAI or contributed by a third party, so first-party reference skills are not labeled as community contributions. Third-party entries must record an HTTPS source repository, an immutable Git revision, and the repository-relative source path. A `certified` entry must include both positive and negative trigger cases in `evals/<skill>/trigger-cases.json`.
