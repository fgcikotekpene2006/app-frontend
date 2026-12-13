
const activities = [
  {
    title: "Tonye Briggs requested to join",
    time: "Today",
  },
  {
    title: "48 photos added to 20th Anniversary Reunion",
    time: "Yesterday",
  },
  {
    title: "Funmi Couture listing approved",
    time: "2 days ago",
  },
  {
    title: "Chiamaka Obi joined · SS3 C",
    time: "3 days ago",
  },
];

export default function NewMembersActivity() {
  return (
    <section className="border-line bg-surface overflow-hidden rounded-2xl border">
      <div className="border-line border-b px-5 py-4">
        <h2 className="text-royal text-xs font-bold tracking-widest uppercase">
          New members and activity
        </h2>
      </div>

      <div className="divide-line divide-y">
        {activities.map((activity) => (
          <article
            key={activity.title}
            className="flex items-start justify-between gap-3 px-5 py-4"
          >
            <p className="text-ink text-sm font-medium">
              {activity.title}
            </p>

            <span className="text-ink-soft shrink-0 text-xs">
              {activity.time}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
