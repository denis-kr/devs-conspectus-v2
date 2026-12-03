# Dev's Conspectus

> A conspectus is a condensed summary of a subject.

**Dev's Conspectus** is a personal notes site: short, structured notes on the ideas worth keeping from books, tutorials, articles and real projects. It's meant to be a reference you come back to, not a feed you scroll.

The design looks like a sheet of paper on a desk. Each page is a "sheet", with a margin column for side notes and outlines, and there's a matching dark mode.

## Features

- **Markdown notes**: every note is a `.md` file in [`posts/`](posts), with frontmatter for the title, description, date and tags.
- **A–Z index**: the home page lists all notes grouped by first letter, like the index at the back of a book.
- **Search**: filter notes by title and description (`/posts?q=...`).
- **Note outline**: each note gets a side outline built from its `##` and `###` headings, with anchor links.
- **Syntax highlighting** for code blocks via `rehype-highlight`.
- **Learning tracker**: a `/learning` page listing the courses and topics I'm studying now.
- **SSR + prerendering**: pages are server-rendered, and the main routes are prerendered at build time.
- **Light and dark themes** built on semantic color tokens.

## Tech stack

| Area      | Tools                                                                                  |
| --------- | -------------------------------------------------------------------------------------- |
| Framework | [React Router v8](https://reactrouter.com) (framework mode), React 19 + React Compiler |
| Styling   | Tailwind CSS v4 (CSS-first config), `@tailwindcss/typography`, Headless UI, Heroicons  |
| Content   | `gray-matter`, `react-markdown`, `rehype-highlight`                                    |
| Tooling   | Vite, TypeScript, ESLint, Prettier, Husky + lint-staged, pnpm                          |
| Deploy    | Docker (Node 24 Alpine)                                                                |

## Getting started

You need Node.js 22 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

The app runs at <http://localhost:5173>.

### Scripts

| Command          | What it does                                            |
| ---------------- | ------------------------------------------------------- |
| `pnpm dev`       | Dev server with HMR                                     |
| `pnpm build`     | Production build into `build/client` and `build/server` |
| `pnpm start`     | Serve the production build                              |
| `pnpm typecheck` | Generate route types and run `tsc`                      |
| `pnpm lint`      | Run ESLint                                              |
| `pnpm prettier`  | Format the codebase                                     |

A pre-commit hook runs ESLint and Prettier on staged files.

## Writing a note

Create a markdown file in `posts/`. The filename (without `.md`) becomes the URL slug, so `posts/react.md` is served at `/posts/react`.

```markdown
---
title: "React Router Data Loading"
id: "rr-data-loading"
description: "One or two sentences shown in the index and search results."
date: "May-04-2026"
tags: ["react", "react-router"]
---

# Data Loading

## Client-side rendering

...
```

`##` and `###` headings appear in the note's outline.

Notes are read from disk at request time, so a new note shows up without a rebuild. To prerender it as static HTML as well, add its path to the list in [`react-router.config.ts`](react-router.config.ts).

## Project structure

```
app/
├── components/       # layout, header, footer, page (sheet + margin), search, post-card, error
├── routes/           # home, posts (list + search), post (single note), learning, not-found
├── utils/            # posts.server.ts (reads posts/), headings.ts (outline + slugify)
├── app.css           # Tailwind theme: colors, "desk/sheet" layout classes, dark mode
├── root.tsx          # document shell + error boundary
└── routes.ts         # route config
posts/                # markdown notes
react-router.config.ts  # SSR + prerender list
```

## Deployment

Build and run the Docker image:

```bash
docker build -t devs-conspectus .
docker run -p 3000:3000 devs-conspectus
```

The image contains the server build and the `posts/` folder, because notes are loaded at runtime. Any platform that runs Docker or Node can host it.

## Roadmap

- Pagination for the notes list
- Filtering by tags
- Tests: Vitest for unit tests, Cypress for end-to-end
- SEO pass
