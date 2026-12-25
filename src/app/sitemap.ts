import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { getPosts, getProjects } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();

  return [
    ...['/', '/work', '/research', '/projects', '/blog'].map(path => ({ url: url(path) })),
    ...getPosts().map(post => ({ url: url(`/blog/${post.slug}`), lastModified: post.date })),
    ...getProjects().map(project => ({ url: url(`/projects/${project.slug}`) })),
  ];
}
