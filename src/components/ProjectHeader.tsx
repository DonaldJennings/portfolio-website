import Image from 'next/image';
import Facts from '@/components/Facts';
import PageIntro from '@/components/PageIntro';
import TextLink from '@/components/TextLink';
import type { Project } from '@/lib/content';

const STATUS: Record<Project['status'], string> = {
  live: 'Live',
  wip: 'In progress',
  archived: 'Finished',
};

const ROLE: Record<Project['role'], string> = {
  solo: 'Solo project',
  team: 'Team project',
};

export default function ProjectHeader({ project }: { project: Project }) {
  const { title, summary, image, imageAlt, date, stack, role, status, repoUrl, demoUrl } = project;
  const demoLabel = project.demoLabel ?? (status === 'live' ? 'Visit the site' : 'View the demo');

  const facts = [
    { label: 'Year', value: date.slice(0, 4) },
    ...(stack.length > 0 ? [{ label: 'Built with', value: stack.join(', ') }] : []),
    { label: 'Role', value: ROLE[role] },
    { label: 'Status', value: STATUS[status] },
  ];

  return (
    <header>
      <PageIntro title={title}>{summary}</PageIntro>

      {image && (
        <div className="wrap pt-[clamp(40px,5vw,72px)]">
          {/* Covers are a mix of screenshots and diagrams, so keep their own shape uncropped. */}
          <Image
            src={image}
            alt={imageAlt ?? ''}
            width={1200}
            height={630}
            sizes="(min-width: 1060px) 960px, 100vw"
            unoptimized={image.endsWith('.svg')}
            preload
            className="h-auto w-full max-w-[960px] rounded-[14px]"
          />
        </div>
      )}

      <div className="wrap pt-[clamp(32px,4vw,56px)]">
        <div className="max-w-[640px]">
          <Facts items={facts} />
          {(repoUrl || demoUrl) && (
            <p className="flex flex-wrap gap-x-7 pt-3">
              {demoUrl && <TextLink href={demoUrl}>{demoLabel}</TextLink>}
              {repoUrl && <TextLink href={repoUrl}>View the code</TextLink>}
            </p>
          )}
        </div>
      </div>
    </header>
  );
}
