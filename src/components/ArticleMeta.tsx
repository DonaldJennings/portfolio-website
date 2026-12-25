type ArticleMetaProps = {
  date: string;
  readingMinutes: number;
};

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export default function ArticleMeta({ date, readingMinutes }: ArticleMetaProps) {
  return (
    <p className="text-base text-muted">
      <time dateTime={date}>{dateFormat.format(new Date(date))}</time>, {readingMinutes} min read
    </p>
  );
}
