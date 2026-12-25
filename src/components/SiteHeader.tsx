'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/content/site';

const LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'Research', href: '/research' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/#contact' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header className="wrap relative z-[2] flex flex-wrap items-center justify-between gap-x-10 py-[18px]">
      {/* The home page headline already carries the name. */}
      {!isHome && (
        <Link href="/" className="py-2.5 font-semibold tracking-[-0.02em] hover:text-ice-4">
          {site.name}
        </Link>
      )}
      <nav aria-label="Main" className="flex flex-wrap gap-x-7 text-base">
        {LINKS.map(({ label, href }) => {
          const isCurrent = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              aria-current={isCurrent ? 'page' : undefined}
              className={`py-3 hover:text-ice-4 ${isHome || isCurrent ? 'text-ink' : 'text-muted'}`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
