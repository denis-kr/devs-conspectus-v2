import type { ReactNode } from "react";
import { Children, isValidElement } from "react";

export type Heading = { id: string; text: string; depth: 2 | 3 };

/** Turns heading text into a URL fragment, e.g. "Server-side (SSR)" -> "server-side-ssr". */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** Collects the h2 and h3 headings of a markdown document, skipping code blocks. */
export function extractHeadings(markdown: string): Heading[] {
  const headings: Heading[] = [];
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (line.trimStart().startsWith("```")) inFence = !inFence;
    if (inFence) continue;
    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (match) {
      const text = match[2].replace(/[*_`]/g, "");
      headings.push({
        id: slugify(text),
        text,
        depth: match[1].length as 2 | 3,
      });
    }
  }
  return headings;
}

/** Flattens rendered markdown children back to plain text. */
export function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") {
        return String(child);
      }
      if (isValidElement<{ children?: ReactNode }>(child)) {
        return textOf(child.props.children);
      }
      return "";
    })
    .join("");
}
