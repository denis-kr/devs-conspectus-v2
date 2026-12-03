import type { ReactNode } from "react";

type PageProps = {
  /** Side panel beside the sheet on wide screens, above it on small ones. */
  margin?: ReactNode;
  children: ReactNode;
};

/** A single sheet of paper on the desk, with an optional side panel. */
export function Page({ margin, children }: PageProps) {
  return (
    <div className="desk">
      <aside className="side">{margin}</aside>
      <div className="page-stack">
        <div className="ruler hidden sm:block" aria-hidden="true" />
        <div className="sheet">{children}</div>
      </div>
    </div>
  );
}
