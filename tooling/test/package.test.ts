import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, readFile, readdir, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { promisify } from "node:util";
import { commitFiles, createGitRepository, git, isolateGitEnvironment } from "./helpers.js";

isolateGitEnvironment();

const execute = promisify(execFile);
const root = process.cwd();

async function entries(archive: string): Promise<string[]> {
  const { stdout } = await execute("unzip", ["-Z1", archive]);
  return stdout.split("\n").filter(path => path && !path.endsWith("/")).sort();
}

test("plugin and individual ZIP contents match the committed v2 file lists exactly", async () => {
  const out = join(await mkdtemp(join(tmpdir(), "kuudo-package-")), "dist");
  await execute("bash", ["scripts/package.sh", out], { cwd: root });

  // Fixed names let Claude replace a previous upload.
  assert.deepEqual(await readdir(out), ["kuudo-skills.zip", "skills"]);
  const plugin = await entries(join(out, "kuudo-skills.zip"));
  assert.ok(plugin.includes(".claude-plugin/plugin.json"));
  assert.ok(plugin.includes("hooks/session-start"));
  assert.ok(plugin.includes("LICENSE.md"));
  assert.ok(plugin.includes("THIRD_PARTY_NOTICES.md"));
  for (const excluded of ["tooling/", "evals/", "catalog/", "docs/", "package.json"]) {
    assert.ok(!plugin.some((entry) => entry.startsWith(excluded)), excluded);
  }

  const { skills }: { skills: { name: string; files: string[] }[] } = JSON.parse(await git(root, "show", "HEAD:catalog/skills.json"));
  const archives = (await readdir(join(out, "skills"))).sort();
  assert.deepEqual(archives, skills.map(({ name }) => name + ".zip").sort());
  const expected = [];
  for (const { name, files } of skills) {
    const paths = files.map(file => name + "/" + file).sort();
    assert.deepEqual(await entries(join(out, "skills", name + ".zip")), paths, name);
    expected.push(...paths.map(path => "skills/" + path));
  }
  assert.deepEqual(plugin.filter(path => path.startsWith("skills/")), expected.sort());
});

test("packaging pins catalog and resources to the requested commit and rejects directory entries and v1", async () => {
  const catalog = (version: number, files: string[]) => JSON.stringify({
    catalogVersion: version, skills: [{ name: "example", files }],
  });
  const cwd = await createGitRepository({
    "scripts/package.sh": await readFile("scripts/package.sh", "utf8"),
    "scripts/package.mjs": await readFile("scripts/package.mjs", "utf8"),
    ".claude-plugin/plugin.json": "{}",
    "hooks/session-start": "",
    "licenses/NOTICE": "",
    "LICENSE.md": "",
    "NOTICE": "",
    "README.md": "",
    "THIRD_PARTY_NOTICES.md": "",
    "catalog/skills.json": catalog(2, ["SKILL.md", "LICENSE.txt", "assets/data.json"]),
    "skills/example/LICENSE.txt": "",
    "skills/example/SKILL.md": "Original",
    "skills/example/assets/data.json": "{}",
    "skills/example/assets/private.json": "do not distribute",
  });
  const commit = (await git(cwd, "rev-parse", "HEAD")).trim();
  const build = (ref: string) => execute("bash", ["scripts/package.sh", "dist", ref], { cwd });
  const blob = (await git(cwd, "rev-parse", "HEAD:README.md")).trim();
  await assert.rejects(build(blob), /is not a commit/);
  await symlink("SKILL.md", join(cwd, "skills/example/link"));
  await commitFiles(cwd, "chore: add link");
  await assert.rejects(build("HEAD"), /symbolic links.*skills\/example\/link/);
  await commitFiles(cwd, "chore: add uncataloged skill", {
    "skills/example/link": null,
    "skills/orphan/SKILL.md": "Unlisted",
  });
  await assert.rejects(build("HEAD"), /Missing catalog entry.*skills\/orphan/);
  await commitFiles(cwd, "chore: old format", {
    "skills/orphan/SKILL.md": null,
    "catalog/skills.json": catalog(1, []),
    "skills/example/SKILL.md": "Updated",
  });
  await assert.rejects(build("HEAD"), /requires catalog v2/);
  await commitFiles(cwd, "chore: invalid directory", {
    "catalog/skills.json": catalog(2, ["SKILL.md", "assets"]),
  });
  await assert.rejects(build("HEAD"), /Expected a tracked package file/);
  await writeFile(join(cwd, "catalog/skills.json"), "uncommitted");
  await build(commit);
  const zip = join(cwd, "dist/skills/example.zip");
  assert.deepEqual(await entries(zip), ["example/LICENSE.txt", "example/SKILL.md", "example/assets/data.json"]);
  assert.equal((await execute("unzip", ["-p", zip, "example/SKILL.md"])).stdout, "Original");
});
