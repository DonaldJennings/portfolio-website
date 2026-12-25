type SectionProps = {
  children: React.ReactNode;
  id?: string;
  className?: string;
};

export default function Section({ children, id, className = '' }: SectionProps) {
  return (
    <section id={id} className={`wrap pt-[clamp(88px,11vw,160px)] ${className}`}>
      {children}
    </section>
  );
}
