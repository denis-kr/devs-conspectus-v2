import { Link } from "react-router";
import type { Route } from "./+types/posts";
import { Search } from "../components/search";
import { Card } from "~/components/post-card";
import { Page } from "~/components/page";
import { getPosts, toKeywords } from "~/utils/posts.server";

export async function loader({ url }: Route.LoaderArgs) {
  const query = url.searchParams.get("q")?.trim() ?? "";
  const keywords = toKeywords(query);
  const posts = await getPosts();

  const filteredPosts =
    keywords.length === 0
      ? posts
      : posts.filter((post) => {
          const haystack = `${post.title} ${post.description}`.toLowerCase();
          return keywords.some((keyword) => haystack.includes(keyword));
        });

  return { posts: filteredPosts, query, keywords, total: posts.length };
}

export default function Posts({ loaderData }: Route.ComponentProps) {
  const { posts, query, keywords, total } = loaderData;

  return (
    <Page
      margin={
        <p aria-live="polite">
          {query
            ? `${posts.length} of ${total} notes match “${query}”`
            : `${total} notes, A–Z`}
        </p>
      }
    >
      <h1 className="display text-[clamp(3.5rem,9vw,6.5rem)]">Posts</h1>
      <Search formClasses="mt-8" />

      {posts.length > 0 ? (
        <div className="mt-8 divide-y divide-grid border-y border-grid">
          {posts.map((post) => (
            <Card key={post.slug} {...post} keywords={keywords} />
          ))}
        </div>
      ) : (
        <div className="mt-12 max-w-xl">
          <p className="text-xl font-semibold">
            No notes mention “{query}” yet.
          </p>
          <p className="mt-2 text-pencil">
            Search looks at titles and summaries. Try a shorter word, or{" "}
            <Link
              to="/posts"
              className="font-semibold text-ink underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink"
            >
              see all notes
            </Link>
            .
          </p>
        </div>
      )}
    </Page>
  );
}
