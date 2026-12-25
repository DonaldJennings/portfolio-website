import type { Metadata } from 'next';
import PageIntro from '@/components/PageIntro';
import TextLink from '@/components/TextLink';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PageIntro title="Page not found">
      <p>There’s nothing at this address.</p>
      <TextLink href="/">Go to the home page</TextLink>
    </PageIntro>
  );
}
