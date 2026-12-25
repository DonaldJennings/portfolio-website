import Link from 'next/link';
import type { Project } from '@/lib/content';

export default function ProjectSummaryList({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,235px),1fr))] gap-x-7 gap-y-8">
      {projects.map(({ slug, title, summary }) => (
        <li key={slug}>
          <h3 className="h3 text-xl">
            <Link href={`/projects/${slug}`} className="-my-2 inline-block py-2 hover:text-ice-4">
              {title}
            </Link>
          </h3>
          <p className="max-w-[52ch] text-pretty pt-1 text-[17px] leading-[1.55] text-muted">
            {summary}
          </p>
        </li>
      ))}
    </ul>
  );
}
