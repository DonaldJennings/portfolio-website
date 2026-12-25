import Image from 'next/image';
import Link from 'next/link';
import TextLink from '@/components/TextLink';
import type { Project } from '@/lib/content';

export default function ProjectFeature({ project }: { project: Project }) {
  const { slug, title, summary, image, imageAlt, demoUrl, demoLabel, repoUrl } = project;

  return (
    <article>
      {image && (
        <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-surface">
          <Image
            src={image}
            alt={imageAlt ?? ''}
            fill
            sizes="(min-width: 1320px) 586px, (min-width: 800px) 46vw, 92vw"
            // The editor screenshot keeps its toolbar only when cropped from the top.
            className={`object-cover ${slug === 'arche-engine' ? 'object-top' : ''}`}
          />
        </div>
      )}
      <h3 className="h3 pt-[22px]">
        <Link href={`/projects/${slug}`} className="-my-2 inline-block py-2 hover:text-ice-4">
          {title}
        </Link>
      </h3>
      <p className="max-w-[52ch] text-pretty pt-1.5 text-[17px] leading-[1.55] text-muted">
        {summary}
      </p>
      <div className="flex flex-wrap gap-x-7">
        {demoUrl && <TextLink href={demoUrl}>{demoLabel ?? 'View the demo'}</TextLink>}
        {repoUrl && <TextLink href={repoUrl}>View the code</TextLink>}
      </div>
    </article>
  );
}
