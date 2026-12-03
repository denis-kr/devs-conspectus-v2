import { CheckIcon } from "@heroicons/react/20/solid";
import cx from "classnames";
import { Page } from "~/components/page";

type Topic = { title: string; url: string; done: boolean };

const topics: Topic[] = [
  {
    title: "Bogdan ChatGPT course",
    url: "https://www.udemy.com/course/chatgpt-ai-openai-ru/",
    done: true,
  },
  {
    title:
      "Урок: клон Codex и Claude за 1 час. Что такое агент, модель, инференс",
    url: "https://youtu.be/ItAgfR-l-_k?si=HmJaPRfF2kGqf7UK",
    done: false,
  },
  {
    title: "Backend Samurai",
    url: "https://it-incubator.by/education/back-end",
    done: false,
  },
];

export default function Learning() {
  const doneCount = topics.filter((topic) => topic.done).length;

  return (
    <Page
      margin={
        <p>
          {doneCount} of {topics.length} topics done
        </p>
      }
    >
      <h1 className="display text-[clamp(3.5rem,9vw,6.5rem)]">Learning</h1>
      <p className="mt-8 text-lg text-pencil">
        What I&apos;m studying now. Checked ones are finished.
      </p>

      <ul className="mt-10 divide-y divide-grid border-y border-grid">
        {topics.map((topic) => (
          <li key={topic.title} className="flex gap-4 py-4">
            <span
              aria-hidden="true"
              className={cx(
                "mt-1 flex size-5 shrink-0 items-center justify-center rounded-[3px] border-2",
                topic.done ? "border-ink bg-ink text-paper" : "border-rule",
              )}
            >
              {topic.done ? <CheckIcon className="size-4" /> : null}
            </span>
            <div className="min-w-0">
              <p className="text-lg leading-snug font-semibold">
                <span className="sr-only">
                  {topic.done ? "Done: " : "To do: "}
                </span>
                {topic.title}
              </p>
              <a
                href={topic.url}
                target="_blank"
                rel="noreferrer"
                className="mt-0.5 inline-block text-sm break-all text-pencil underline decoration-rule underline-offset-2 hover:text-ink hover:decoration-ink"
              >
                {topic.url.replace(/^https?:\/\//, "")}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Page>
  );
}
