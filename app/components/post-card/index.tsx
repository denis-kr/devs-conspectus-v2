import { Link } from "react-router";
import type { ReactNode } from "react";

type CardProps = {
  description: string;
  title: string;
  slug: string;
  date: string;
  tags: string[];
  /** Lowercase keywords to mark in the title and description. */
  keywords?: string[];
};

/** Wraps every keyword occurrence in a highlighter mark. */
function highlight(text: string, keywords: string[]): ReactNode {
  if (keywords.length === 0) return text;
  const escaped = keywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "gi"));
  return parts.map((part, i) =>
    keywords.includes(part.toLowerCase()) ? (
      <mark key={i} className="marker">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

/** One note in a list: title, summary, tags and date. */
export function Card({
  date,
  description,
  title,
  slug,
  tags,
  keywords = [],
}: CardProps) {
  return (
    <article className="group relative py-7">
      <h3 className="text-2xl leading-tight font-bold [font-variation-settings:'wdth'_85]">
        <Link
          to={slug}
          className="underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-rule"
        >
          <span className="absolute inset-0" />
          {highlight(title, keywords)}
        </Link>
      </h3>
      {description ? (
        <p className="mt-2 line-clamp-2 text-pencil">
          {highlight(description, keywords)}
        </p>
      ) : null}
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-pencil">
        {date ? <time>{date}</time> : null}
        {tags.length > 0 ? <span>{tags.join(", ")}</span> : null}
      </p>
    </article>
  );
}
