type PageIntroProps = {
  title: string;
  children?: React.ReactNode;
};

/** The heading block at the top of every page except Home. `children` is the lead text. */
export default function PageIntro({ title, children }: PageIntroProps) {
  return (
    <div className="wrap flex flex-col gap-[clamp(24px,3vw,40px)] pt-[clamp(40px,7vw,104px)]">
      <h1 className="h1 max-w-[13em]">{title}</h1>
      {children && <div className="lead">{children}</div>}
    </div>
  );
}
