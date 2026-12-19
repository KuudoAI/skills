import { lstat, readdir, readFile } from "node:fs/promises";
import { join, posix } from "node:path";
import { collectMarkdownContent, decodeLocalPath } from "./markdown.js";
import type { CatalogEntry, ValidationIssue } from "./types.js";

// The schema constrains roots and path components. These checks cover
// development content nested inside otherwise valid resource directories.
const developmentResource = /\/(?:evals?|tests?|fixtures?|__tests__|__pycache__|agents)\/|\/(?:changelog\.md|eval_set\.json|[^/]+_fixtures\.py|[^/]+\.test\.\w+)$/i;
const packagePath = /(?<![\w./-])(?:(?:\.\.?\/)+)?(?:references|assets|scripts|tests|evals|agents)\/(?:[\w.-]+\/)*[\w.-]+\.[\w-]+\b/g;
const standaloneFilename = /(?<![\w./-])[\w.-]+\.[\w-]+\b/g;

function collectPackageReferences(skill: string, source: string, markdown: string, inventory: Set<string>): Set<string> {
  const directory = posix.dirname(source);
  const targets = new Set<string>();
  // Normalize package-root placeholders before Markdown can interpret them as HTML.
  const { references, text } = collectMarkdownContent(markdown.replaceAll("<skill-dir>/", ""), source);
  for (const { url } of references) {
    const path = decodeLocalPath(url);
    if (path === "") continue;
    targets.add(path === null || posix.isAbsolute(path) ? url : posix.join(directory, path));
  }
  const localText = text.replaceAll(`skills/${skill}/`, "");
  for (const [path] of localText.matchAll(packagePath)) {
    targets.add(path.startsWith(".") ? posix.join(directory, path) : posix.normalize(path));
  }
  for (const [name] of localText.matchAll(standaloneFilename)) {
    // A bare filename can be a sibling or shorthand for a bundled resource.
    const candidate = [posix.join(directory, name), name, ...["references", "scripts", "assets"].map(dir => dir + "/" + name)]
      .find(path => inventory.has(path));
    if (candidate) targets.add(candidate);
  }
  return targets;
}

// Resolve ordinary static sibling imports without running distributed code.
// External dependencies have no matching package file.
function pythonImports(source: string, code: string, inventory: Set<string>): Set<string> {
  const targets = new Set<string>();
  const imports = /^[ \t]*(?:from[ \t]+([\w.]+)[ \t]+)?import[ \t]+([^#;\n]+)/gm;
  for (const [, from, names] of code.matchAll(imports)) {
    const modules = from && from !== "." ? [from] : names.split(",");
    for (const module of modules) {
      const name = module.trim().split(/\s+/)[0].replace(/^\./, "").replaceAll(".", "/");
      const path = name.startsWith("scripts/") ? name : posix.join(posix.dirname(source), name);
      for (const file of [path + ".py", path + "/__init__.py"]) {
        if (inventory.has(file)) targets.add(file);
      }
    }
  }
  return targets;
}

/** Only real files can be distributed. Never descend through a symlink. */
async function collectFiles(root: string, directory: string, files: Set<string>): Promise<void> {
  for (const item of await readdir(join(root, directory), { withFileTypes: true })) {
    const path = posix.join(directory, item.name);
    if (item.isFile()) files.add(path);
    if (item.isDirectory()) await collectFiles(root, path, files);
  }
}

export async function validateDistribution(root: string, entry: CatalogEntry): Promise<ValidationIssue[]> {
  const directory = join("skills", entry.name);
  const packageRoot = join(root, directory);
  // Skill validation already reports symlinked roots.
  if (!(await lstat(packageRoot)).isDirectory()) return [];
  const files = new Set(entry.files);
  const inventory = new Set<string>();
  await collectFiles(packageRoot, "", inventory);
  const issues: ValidationIssue[] = [];
  const catalogPath = `catalog/entries/${entry.name}.json`;
  const graph = new Map<string, Set<string>>();
  const legalFiles = new Set([...inventory].filter(path => /^(?:LICENSE|NOTICE|COPYING)(?:\.(?:md|txt))?$/.test(path)));
  if (entry.origin === "first-party") legalFiles.add("LICENSE.txt");
  for (const path of legalFiles) {
    if (!files.has(path)) {
      issues.push({ path: catalogPath, message: `Missing required license or notice in files: ${path}` });
    }
  }
  for (const file of files) {
    if (developmentResource.test(file) || !inventory.has(file)) {
      issues.push({ path: catalogPath, message: `Distribution file is excluded, missing or not a regular file: ${file}` });
      continue;
    }
    if (legalFiles.has(file) || !/\.(md|py)$/.test(file)) continue;
    const content = await readFile(join(packageRoot, file), "utf8");
    const targets = file.endsWith(".py")
      ? pythonImports(file, content, inventory)
      : collectPackageReferences(entry.name, file, content, inventory);
    graph.set(file, targets);
    for (const target of targets) {
      if (!files.has(target)) {
        issues.push({ path: join(directory, file), message: `Package reference is missing from files: ${target}` });
      }
    }
  }

  const reachable = new Set(["SKILL.md"]);
  for (const source of reachable) {
    for (const target of graph.get(source) ?? []) reachable.add(target);
  }
  for (const file of files) {
    if (!reachable.has(file) && !legalFiles.has(file)) {
      issues.push({ path: catalogPath, message: `Distribution file is unreachable from SKILL.md: ${file}` });
    }
  }
  return issues;
}
