type FactsProps = {
  items: { label: string; value: React.ReactNode }[];
};

export default function Facts({ items }: FactsProps) {
  return (
    <dl>
      {items.map(({ label, value }) => (
        <div
          key={label}
          className="flex flex-wrap gap-x-4 gap-y-0.5 py-[9px] text-[17px] leading-normal"
        >
          <dt className="w-[120px] flex-none text-muted">{label}</dt>
          <dd className="flex-[1_1_200px]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
