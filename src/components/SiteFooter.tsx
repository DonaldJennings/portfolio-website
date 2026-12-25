import TextLink from '@/components/TextLink';
import { site } from '@/content/site';

export default function SiteFooter() {
  return (
    <footer className="wrap mt-[clamp(88px,11vw,160px)] flex flex-wrap justify-between gap-x-10 gap-y-2 pb-9 pt-6 text-base text-muted">
      <span className="py-2.5">
        {site.name}, {site.credentials}. {site.location}.
      </span>
      <span className="flex gap-7">
        <TextLink href="/blog">Blog</TextLink>
        <TextLink href={site.github}>GitHub</TextLink>
        <TextLink href="/#contact">Contact</TextLink>
      </span>
    </footer>
  );
}
