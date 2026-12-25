import type { Metadata } from 'next';
import Link from 'next/link';
import ArticleMeta from '@/components/ArticleMeta';
import PageIntro from '@/components/PageIntro';
import Section from '@/components/Section';
import { site } from '@/content/site';
import { getPosts } from '@/lib/content';

const description = `Writing by ${site.name}.`;

export const metadata: Metadata = {
  title: 'Blog',
  description,
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog',
    description,
    url: '/blog',
    siteName: site.name,
    type: 'website',
    locale: 'en_GB',
  },
};

export default function BlogPage() {
  return (
    <>
      <PageIntro title="Blog" />

      <Section>
        <ul className="flex flex-col gap-14">
          {getPosts().map(post => (
            <li key={post.slug} className="split gap-y-2">
              <h2 className="h3">
                <Link href={`/blog/${post.slug}`} className="inline-block py-2.5 hover:text-ice-4">
                  {post.title}
                </Link>
              </h2>
              <div className="flex flex-col gap-2 md:pt-2.5">
                <p className="prose-body">{post.summary}</p>
                <ArticleMeta date={post.date} readingMinutes={post.readingMinutes} />
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
