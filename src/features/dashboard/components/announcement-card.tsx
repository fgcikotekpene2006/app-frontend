const announcements = [
  {
    title: "20th Anniversary Reunion",
    date: "December 5, 2026",
    description: "Stay connected for updates about our anniversary reunion.",
    category: "Important",
  },
  {
    title: "Update Your Alumni Profile",
    date: "December 2, 2026",
    description: "Keep your professional and contact information up to date.",
    category: "Community",
  },
];

export default function Announcements() {
  return (
    <section className="border-line bg-surface rounded-2xl border p-5">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-heading text-ink text-lg font-bold">
          Announcements
        </h2>
        <a
          href="/announcements"
          className="text-royal text-sm font-semibold hover:underline"
        >
          View all
        </a>
      </div>

      <div className="flex flex-col gap-4">
        {announcements.map((announcement) => (
          <article
            key={announcement.title}
            className="border-line border-b pb-4 last:border-0 last:pb-0"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="bg-royal/10 text-royal rounded-full px-3 py-1 text-xs font-semibold">
                {announcement.category}
              </span>
              <span className="text-ink-soft text-xs">{announcement.date}</span>
            </div>

            <h3 className="text-ink font-semibold">{announcement.title}</h3>
            <p className="text-ink-soft mt-2 text-sm leading-6">
              {announcement.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
