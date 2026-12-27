const summaryItems = [
  {
    label: "Outstanding",
    amount: "₦25,000",
    color: "text-bad",
  },
  {
    label: "Awaiting confirmation",
    amount: "₦50,000",
    color: "text-ink",
  },
  {
    label: "Total contributed",
    amount: "₦35,000",
    color: "text-ink",
  },
];

export default function DuesSummary() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {summaryItems.map((item) => (
        <article
          key={item.label}
          className="border-line bg-surface rounded-2xl border p-5"
        >
          <p className="text-ink-soft text-sm font-medium">{item.label}</p>

          <h2 className={`mt-2 text-2xl font-bold ${item.color}`}>
            {item.amount}
          </h2>
        </article>
      ))}
    </section>
  );
}
