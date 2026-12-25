import type { Metadata } from 'next';
import Facts from '@/components/Facts';
import PageIntro from '@/components/PageIntro';
import PipelineStages from '@/components/PipelineStages';
import PublicationItem from '@/components/PublicationItem';
import Section from '@/components/Section';
import { publications, research, site } from '@/content/site';

export const metadata: Metadata = {
  title: 'Research',
  description: `Real-time computing on GPUs, the subject of ${site.name}’s part-time Engineering Doctorate.`,
  alternates: { canonical: '/research' },
};

export default function ResearchPage() {
  const { title, lead, why, facts, strands, testBench } = research;

  return (
    <>
      <PageIntro title={title}>
        <p>{lead}</p>
      </PageIntro>

      <Section>
        <div className="split">
          <div className="flex flex-col gap-[22px]">
            <h2 className="h2">Why it’s hard</h2>
            {why.map(paragraph => (
              <p key={paragraph} className="prose-body">
                {paragraph}
              </p>
            ))}
          </div>
          <Facts items={facts} />
        </div>
      </Section>

      <Section>
        <h2 className="h2">Three things to find out</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-x-7 gap-y-9 pt-[clamp(32px,4vw,52px)]">
          {strands.map(strand => (
            <div
              key={strand.title}
              className="rounded-[14px] bg-raised px-[26px] pt-[26px] pb-[30px]"
            >
              <h3 className="h3">{strand.title}</h3>
              <p className="pt-2.5 text-[17px] leading-[1.55] text-pretty text-body">
                {strand.text}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="split items-end">
          <h2 className="h2">{testBench.title}</h2>
          <p className="prose-body">{testBench.text}</p>
        </div>
        <PipelineStages stages={testBench.stages} />
      </Section>

      <Section>
        <h2 className="h2">Publications</h2>
        <div className="flex flex-col gap-10 pt-[clamp(32px,4vw,52px)]">
          {publications.map(publication => (
            <PublicationItem key={publication.title} publication={publication} />
          ))}
        </div>
      </Section>
    </>
  );
}
