
const events = [
  {
    title: "FGC '06 20th Anniversary Reunion",
    date: "December 20, 2026",
    location: "Ikot Ekpene, Akwa Ibom",
    category: "Reunion",
  },
  {
    title: "Alumni Networking Meetup",
    date: "January 15, 2027",
    location: "Berlin, Germany",
    category: "Networking",
  },
];

export default function UpcomingEvents() {
  return (
    <section className="border-line bg-surface rounded-2xl border p-5">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-heading text-ink text-lg font-bold">
          Upcoming events
        </h2>
        <a
          href="/events"
          className="text-royal text-sm font-semibold hover:underline"
        >
          View all
        </a>
      </div>

      <div className="flex flex-col gap-4">
        {events.map((event) => (
          <article
            key={event.title}
            className="border-line flex flex-col gap-2 border-b pb-4 last:border-0 last:pb-0"
          >
            <span className="text-royal text-xs font-semibold">
              {event.category}
            </span>

            <h3 className="text-ink font-semibold">{event.title}</h3>

            <p className="text-ink-soft text-sm">{event.date}</p>

            <p className="text-ink-soft text-sm">{event.location}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
