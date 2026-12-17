type EventDateProps = {
  month: string;
  day: string;
  year: string;
};

export default function EventDate({ month, day, year }: EventDateProps) {
  return (
    <div className="bg-royal/10 border-line flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-xl border">
      <span className="text-royal text-xs font-bold">{month}</span>
      <span className="text-ink text-2xl font-bold">{day}</span>
      <span className="text-ink-soft text-xs">{year}</span>
    </div>
  );
}
