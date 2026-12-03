import { Link } from "react-router";
import { Page } from "../page";

/**
 * @param props.is404 - When true, shows 404-specific title, description, and code. Otherwise shows generic error content.
 * @returns A styled error page component.
 */
export function Error({ is404 = false }: { is404?: boolean }) {
  const title = is404 ? "404" : "Error";
  const heading = is404
    ? "This page isn’t in the notes."
    : "This page failed to load.";
  const description = is404
    ? "The link may be out of date, or the note was renamed. Search the notes or start from the index."
    : "Something went wrong on the server. Reload the page, or go back to the index.";

  return (
    <Page margin={<p>{is404 ? "Page not found" : "Server error"}</p>}>
      <p aria-hidden="true" className="display text-[clamp(5rem,16vw,9rem)]">
        {title}
      </p>
      <h1 className="mt-6 text-3xl font-bold [font-variation-settings:'wdth'_85]">
        {heading}
      </h1>
      <p className="mt-3 max-w-[56ch] text-lg text-pencil">{description}</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/"
          className="rounded-sm bg-ink px-4 py-2 text-sm font-semibold text-paper hover:bg-ink/85"
        >
          Go to the index
        </Link>
        <Link
          to="/posts"
          className="px-1 py-2 text-sm font-semibold underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink"
        >
          Search notes
        </Link>
      </div>
    </Page>
  );
}
