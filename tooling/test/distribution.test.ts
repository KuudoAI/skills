import assert from "node:assert/strict";
import { mkdir, symlink, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import test from "node:test";
import { generateCatalogArtifacts } from "../src/catalog.js";
import { validateRepository } from "../src/validate.js";
import { createCompleteRepository, formatIssues, validEntry, validThirdPartyEntry, validSkillContent, writeJson } from "./helpers.js";

async function fixture(body: string, resources: Record<string, string>) {
  const entry = validEntry("guide");
  entry.files.push(...Object.keys(resources));
  const root = await createCompleteRepository("guide", entry);
  const directory = join(root, "skills/guide");
  await writeFile(join(directory, "SKILL.md"), validSkillContent("guide") + body);
  for (const [path, content] of Object.entries(resources)) {
    await mkdir(dirname(join(directory, path)), { recursive: true });
    await writeFile(join(directory, path), content);
  }
  return { root, entry, directory };
}

test("v2 lists only reviewed files, including transitive resources from prose, examples and links", async () => {
  const { root, directory, entry } = await fixture("[Start](references/start.md#run)", {
    "references/start.md": "Read details.md and assets/sample.json.\n\n```sh\npython scripts/run.py\n```",
    "references/details.md": "![Demo](../assets/demo.png)",
    "scripts/run.py": "print('ok')",
    "assets/sample.json": "{}",
    "assets/demo.png": "image",
  });
  await writeFile(join(directory, "scripts/private.py"), "");
  const catalog = JSON.parse((await generateCatalogArtifacts(root))["catalog/skills.json"]!);
  assert.deepEqual(catalog.skills[0].files, entry.files.sort());
});

test("a referenced resource cannot be left out of the manifest even if it exists", async () => {
  const { root, entry } = await fixture("See references/start.md", {
    "references/start.md": "Read [notes](notes.md). Run `python scripts/run.py` with assets/input.json.",
    "scripts/run.py": "",
    "assets/input.json": "{}",
    "references/notes.md": "notes",
  });
  entry.files = ["SKILL.md", "LICENSE.txt", "references/start.md"];
  await writeJson(root, "catalog/entries/guide.json", entry);
  const issues = formatIssues(await validateRepository(root));
  for (const path of ["scripts/run.py", "assets/input.json", "references/notes.md"]) {
    assert.ok(issues.includes("missing from files: " + path), issues);
  }
});

test("unreachable cycles cannot justify files, and the license is mandatory", async () => {
  const { root, entry } = await fixture("No dependencies.", {
    "references/a.md": "[B](b.md)",
    "references/b.md": "[A](a.md)",
  });
  await assert.rejects(generateCatalogArtifacts(root), /unreachable from SKILL.md/);
  await writeJson(root, "catalog/entries/guide.json", { ...entry, files: ["SKILL.md"] });
  await assert.rejects(generateCatalogArtifacts(root), /Missing required license/);
});

test("the catalog schema rejects malformed lists and unsafe paths before inspecting files", async () => {
  const { root, entry } = await fixture("Standalone guide.", {});
  assert.deepEqual(await validateRepository(root), []);
  const check = async (files: string[] | undefined, error: RegExp) => {
    await writeJson(root, "catalog/entries/guide.json", { ...entry, files });
    assert.match(formatIssues(await validateRepository(root)), error, JSON.stringify(files));
  };
  await check(undefined, /catalog entry must have required property 'files'/);
  for (const files of [[], ["LICENSE.txt"]]) await check(files, /catalog entry\/files must contain/);
  await check([...entry.files, "SKILL.md"], /catalog entry\/files must NOT have duplicate/);
  for (const path of ["../SKILL.md", "assets/../SKILL.md", "scripts\\run.py", "/etc/file",
    "evals/evals.json", "tests/test.py", "agents/openai.yaml", "CHANGELOG.md", "scripts/.gitkeep", "assets/*"]) {
    await check([...entry.files, path], /catalog entry\/files\/2 must match pattern/);
  }
});

test("even reachable development files are excluded", async () => {
  const { root } = await fixture("See scripts/fixtures/test.json and scripts/validate_fixtures.py.", {
    "scripts/fixtures/test.json": "{}",
    "scripts/validate_fixtures.py": "",
  });
  const issues = formatIssues(await validateRepository(root));
  assert.match(issues, /excluded.*scripts\/fixtures\/test.json/);
  assert.match(issues, /excluded.*validate_fixtures.py/);
});

test("SP packages allow tools and connectivity checks, ignoring output paths and other skills", async () => {
  const { root, entry } = await fixture(
    "Write to ./out/report.md. See skills/other/references/guide.md and ../other/references/doc.md. " +
    "Read references/tools/list.md. Run <skill-dir>/scripts/test_connection.py.", {
      "references/tools/list.md": "Connection checks",
      "scripts/test_connection.py": "from helper import connect\nimport config as cfg",
      "scripts/helper.py": "from . import settings",
      "scripts/config.py": "",
      "scripts/settings.py": "",
    });
  entry.providers = ["sp"];
  await writeJson(root, "catalog/entries/guide.json", entry);
  const catalog = JSON.parse((await generateCatalogArtifacts(root))["catalog/skills.json"]!);
  assert.deepEqual(catalog.skills[0].providers, ["sp"]);
  assert.deepEqual(catalog.skills[0].files, entry.files.sort());
  entry.files = entry.files.filter(path => path !== "scripts/settings.py");
  await writeJson(root, "catalog/entries/guide.json", entry);
  await assert.rejects(generateCatalogArtifacts(root), /missing from files: scripts\/settings.py/);
});

test("explicit package prefixes identify missing helpers", async () => {
  const { root } = await fixture("Run <skill-dir>/scripts/x.py and skills/guide/scripts/y.py.", {});
  const issues = formatIssues(await validateRepository(root));
  for (const script of ["x", "y"]) assert.ok(issues.includes("missing from files: scripts/" + script + ".py"), issues);
});

test("shared imports retain root notices and copying terms", async () => {
  const entry = validThirdPartyEntry("guide");
  entry.providers = ["ads", "sp"];
  const root = await createCompleteRepository("guide", entry);
  for (const name of ["NOTICE", "COPYING.md"]) {
    await writeFile(join(root, "skills/guide", name), "Upstream terms");
    entry.files.push(name);
  }
  await assert.rejects(generateCatalogArtifacts(root), /Missing required license.*NOTICE/);
  await writeJson(root, "catalog/entries/guide.json", entry);
  const catalog = JSON.parse((await generateCatalogArtifacts(root))["catalog/skills.json"]!);
  assert.deepEqual(catalog.skills[0].providers, ["ads", "sp"]);
  assert.deepEqual(catalog.skills[0].files, entry.files.sort());
});

test("missing paths, directories and symlinks cannot be listed as files", async () => {
  const { root, directory, entry } = await fixture("Read references/missing.md and assets/link.md.", {});
  await mkdir(join(directory, "assets/folder.md"), { recursive: true });
  await symlink("../SKILL.md", join(directory, "assets/link.md"));
  await symlink("assets", join(directory, "references"), "dir");
  entry.files.push("assets/folder.md", "references/missing.md", "assets/link.md", "references/link.md");
  await writeJson(root, "catalog/entries/guide.json", entry);
  const issues = formatIssues(await validateRepository(root));
  for (const file of entry.files.slice(2)) assert.ok(issues.includes("not a regular file: " + file), issues);
});
