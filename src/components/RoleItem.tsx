import type { CareerItem } from '@/content/site';

export default function RoleItem({ role }: { role: CareerItem }) {
  return (
    <article className="split gap-y-2 py-[22px]">
      <div>
        <h3 className="h3">{role.title}</h3>
        <p className="pt-1 text-base leading-[1.55] text-muted">{role.dates}</p>
      </div>
      <p className="prose-body">{role.detail ?? role.summary}</p>
    </article>
  );
}
