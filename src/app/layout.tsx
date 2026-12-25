import type { Metadata, Viewport } from 'next';
import { Host_Grotesk } from 'next/font/google';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { site } from '@/content/site';
import './globals.css';

const hostGrotesk = Host_Grotesk({
  subsets: ['latin'],
  variable: '--font-host-grotesk',
});

const title = `${site.name}, ${site.jobTitle}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.intro,
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title,
    description: site.intro,
    siteName: site.name,
    type: 'website',
    locale: 'en_GB',
  },
};

export const viewport: Viewport = { themeColor: '#000000' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={hostGrotesk.variable} data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="sr-only rounded-md bg-ink px-4 py-3 text-base text-page focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
