# donaldjennings.dev

The portfolio site of Donald Jennings. It is built with Next.js (App Router), React, TypeScript and Tailwind CSS, and deployed on Netlify.

Pages: Home, Work, Research, Projects and Blog, with one page for each project and published post.

## Commands

Node 22 is set in `.nvmrc` (20.9 or later works).

```bash
npm install
npm run dev           # development server
npm run build         # production build
npm run start         # serve the production build
npm run lint          # ESLint
npm run typecheck     # generate route types, then run TypeScript
npm run format        # Prettier, writes in place
npm run format:check  # Prettier, check only
```

There are no automated tests.

## Editing content

### Add a project

Create `src/content/projects/<slug>.mdx`. The file name is the address: `/projects/<slug>`.

```mdx
---
title: 'Project name'
date: '2026-01-31'
summary: 'One or two sentences.'
status: 'wip' # live, wip or archived
role: 'solo' # solo or team
order: 9 # lower numbers come first
featured: false
stack:
  - 'C++'
image: '/images/project.png' # optional
imageAlt: 'What the image shows' # required with image
---

The write-up, in Markdown or MDX.
```

Other optional fields are `repoUrl`, `demoUrl`, `demoLabel`, `problem`, `highlights` (a list) and `diagram` (an image path).

The home page shows the first two projects with `featured: true` in large form, followed by the next four of the remaining projects.

### Publish a post

Posts are in `src/content/blog/`. A post has `title`, `date`, `summary`, `tags`, and optionally `image` and `draft`.

A post with `draft: true` is hidden everywhere, including the development server. To publish it, remove that line (and check the `date`).

A missing, misspelled or invalid frontmatter field stops the build with an error that names the file and field.

### Career, research and other copy

Edit `src/content/site.ts`. It holds the name and introduction, the career timeline (`career`), the Work and Research text, publications, qualifications, tools and the contact introduction. A few headings and labels are written directly in the pages under `src/app/`.

In `career`, `start` and `end` are fractional years that position the timeline bars, and `end: null` means ongoing.

The home page turns the words "ACM Middleware 2024" in the research text into a link to the paper.

### Images

Put images in `public/images/` and refer to them as `/images/<name>`. Give each one descriptive alt text where the field or component asks for it. The portrait on the home page and the team photo on the Work page are referenced directly in `src/app/page.tsx` and `src/app/work/page.tsx`.

## Deployment

Netlify builds the site with `npm run build`, as set in `netlify.toml`. Redirects and security headers are in `next.config.ts`.

## Contact form

The form uses Netlify Forms. `public/__forms.html` declares it so that Netlify can detect it at deploy time, and `src/components/ContactForm.tsx` posts to that file. If you change a field, change both.

In the Netlify UI:

1. Enable form detection under Forms, then deploy again.
2. Add an email notification for the `contact` form. The recipient is set only in Netlify, not in this repository.

Submissions cannot be delivered from a local server. After a deploy that changes the form, send a test message and confirm that it appears in Netlify.
