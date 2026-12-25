import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import Section from '@/components/Section';
import { site } from '@/content/site';
import { getProjects, type Project } from '@/lib/content';

const description = `Software projects by ${site.name}.`;

export const metadata: Metadata = {
  title: 'Projects',
  description,
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Projects',
    description,
    url: '/projects',
    siteName: site.name,
    type: 'website',
    locale: 'en_GB',
  },
};

function TitleLink({ project }: { project: Project }) {
  return (
    <h2 className="h3">
      <Link href={`/projects/${project.slug}`} className="inline-block py-2.5 hover:text-ice-4">
        {project.title}
      </Link>
    </h2>
  );
}

function Details({ project }: { project: Project }) {
  return (
    <>
      <p className="prose-body">{project.summary}</p>
      <p className="pt-2 text-base text-muted">
        {[project.date.slice(0, 4), ...project.stack].join(', ')}
      </p>
    </>
  );
}

export default function ProjectsPage() {
  const projects = getProjects();
  const featured = projects.filter(project => project.featured);
  const rest = projects.filter(project => !project.featured);

  return (
    <>
      <PageIntro title="Projects" />

      <Section>
        <ul className="split gap-y-16">
          {featured.map((project, index) => (
            <li key={project.slug}>
              {project.image && (
                // The title below is the link for keyboard and screen reader users.
                <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true">
                  <Image
                    src={project.image}
                    alt={project.imageAlt ?? ''}
                    width={1200}
                    height={750}
                    sizes="(min-width: 800px) 50vw, 100vw"
                    unoptimized={project.image.endsWith('.svg')}
                    preload={index < 2}
                    className="aspect-[16/10] w-full rounded-[14px] object-cover"
                  />
                </Link>
              )}
              <div className="pt-3">
                <TitleLink project={project} />
                <Details project={project} />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <ul className="flex flex-col gap-11">
          {rest.map(project => (
            <li key={project.slug} className="split gap-y-1">
              <div>
                <TitleLink project={project} />
              </div>
              <div className="md:pt-2.5">
                <Details project={project} />
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
