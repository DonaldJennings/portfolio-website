import Image from 'next/image';
import CareerTimeline from '@/components/CareerTimeline';
import ContactForm from '@/components/ContactForm';
import ProjectFeature from '@/components/ProjectFeature';
import ProjectSummaryList from '@/components/ProjectSummaryList';
import Section from '@/components/Section';
import StormField from '@/components/StormField';
import TextLink from '@/components/TextLink';
import { career, contact, publications, research, site, work } from '@/content/site';
import { getProjects } from '@/lib/content';

const PAPER_NAME = 'ACM Middleware 2024';

function currentYearFraction() {
  const now = new Date();
  const yearStart = Date.UTC(now.getUTCFullYear(), 0, 1);
  const yearEnd = Date.UTC(now.getUTCFullYear() + 1, 0, 1);
  return now.getUTCFullYear() + (now.getTime() - yearStart) / (yearEnd - yearStart);
}

/** Turns the name of the paper, where a paragraph mentions it, into a link to it. */
function linkPaper(paragraph: string) {
  const url = publications.find(publication => publication.venue.includes('Middleware'))?.url;
  const [before, after] = paragraph.split(PAPER_NAME);
  if (!url || after === undefined) return paragraph;
  return (
    <>
      {before}
      <a href={url} className="link">
        {PAPER_NAME}
      </a>
      {after}
    </>
  );
}

export default function HomePage() {
  const projects = getProjects();
  const featured = projects.filter(project => project.featured).slice(0, 2);
  const others = projects.filter(project => !featured.includes(project)).slice(0, 4);

  return (
    <>
      <StormField>
        <h1 className="text-balance text-[clamp(42px,6.6vw,96px)] font-medium leading-[1.02] tracking-[-0.05em]">
          {site.name}
          <span className="block text-subtitle">{site.jobTitle}</span>
        </h1>
        <p className="mt-[clamp(20px,2.4vw,32px)] max-w-[36em] text-pretty text-[clamp(18px,1.5vw,21px)] leading-normal text-[#d6d6da]">
          {site.intro}
        </p>
      </StormField>

      <Section>
        <div className="split items-start">
          <h2 className="h2">Work</h2>
          <p className="prose-body">{work.homeIntro}</p>
        </div>
        <CareerTimeline items={career} now={currentYearFraction()} />
        <TextLink href="/work" className="mt-3">
          See all my work
        </TextLink>
      </Section>

      <Section>
        <div className="split">
          <h2 className="h2">Research</h2>
          <div className="flex flex-col items-start gap-5">
            {research.home.map(paragraph => (
              <p key={paragraph} className="prose-body">
                {linkPaper(paragraph)}
              </p>
            ))}
            <TextLink href="/research">Read about my research</TextLink>
          </div>
        </div>
      </Section>

      <Section id="projects">
        <h2 className="h2">Projects</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-x-7 gap-y-12 pt-[clamp(32px,4vw,52px)]">
          {featured.map(project => (
            <ProjectFeature key={project.slug} project={project} />
          ))}
        </div>
        <div className="mt-12">
          <ProjectSummaryList projects={others} />
        </div>
        <TextLink href="/projects" className="mt-6">
          See all projects
        </TextLink>
      </Section>

      <Section id="contact">
        <div className="split">
          <div className="flex flex-col items-start gap-[22px]">
            <h2 className="h2">Get in touch</h2>
            <p className="prose-body">{contact.intro}</p>
            <Image
              src="/images/donald-jennings.jpg"
              alt="Donald Jennings at graduation"
              width={168}
              height={168}
              sizes="168px"
              className="size-[168px] rounded-[14px] object-cover object-[50%_15%]"
            />
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
