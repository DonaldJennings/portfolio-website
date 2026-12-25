# Routing

Next.js 16 App Router. All routes live under `src/app/`.

---

## Route Map

```mermaid
graph LR
    Root["/"]

    Root --> Blog["/blog"]
    Blog --> BlogSlug["/blog/[slug]"]

    Root --> Projects["/projects"]
    Projects --> ProjectSlug["/projects/[slug]"]

    Root --> About["/about"]
    Root --> Contact["/contact"]

    Root --> API["/api"]
    API --> APIEducation["/api/education"]
    API --> APIExperience["/api/experience"]
    API --> APIPublications["/api/publications"]
```

---

## Public Routes

| Route | File | Rendering | Notes |
|---|---|---|---|
| `/` | `app/page.tsx` | SSG | Home — hero, experience, education sections |
| `/blog` | `app/blog/page.tsx` | SSG | Blog listing with client-side tag/search filter |
| `/blog/[slug]` | `app/blog/[slug]/page.tsx` | SSG | Individual post; `generateStaticParams` builds all slugs |
| `/projects` | `app/projects/page.tsx` | SSG | Projects listing |
| `/projects/[slug]` | `app/projects/[slug]/page.tsx` | SSG | Individual project; `generateStaticParams` |
| `/about` | `app/about/page.tsx` | SSG | Profile, skills, awards, certifications |
| `/contact` | `app/contact/page.tsx` | SSG | Contact form |

---

## Modal Overlay Routes (Parallel Slots)

The `@modal` parallel route slot intercepts navigation to blog/project pages when the user clicks from the listing page, rendering the post as an overlay instead of a full navigation.

```mermaid
sequenceDiagram
    participant User
    participant Listing as /blog or /projects
    participant Modal as @modal slot
    participant Full as /blog/[slug] (full page)

    User->>Listing: Click post card
    Listing->>Modal: Next.js intercepts with (.)blog/[slug]
    Modal-->>User: Renders post as overlay (no page nav)

    User->>Full: Open URL directly / share link
    Full-->>User: Renders full standalone page
```

| Intercepting Route | File | Intercepts |
|---|---|---|
| `@modal/(.)blog/[slug]` | `app/@modal/(.)blog/[slug]/page.tsx` | `/blog/[slug]` from listing |
| `@modal/(.)projects/[slug]` | `app/@modal/(.)projects/[slug]/page.tsx` | `/projects/[slug]` from listing |
| `@modal/default.tsx` | `app/@modal/default.tsx` | Returns `null` (no active modal) |

---

## API Routes

| Route | Method | Auth | Purpose |
|---|---|---|---|
| `/api/education` | `GET` | None | Public — returns `education[]` from store |
| `/api/experience` | `GET` | None | Public — returns `experience[]` from store |
| `/api/publications` | `GET` | None | Public — returns `publications[]` from store |
