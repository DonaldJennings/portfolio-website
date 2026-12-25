import type { Metadata } from 'next';
import Image from 'next/image';
import Facts from '@/components/Facts';
import PageIntro from '@/components/PageIntro';
import RoleItem from '@/components/RoleItem';
import Section from '@/components/Section';
import { career, qualifications, site, tools, work } from '@/content/site';

export const metadata: Metadata = {
  title: 'Work',
  description: `${site.name}’s work at Leonardo, Altra ERC and the HYPED student hyperloop team.`,
  alternates: { canonical: '/work' },
};

const newestFirst = career.filter(item => item.lane !== 'study').sort((a, b) => b.start - a.start);
const employers = Map.groupBy(
  newestFirst.filter(item => item.lane === 'work'),
  item => item.org,
);
const teamRoles = newestFirst.filter(item => item.lane === 'team');

export default function WorkPage() {
  return (
    <>
      <PageIntro title="Work">
        <p>{work.intro}</p>
      </PageIntro>

      {[...employers].map(([org, roles]) => (
        <Section key={org}>
          <h2 className="h2 pb-[clamp(16px,2vw,28px)]">{org}</h2>
          {roles.map(role => (
            <RoleItem key={role.id} role={role} />
          ))}
        </Section>
      ))}

      {teamRoles.map(role => (
        <Section key={role.id}>
          <div className="split items-center">
            <div className="relative aspect-[5/3] overflow-hidden rounded-[14px]">
              <Image
                src="/images/hyped-team.jpg"
                alt="The HYPED team holding a Scottish flag in front of the hyperloop tube"
                fill
                sizes="(min-width: 800px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-3.5">
              <h2 className="h2">{role.org}</h2>
              <div>
                <h3 className="h3">{role.title}</h3>
                <p className="pt-1 text-base leading-[1.55] text-muted">{role.dates}</p>
              </div>
              <p className="prose-body">{role.detail ?? role.summary}</p>
            </div>
          </div>
        </Section>
      ))}

      <Section>
        <div className="split">
          <div className="flex flex-col gap-5">
            <h2 className="h2">Qualifications</h2>
            <Facts
              items={qualifications.map(({ label, values }) => ({
                label,
                value: values.map(value => (
                  <span key={value} className="block">
                    {value}
                  </span>
                )),
              }))}
            />
          </div>
          <div className="flex flex-col gap-5">
            <h2 className="h2">Tools</h2>
            <Facts items={tools} />
          </div>
        </div>
      </Section>
    </>
  );
}
