import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import ProjectHeader from '@/components/ProjectHeader';
import Section from '@/components/Section';
import TextLink from '@/components/TextLink';
import { site } from '@/content/site';
import { getProject, getProjects } from '@/lib/content';
import { renderMdx } from '@/lib/mdx';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};

  const { title, summary, image, imageAlt, slug } = project;
  const url = `/projects/${slug}`;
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
      locale: 'en_GB',
      ...(image && !image.endsWith('.svg') && { images: [{ url: image, alt: imageAlt ?? '' }] }),
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const { title, problem, highlights, diagram, body } = project;

  return (
    <article>
      <ProjectHeader project={project} />

      {problem && (
        <Section>
          <div className="split">
            <h2 className="h2">The problem</h2>
            <div className="prose-body flex flex-col gap-5">
              {problem
                .trim()
                .split(/\n\s*\n/)
                .map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
            </div>
          </div>
        </Section>
      )}

      {highlights.length > 0 && (
        <Section>
          <div className="split">
            <h2 className="h2">{project.status === 'wip' ? 'What it covers' : 'What I did'}</h2>
            <ul className="prose-body flex list-disc flex-col gap-3 pl-5 marker:text-ice-3">
              {highlights.map(highlight => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {diagram && (
        <Section>
          <Image
            src={diagram}
            alt={`Architecture diagram of ${title}`}
            width={1200}
            height={630}
            sizes="(min-width: 1060px) 960px, 100vw"
            unoptimized={diagram.endsWith('.svg')}
            className="h-auto w-full max-w-[960px]"
          />
        </Section>
      )}

      {body.trim() && (
        <Section>
          <div className="article">{await renderMdx(body)}</div>
        </Section>
      )}

      <Section>
        <TextLink href="/projects">All projects</TextLink>
      </Section>
    </article>
  );
}
