// No tooling install is needed in the release job. Read both the catalog
// and every archived blob from the same commit resolved by package.sh.
import { execFileSync } from "node:child_process";
import { lstatSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const [root, output, commit] = process.argv.slice(2);
const out = resolve(output);
/** @param {...string} args */
const git = (...args) => execFileSync("git", ["-C", root, "--literal-pathspecs", ...args], { encoding: "utf8" });
/** @type {{catalogVersion: number, skills: {name: string, files: string[]}[]}} */
const catalog = JSON.parse(git("show", commit + ":catalog/skills.json"));
if (catalog.catalogVersion !== 2 || !Array.isArray(catalog.skills) || !catalog.skills.length) {
  throw new Error("Packaging requires catalog v2 with explicit file lists.");
}

// A directory pathspec would silently include all descendants. Only accept
// complete names of regular files, even when packaging a different Git ref.
const blobs = new Set();
const skillDirectories = new Set();
for (const row of git("ls-tree", "-rz", commit).split("\0")) {
  if (!row) continue;
  const path = row.slice(row.indexOf("\t") + 1);
  if (row.startsWith("120000 ")) throw new Error("Claude Desktop rejects symbolic links: " + path);
  if (row.startsWith("100")) blobs.add(path);
  const skill = /^skills\/([^/]+)\//.exec(path);
  if (skill) skillDirectories.add(skill[1]);
}

/** @type {Map<string, string[]>} */
const packages = new Map();
const pluginPaths = [".claude-plugin", "hooks", "LICENSE.md", "NOTICE", "THIRD_PARTY_NOTICES.md", "licenses", "README.md"];
for (const { name, files } of catalog.skills) {
  if (typeof name !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || packages.has(name)
      || !Array.isArray(files) || !files.includes("SKILL.md")) {
    throw new Error("Invalid package in catalog: " + name);
  }
  const paths = [];
  for (const file of files) {
    const path = name + "/" + file;
    if (typeof file !== "string" || !blobs.has("skills/" + path)) {
      throw new Error("Expected a tracked package file: " + path);
    }
    paths.push(path);
    pluginPaths.push("skills/" + path);
  }
  packages.set(name, paths);
}

for (const name of skillDirectories) {
  if (!packages.has(name)) throw new Error("Missing catalog entry for skills/" + name);
}

const singles = join(out, "skills");
mkdirSync(singles, { recursive: true });
if (lstatSync(singles).isSymbolicLink()) throw new Error("Refusing a symlinked skills output directory.");
// Remove stale skill archives from earlier runs without deleting the output directory.
for (const file of readdirSync(singles)) {
  if (file.endsWith(".zip") && !packages.has(file.slice(0, -4))) rmSync(join(singles, file));
}

/**
 * @param {string} destination
 * @param {string} tree
 * @param {string[]} paths
 */
function archive(destination, tree, paths) {
  if (lstatSync(destination, { throwIfNoEntry: false })?.isSymbolicLink()) {
    throw new Error("Refusing a symlinked archive destination: " + destination);
  }
  git("archive", "--format=zip", "-o", destination, tree, "--", ...paths);
}
archive(join(out, "kuudo-skills.zip"), commit, pluginPaths);
for (const [name, paths] of packages) {
  archive(join(singles, name + ".zip"), commit + ":skills", paths);
}
console.log(`package: wrote ${out}/kuudo-skills.zip and ${packages.size} skill archives from ${commit}`);
