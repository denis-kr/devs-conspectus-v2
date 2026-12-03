import { Form, useSearchParams } from "react-router";
import cx from "classnames";

type SearchProps = {
  action?: string;
  formClasses?: string;
};

export function Search({ action, formClasses }: SearchProps) {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";

  return (
    <Form
      method="get"
      action={action}
      role="search"
      className={cx(
        "flex w-full max-w-xl items-end gap-3 border-b-2 border-ink pb-1",
        formClasses,
      )}
    >
      <label htmlFor="search-notes" className="sr-only">
        Search notes
      </label>
      <input
        id="search-notes"
        name="q"
        type="search"
        required
        defaultValue={query}
        placeholder="Search notes, e.g. loader"
        className="min-w-0 flex-auto bg-transparent py-1.5 text-lg text-ink placeholder:text-pencil/70 focus:outline-none"
      />
      <button
        type="submit"
        className="mb-1 flex-none rounded-sm bg-ink px-4 py-1.5 text-sm font-semibold text-paper hover:bg-ink/85"
      >
        Search
      </button>
    </Form>
  );
}
