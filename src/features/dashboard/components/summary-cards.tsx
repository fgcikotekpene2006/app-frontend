const summaryItems = [
  {
    title: "Verified members",
    value: "74",
    description: "Directory",
  },
  {
    title: "Upcoming events",
    value: "2",
    description: "See them",
  },
  {
    title: "My dues status",
    value: "Owing",
    description: "Open dues",
  },
  {
    title: "Profile complete",
    value: "83%",
    description: "Finish it",
  },
];

export default function SummaryCards() {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {summaryItems.map((item) => (
        <article
          key={item.title}
          className="border-line bg-surface rounded-2xl border p-5"
        >
          <p className="text-ink-soft text-sm font-medium">{item.title}</p>

          <h2 className="font-heading text-ink mt-2 text-3xl font-bold">
            {item.value}
          </h2>

          <p className="text-royal mt-1 text-sm font-semibold">
            {item.description}
          </p>
        </article>
      ))}
    </section>
  );
}
