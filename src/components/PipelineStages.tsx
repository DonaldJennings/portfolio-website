const BAR_COLOURS = ['bg-ice-2', 'bg-ice-3', 'bg-ice-4', 'bg-ice-5'];

type PipelineStagesProps = {
  stages: { name: string; text: string }[];
};

export default function PipelineStages({ stages }: PipelineStagesProps) {
  return (
    <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-x-1 gap-y-8 pt-[clamp(32px,4vw,52px)]">
      {stages.map(({ name, text }, index) => (
        <li key={name}>
          <div aria-hidden="true" className={`h-2.5 rounded-[3px] ${BAR_COLOURS[index % 4]}`} />
          <h3 className="h3 pt-[18px] text-[20px]">{name}</h3>
          <p className="pt-1 pr-5 text-base leading-[1.55] text-pretty text-muted">{text}</p>
        </li>
      ))}
    </ol>
  );
}
