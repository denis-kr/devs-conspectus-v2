import type { Route } from "./+types/post";
import Markdown from "react-markdown";
import matter from "gray-matter";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import { Link } from "react-router";
import { Page } from "~/components/page";
import { extractHeadings, slugify, textOf } from "~/utils/headings";
import { readPost } from "~/utils/posts.server";

export async function loader({ params }: Route.LoaderArgs) {
  const id = params.id;
  if (!id) throw new Response("Post not found", { status: 404 });

  let markdown: string | null;

  try {
    markdown = await readPost(id);
  } catch {
    throw new Response("Something went wrong", { status: 500 });
  }

  if (markdown === null) {
    throw new Response("Post not found", { status: 404 });
  }

  const { content, data } = matter(markdown);

  return {
    content,
    date: typeof data.date === "string" ? data.date : "",
    tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
  };
}

export default function Post({ loaderData }: Route.ComponentProps) {
  const { content, date, tags } = loaderData;
  const headings = extractHeadings(content);

  return (
    <Page
      margin={
        <div className="flex flex-col gap-6">
          <Link
            to="/posts"
            className="font-semibold text-ink underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink"
          >
            All notes
          </Link>
          {headings.length > 0 ? (
            <nav aria-label="Outline" className="doc-outline hidden xl:block">
              <p className="mb-2 font-semibold text-ink">Outline</p>
              <ul>
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`} data-depth={heading.depth}>
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      }
    >
      {date || tags.length > 0 ? (
        <p className="mb-8 flex flex-wrap gap-x-4 text-sm text-pencil">
          {date ? <time>{date}</time> : null}
          {tags.length > 0 ? <span>{tags.join(", ")}</span> : null}
        </p>
      ) : null}
      <article className="notes prose">
        <Markdown
          rehypePlugins={[rehypeHighlight]}
          components={{
            h2: ({ children }) => (
              <h2 id={slugify(textOf(children))}>{children}</h2>
            ),
            h3: ({ children }) => (
              <h3 id={slugify(textOf(children))}>{children}</h3>
            ),
          }}
        >
          {content}
        </Markdown>
      </article>
    </Page>
  );
}
