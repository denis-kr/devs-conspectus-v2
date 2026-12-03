# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Dev's Conspectus" — a personal notes/blog site built with React Router v8 in framework mode (SSR + partial prerendering), Tailwind CSS v4, and markdown posts read from disk. Package manager is **pnpm**.

## Commands

```bash
pnpm dev          # dev server with HMR at http://localhost:5173
pnpm build        # production build into build/client and build/server
pnpm start        # serve the production build (react-router-serve)
pnpm typecheck    # react-router typegen && tsc — run after adding/renaming routes
pnpm lint         # eslint .
pnpm prettier     # prettier --write .
```

There is no test setup yet (planned: Vitest for unit, Cypress for e2e — see `TODO.txt`).

A husky pre-commit hook runs `lint-staged` (eslint --fix + prettier on staged files). ESLint forbids `console.log` (only `warn`/`error` allowed).

## Architecture

- **Routing is config-based**, in `app/routes.ts` (not file-based). Every route is nested under the layout route `components/layout/index.tsx` (header/footer + `<Outlet/>`). Route modules import their types from `./+types/<route>`, which are generated into `.react-router/` by `react-router typegen`.
- **Posts are markdown files in `/posts`** with gray-matter frontmatter (`title`, `id`, `description`, `date`, `tags`). The filename (minus `.md`) is the slug used in `/posts/:id`.
  - `app/utils/posts.server.ts` lists posts (reads `process.cwd()/posts`) and is used by the `/posts` loader, which filters by the `?q=` search param over title + description.
  - `app/routes/post.tsx` reads a single file via a path relative to `import.meta.url` and renders it with `react-markdown` + `rehype-highlight`. h2/h3 get ids via `slugify`, and `app/utils/headings.ts` builds the side "Outline" from the raw markdown — both must use the same `slugify` so anchors match.
  - Posts are read at request time, so the production Docker image copies `/posts` alongside `build/`.
- **Prerendering** is a hardcoded list in `react-router.config.ts` (`ssr: true` plus `prerender()`); new posts are not prerendered unless added there.
- **Errors**: `app/root.tsx` `ErrorBoundary` wraps the `Error` component in `RootLayout` (404 vs generic). Loaders throw `Response` objects with status codes.
- **Page layout**: route components render inside `<Page margin={...}>` (`app/components/page`), a "sheet of paper on a desk" layout where `margin` is the side panel.
- **Styling**: Tailwind v4 configured in CSS (`app/app.css`, no tailwind.config). The theme defines semantic colors — `canvas`, `paper`, `grid`, `rule`, `ink`, `pencil`, `highlight` — backed by CSS variables with a dark-mode override; use these instead of raw Tailwind palette colors. Custom classes like `desk`, `sheet`, `side`, `display`, `notes`, `doc-outline` live in `app.css`. `classnames` (imported as `cx`) for conditional classes.
- **Build**: Vite with the React Compiler (`babel-plugin-react-compiler` via `vite-plugin-babel`), so manual `useMemo`/`useCallback` is generally unnecessary. `~/*` aliases `app/*`.
