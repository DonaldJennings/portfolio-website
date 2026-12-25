// components/molecules/NavMenu.tsx
'use client';

import { usePathname } from 'next/navigation';
import NavLink from '@/components/atoms/NavLink';

const links = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Developer Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function NavMenu({ vertical }: { vertical?: boolean }) {
  const pathname = usePathname();

  return (
    <div className={vertical ? 'flex flex-col space-y-3' : 'flex space-x-4'}>
      {links.map(link => {
        const isActive = pathname === link.href;

        return (
          <NavLink
            key={link.name}
            href={link.href}
            className={
              vertical
                ? 'block py-3 px-4 text-lg font-medium text-center border-b border-slate-800 last:border-b-0 hover:bg-slate-700/50 transition-all'
                : 'px-2 py-1 transition-colors'
            }
            isActive={isActive}
          >
            {link.name}
          </NavLink>
        );
      })}
    </div>
  );
}
