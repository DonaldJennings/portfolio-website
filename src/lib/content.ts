// Server only: reads src/content/{blog,projects}/*.mdx from disk at build time.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  image?: string;
  draft: boolean;
  readingMinutes: number;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  repoUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
  status: 'live' | 'wip' | 'archived';
  role: 'solo' | 'team';
  stack: string[];
  featured: boolean;
  order: number;
  problem?: string;
  highlights: string[];
  diagram?: string;
  body: string;
};

const POST_FIELDS = ['title', 'date', 'summary', 'tags', 'image', 'draft'];
const PROJECT_FIELDS = [
  'title',
  'date',
  'summary',
  'image',
  'imageAlt',
  'repoUrl',
  'demoUrl',
  'demoLabel',
  'status',
  'role',
  'stack',
  'featured',
  'order',
  'problem',
  'highlights',
  'diagram',
];

/** One MDX file's frontmatter, with accessors that name the file and field when they fail. */
function readEntry(dir: string, file: string, allowed: string[]) {
  const where = `src/content/${dir}/${file}`;
  const source = fs.readFileSync(path.join(process.cwd(), 'src', 'content', dir, file), 'utf8');
  const { data, content } = matter(source);
  const fail = (field: string, problem: string): never => {
    throw new Error(`${where}: frontmatter field "${field}" ${problem}`);
  };

  for (const field of Object.keys(data)) {
    if (!allowed.includes(field)) fail(field, `is not recognised (use ${allowed.join(', ')})`);
  }

  const optionalString = (field: string): string | undefined => {
    const value: unknown = data[field];
    if (value === undefined || value === null) return undefined;
    if (typeof value !== 'string' || !value.trim()) return fail(field, 'must be non-empty text');
    return value.trim();
  };

  return {
    slug: file.replace(/\.mdx$/, ''),
    body: content.trim(),
    fail,
    optionalString,
    string: (field: string) => optionalString(field) ?? fail(field, 'is required'),
    date(field: string): string {
      // Read the text as written: YAML turns 2024-02-30 into a Date for 1 March.
      const text = source.match(
        new RegExp(`^${field}:[ \\t]*['"]?(.*?)['"]?[ \\t\\r]*$`, 'm'),
      )?.[1];
      if (
        !text ||
        !/^\d{4}-\d{2}-\d{2}$/.test(text) ||
        Number.isNaN(Date.parse(text)) ||
        new Date(text).toISOString().slice(0, 10) !== text
      ) {
        return fail(field, 'must be a real date written YYYY-MM-DD');
      }
      return text;
    },
    strings(field: string): string[] {
      const value: unknown = data[field] ?? [];
      if (!Array.isArray(value) || value.some(item => typeof item !== 'string')) {
        return fail(field, 'must be a list of text (quote items that contain a colon)');
      }
      return value as string[];
    },
    boolean(field: string): boolean {
      const value: unknown = data[field] ?? false;
      return typeof value === 'boolean' ? value : fail(field, 'must be true or false');
    },
    number(field: string): number {
      const value: unknown = data[field];
      return typeof value === 'number' && Number.isFinite(value)
        ? value
        : fail(field, 'must be a number');
    },
    oneOf<T extends string>(field: string, options: readonly T[]): T {
      const value: unknown = data[field];
      return options.includes(value as T)
        ? (value as T)
        : fail(field, `must be one of ${options.join(', ')}`);
    },
  };
}

function readDir<T>(
  dir: string,
  fields: string[],
  parse: (entry: ReturnType<typeof readEntry>) => T,
): T[] {
  return fs
    .readdirSync(path.join(process.cwd(), 'src', 'content', dir))
    .filter(file => file.endsWith('.mdx'))
    .sort()
    .map(file => parse(readEntry(dir, file, fields)));
}

// Cached in production only, so that edits show up without restarting the dev server.
function memo<T>(load: () => T): () => T {
  let cached: T | undefined;
  return () => {
    if (process.env.NODE_ENV !== 'production') return load();
    return (cached ??= load());
  };
}

const allPosts = memo(() =>
  readDir('blog', POST_FIELDS, (entry): Post => {
    const words = entry.body.split(/\s+/).filter(Boolean).length;
    return {
      slug: entry.slug,
      title: entry.string('title'),
      date: entry.date('date'),
      summary: entry.string('summary'),
      tags: entry.strings('tags'),
      image: entry.optionalString('image'),
      draft: entry.boolean('draft'),
      readingMinutes: Math.max(1, Math.ceil(words / 200)),
      body: entry.body,
    };
  })
    .filter(post => !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date)),
);

const allProjects = memo(() =>
  readDir('projects', PROJECT_FIELDS, (entry): Project => {
    const image = entry.optionalString('image');
    const imageAlt = entry.optionalString('imageAlt');
    if (image && !imageAlt) entry.fail('imageAlt', 'is required when there is an image');
    return {
      slug: entry.slug,
      title: entry.string('title'),
      date: entry.date('date'),
      summary: entry.string('summary'),
      image,
      imageAlt,
      repoUrl: entry.optionalString('repoUrl'),
      demoUrl: entry.optionalString('demoUrl'),
      demoLabel: entry.optionalString('demoLabel'),
      status: entry.oneOf('status', ['live', 'wip', 'archived'] as const),
      role: entry.oneOf('role', ['solo', 'team'] as const),
      stack: entry.strings('stack'),
      featured: entry.boolean('featured'),
      order: entry.number('order'),
      problem: entry.optionalString('problem'),
      highlights: entry.strings('highlights'),
      diagram: entry.optionalString('diagram'),
      body: entry.body,
    };
  }).sort((a, b) => a.order - b.order),
);

/** Published posts, newest first. */
export function getPosts(): Post[] {
  return allPosts();
}

/** Null for unknown slugs and drafts. */
export function getPost(slug: string): Post | null {
  return allPosts().find(post => post.slug === slug) ?? null;
}

/** All projects, by `order`. */
export function getProjects(): Project[] {
  return allProjects();
}

export function getProject(slug: string): Project | null {
  return allProjects().find(project => project.slug === slug) ?? null;
}
