# Architecture Overview

A Next.js 16 (App Router) portfolio site with a single-file JSON content store, SSG-first rendering, and pluggable canvas backdrop effects.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, TypeScript 5 |
| Styling | Tailwind CSS 4, Framer Motion 12 |
| Content | next-mdx-remote 6, rehype-pretty-code |
| Icons | lucide-react |
| Deployment | Netlify (`@netlify/plugin-nextjs`) |
| Analytics | @vercel/analytics |
| Fonts | Space Grotesk, JetBrains Mono (Google Fonts) |

---

## High-Level System Diagram

```mermaid
graph TD
    subgraph Client["Browser"]
        UI[React UI]
        Canvas[Canvas Effects<br/>Matrix / NodeGraph / Starfield]
        Theme[Theme Context<br/>color scheme + backdrop]
    end

    subgraph NextJS["Next.js 16 (App Router)"]
        SSG[Static Pages<br/>blog • projects • home]
        SR[Server Routes<br/>about • contact]
        API[API Routes<br/>/api/education • etc.]
    end

    subgraph Data["Data Layer"]
        JSON[(content.json<br/>single source of truth)]
        Helpers[Query Helpers<br/>devblog.ts • projects.ts]
        MDX[MDX Compiler<br/>compileMDX.tsx]
    end

    UI --> NextJS
    NextJS --> Data
    Data --> JSON
    Helpers --> JSON
    MDX --> JSON
    SSG -->|generateStaticParams| Helpers
```

---

## Key Architectural Decisions

### 1. Single JSON Source of Truth
All content (posts, projects, experience, education, profile, etc.) lives in `src/data/content.json`. In production this file is webpack-bundled so Netlify serverless functions can access it without filesystem reads. In dev it reads from disk.

### 2. SSG-First Content Pages
Blog and project pages use `generateStaticParams()` — every post is pre-built to static HTML at build time. No server rendering required for content delivery.

### 3. Parallel Routes for Modal Overlays
`/blog/[slug]` and `/projects/[slug]` are intercepted by `@modal` parallel slots. Clicking a card from the listing page renders the post as a modal overlay rather than navigating away. Sharing the direct URL loads the full page.

### 4. Content Edited in the Repo
There is no CMS. Content changes are commits to `content.json`, and Netlify rebuilds the site when they are merged.

### 5. Atomic Design Component Hierarchy
Components are organised atoms → molecules → organisms → pages. See [`components.md`](./components.md) for the full hierarchy.

### 6. Theme as CSS Variables
The active color scheme and backdrop are managed in `ThemeContext`. The context writes `data-color-scheme` and `data-mode` attributes to `<html>`, which CSS variables pick up. No class toggling needed.

---

## Repository Layout

```
src/
├── app/                  # Next.js App Router (routes, layouts, API)
│   ├── @modal/           # Parallel slot — intercepted blog/project overlays
│   ├── api/              # Serverless API routes
│   ├── blog/             # Blog listing + [slug] post pages
│   ├── projects/         # Projects listing + [slug] post pages
│   ├── about/            # About page
│   ├── contact/          # Contact page
│   ├── layout.tsx        # Root layout (fonts, providers, NavBar)
│   └── page.tsx          # Home page
├── components/           # Atomic design hierarchy
│   ├── atoms/            # ~36 base UI primitives
│   ├── molecules/        # ~21 composed components
│   ├── organisms/        # ~30 feature-level sections
│   ├── pages/            # ~13 full-page layouts
│   └── context/          # ThemeContext
├── hooks/                # Canvas animation hooks + scroll
├── lib/                  # Business logic, helpers, themes
│   ├── content/          # Content store types and reader
│   ├── compileMDX.tsx    # MDX compiler
│   ├── themes.ts         # Color schemes + backdrop definitions
│   ├── devblog.ts        # Blog query helpers
│   └── projects.ts       # Project query helpers
├── data/
│   └── content.json      # ← single source of truth
```

---

## Environment Variables

| Variable | Required In | Purpose |
|---|---|---|
| `NEXT_PUBLIC_BASE_URL` | Both | Canonical site URL |

---

## Build & Deploy

```bash
npm run dev        # Turbopack dev server
npm run build      # SSG production build
npm run start      # Production server
npm run lint       # ESLint
npm run format     # Prettier (single quotes, semicolons, 100-char, LF)
```

Deployed to **Netlify** via `@netlify/plugin-nextjs`. Static pages served from CDN; API routes become Netlify Functions.
