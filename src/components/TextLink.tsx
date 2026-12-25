import Link from 'next/link';

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

/** A standalone link with a comfortable touch target. Links inside a sentence use `className="link"`. */
export default function TextLink({ href, children, className = '' }: TextLinkProps) {
  return (
    <Link href={href} className={`link inline-block py-2.5 font-medium ${className}`}>
      {children}
    </Link>
  );
}
