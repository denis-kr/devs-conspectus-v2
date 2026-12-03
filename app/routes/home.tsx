import { Link } from "react-router";
import type { Route } from "./+types/home";
import { Search } from "../components/search";
import { Page } from "../components/page";
import { getPosts, type PostSummary } from "../utils/posts.server";

export async function loader() {
  return { posts: await getPosts() };
}

/** Groups posts under the first letter of their title, like a book index. */
function groupByLetter(posts: PostSummary[]) {
  const groups = new Map<string, PostSummary[]>();
  for (const post of posts) {
    const letter = post.title.charAt(0).toUpperCase();
    groups.set(letter, [...(groups.get(letter) ?? []), post]);
  }
  return [...groups.entries()];
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { posts } = loaderData;

  return (
    <Page
      margin={
        <p className="max-w-[16rem]">
          A conspectus is a condensed summary of a subject. I use these to
          improve my learning.
        </p>
      }
    >
      <h1 className="display text-[clamp(3rem,12vw,6.75rem)]">
        Dev&apos;s
        <br />
        Conspectus
      </h1>
      <p className="mt-8 text-lg text-pencil sm:text-xl/8">
        Short, structured notes on the ideas worth keeping from books,
        tutorials, articles and real projects. Written as a reference to come
        back to, not a feed to scroll.
      </p>
      <Search action="/posts" formClasses="mt-10" />

      <section aria-labelledby="index-heading" className="mt-20">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="index-heading"
            className="text-3xl font-extrabold [font-variation-settings:'wdth'_75]"
          >
            Index
          </h2>
          <p className="text-sm text-pencil">
            {posts.length} {posts.length === 1 ? "note" : "notes"}, A–Z
          </p>
        </div>
        <div className="mt-6">
          {groupByLetter(posts).map(([letter, group]) => (
            <div
              key={letter}
              className="grid grid-cols-[2rem_minmax(0,1fr)] border-t border-grid py-3"
            >
              <span
                aria-hidden="true"
                className="pt-1 text-sm font-bold text-pencil"
              >
                {letter}
              </span>
              <ul>
                {group.map((post) => (
                  <li key={post.slug}>
                    <Link
                      to={`/posts/${post.slug}`}
                      className="group flex items-baseline gap-3 py-1.5"
                    >
                      <span className="text-lg font-semibold group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                        {post.title}
                      </span>
                      <span className="leader" aria-hidden="true" />
                      <span className="shrink-0 text-sm text-pencil">
                        {post.tags.join(", ")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link
          to="/posts"
          className="mt-6 inline-block font-semibold underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink"
        >
          Browse all notes with summaries
        </Link>
      </section>
    </Page>
  );
}
