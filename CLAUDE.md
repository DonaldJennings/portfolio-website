# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev           # Dev server
npm run build         # Production build
npm run start         # Serve the production build
npm run lint          # ESLint
npm run typecheck     # next typegen && tsc --noEmit
npm run format        # Prettier (writes in place)
npm run format:check  # Prettier (check only)
```

No test runner is configured.

Netlify installs without dev dependencies, so anything `next build` needs (Tailwind, TypeScript, `@types/*`) belongs in `dependencies`.

## Architecture

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, next-mdx-remote, Netlify.

```
src/
  app/          # Routes, layout, globals.css, sitemap.ts, robots.ts
  components/   # All components, one flat folder
  content/      # site.ts, blog/*.mdx, projects/*.mdx
  lib/          # content.ts (loaders), mdx.tsx (MDX compile), vortexField.ts (hero animation)
public/         # images/, favicon.svg, __forms.html
```

Routes: `/`, `/work`, `/research`, `/projects`, `/projects/[slug]`, `/blog`, `/blog/[slug]`. `/about` redirects to `/work` and `/contact` to `/#contact` (`next.config.ts`). The `[slug]` routes are generated statically and call `notFound()` for unknown slugs. Do not set `dynamicParams = false`: on Netlify's runtime it returns a 500 instead of a 404.

## Content system

- `src/content/site.ts` is typed plain data (identity, career, research, publications, qualifications, tools) and is safe to import in client components.
- `src/lib/content.ts` is server only. It reads the MDX files from disk and exposes `getPosts`, `getPost`, `getProjects` and `getProject`. Frontmatter is validated strictly: unknown or invalid fields throw. Results are cached in production only.
- Posts with `draft: true` are filtered out in every environment. Projects have no draft state.
- `src/lib/mdx.tsx` compiles MDX bodies with `remark-gfm` and `rehype-pretty-code`. Rendered MDX is wrapped in the `article` class.

See README.md for how to add content.

## Component conventions

- Server components by default. `'use client'` only where there is interaction: `SiteHeader`, `CareerTimeline`, `StormField`, `ContactForm`.
- `src/components/*.tsx`, PascalCase, one default export per file. No sub-folders or barrel files.
- Reuse `Section`, `PageIntro`, `Facts` and `TextLink` for page structure.
- Take content from `@/content/site` or `@/lib/content` where it exists there.
- `next/image` with real alt text and `sizes`; `next/link` for internal links.
- Comments only where the reason is not obvious.
- Accessibility: 4.5:1 contrast, visible focus, 44px targets, no sideways page scroll at 360px, respect `prefers-reduced-motion`.

## Contact form

Netlify Forms with the Next.js runtime. `public/__forms.html` declares the form and `ContactForm` posts URL-encoded data to `/__forms.html`, never to a page route. Field names, including the `bot-field` honeypot, must match in both. Delivery can only be checked on a Netlify deploy.

## Styling

Tailwind 4, configured in `src/app/globals.css`. The site is dark only: black page, white text, muted greys and one blue accent family called Ice. No gradients, glows or fade-in animations in the design.

| Token                                  | Use                        |
| -------------------------------------- | -------------------------- |
| `page`, `surface`, `raised`, `control` | Backgrounds                |
| `line`, `field`                        | Dividers and input borders |
| `ink`, `body`, `muted`, `subtitle`     | Text                       |
| `ice-1` to `ice-5`                     | Accent, dark to light      |

Font: Host Grotesk, loaded with `next/font` in `src/app/layout.tsx`.

Shared classes: `wrap` (page width and gutters), `split` (two columns that stack), `h1`, `h2`, `h3`, `lead`, `prose-body`, `link` (links inside a sentence), `article` (rendered MDX). Arbitrary values are fine for `clamp()` sizes.

Prettier: single quotes, semicolons, trailing commas, 100-character lines, LF.
