import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

type PostFrontmatter = {
  title?: string;
  date?: string;
  tags?: string[];
  id?: string;
  description?: string;
  author?: string;
  authorRole?: string;
  authorImg?: string;
};

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  id: string;
  description: string;
};

const POSTS_DIR = path.join(process.cwd(), "posts");

/** Slugs are restricted so a URL param can never escape POSTS_DIR. */
const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/i;

/**
 * Reads the raw markdown of a single post, or returns null if the slug is
 * invalid or no such post exists.
 */
export async function readPost(slug: string): Promise<string | null> {
  if (!SLUG_RE.test(slug)) return null;

  try {
    return await readFile(path.join(POSTS_DIR, `${slug}.md`), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

/**
 * Reads every markdown file in /posts and returns its frontmatter summary,
 * sorted alphabetically by title.
 */
export async function getPosts(): Promise<PostSummary[]> {
  const files = await readdir(POSTS_DIR, { withFileTypes: true });

  const postFiles = files
    .filter((file) => file.isFile() && file.name.endsWith(".md"))
    .map((file) => file.name);

  const posts = await Promise.all(
    postFiles.map(async (filename) => {
      const content = await readFile(path.join(POSTS_DIR, filename), "utf8");
      const frontmatter = matter(content).data as PostFrontmatter;
      const slug = filename.replace(/\.md$/, "");

      return {
        slug,
        title: frontmatter.title ?? slug,
        date: frontmatter.date ?? "",
        tags: frontmatter.tags ?? [],
        id: frontmatter.id ?? slug,
        description: frontmatter.description ?? "",
      };
    }),
  );

  return posts.sort((a, b) => a.title.localeCompare(b.title));
}

/** Splits a search query into lowercase keywords. */
export function toKeywords(query: string | null): string[] {
  return (query ?? "").trim().toLowerCase().split(/\s+/).filter(Boolean);
}
