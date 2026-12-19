import { unified } from "unified";
import remarkParse from "remark-parse";
import { visit } from "unist-util-visit";

export interface MarkdownReference {
  url: string;
  sourcePath: string;
}

interface MarkdownNode {
  type: string;
  url?: unknown;
}

/** Collect filesystem references from Markdown links and images. */
export function collectMarkdownReferences(markdown: string, sourcePath: string): MarkdownReference[] {
  return collectMarkdownContent(markdown, sourcePath).references;
}

export function collectMarkdownContent(markdown: string, sourcePath: string) {
  const text: string[] = [];
  const tree = unified().use(remarkParse).parse(markdown);
  const references: MarkdownReference[] = [];

  visit(tree, ["link", "image", "definition"], (node) => {
    const url = (node as MarkdownNode).url;
    if (typeof url === "string" && isLocalReference(url)) {
      references.push({ url, sourcePath });
    }
  });

  visit(tree, ["text", "inlineCode", "code"], (node) => {
    if ("value" in node && typeof node.value === "string") text.push(node.value);
  });
  return { references, text: text.join("\n") };
}

function isLocalReference(url: string): boolean {
  return !/^(?:https?:|mailto:|data:)/i.test(url) && !url.startsWith("#");
}

export function decodeLocalPath(url: string): string | null {
  const separatorIndex = url.search(/[?#]/);
  const path = separatorIndex === -1 ? url : url.slice(0, separatorIndex);
  try {
    return decodeURIComponent(path);
  } catch {
    return null;
  }
}
