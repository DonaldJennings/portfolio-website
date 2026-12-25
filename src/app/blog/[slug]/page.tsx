import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import ArticleMeta from '@/components/ArticleMeta';
import Section from '@/components/Section';
import TextLink from '@/components/TextLink';
import { site } from '@/content/site';
import { getPost, getPosts } from '@/lib/content';
import { renderMdx } from '@/lib/mdx';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};

  const { title, summary, image, date, slug } = post;
  const url = `/blog/${slug}`;
  return {
    title,
    description: summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: summary,
      url,
      siteName: site.name,
      type: 'article',
      publishedTime: date,
      locale: 'en_GB',
      ...(image && !image.endsWith('.svg') && { images: [{ url: image }] }),
    },
  };
}

/** The page already shows the title, so drop an opening `# Title` that repeats it. */
function withoutRepeatedTitle(body: string, title: string) {
  const heading = /^\s*#[ \t]+(.+)\r?\n?/.exec(body);
  const repeats = heading?.[1].trim().toLowerCase() === title.trim().toLowerCase();
  return repeats ? body.slice(heading[0].length) : body;
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const { title, date, readingMinutes, image, body } = post;

  return (
    <article>
      <header className="wrap flex flex-col gap-6 pt-[clamp(40px,7vw,104px)]">
        {/* Post titles are sentences, so they are set smaller than page titles. */}
        <h1 className="h1 max-w-[17em] text-[clamp(36px,5vw,68px)]">{title}</h1>
        <ArticleMeta date={date} readingMinutes={readingMinutes} />
      </header>

      {image && (
        <div className="wrap pt-[clamp(32px,4vw,56px)]">
          <Image
            src={image}
            alt=""
            width={1200}
            height={630}
            sizes="(min-width: 860px) 760px, 100vw"
            unoptimized={image.endsWith('.svg')}
            preload
            className="h-auto w-full max-w-[760px] rounded-[14px]"
          />
        </div>
      )}

      <div className="wrap pt-[clamp(40px,5vw,72px)]">
        <div className="article max-w-[760px]">
          {await renderMdx(withoutRepeatedTitle(body, title))}
        </div>
      </div>

      <Section>
        <TextLink href="/blog">All posts</TextLink>
      </Section>
    </article>
  );
}
