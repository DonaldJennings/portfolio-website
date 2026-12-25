import TextLink from '@/components/TextLink';
import { site, type Publication } from '@/content/site';

export default function PublicationItem({ publication }: { publication: Publication }) {
  const { title, authors, venue, url, linkLabel, summary } = publication;
  // A sole-authored work does not need his own name repeated under it.
  const showAuthors = authors.some(author => author !== site.name);

  return (
    <article className="split gap-y-3">
      <div>
        <h3 className="h3">{title}</h3>
        <p className="pt-2 text-base leading-[1.55] text-pretty text-muted">
          {showAuthors &&
            authors.map((author, index) => (
              <span key={author}>
                {author === site.name ? (
                  <strong className="font-semibold text-ink">{author}</strong>
                ) : (
                  author
                )}
                {index < authors.length - 1 ? ', ' : '. '}
              </span>
            ))}
          {venue.replace(/\.$/, '')}.
        </p>
        {url && (
          <TextLink href={url} className="text-[17px]">
            {linkLabel ?? 'Read the paper'}
          </TextLink>
        )}
      </div>
      <p className="prose-body">{summary}</p>
    </article>
  );
}
