import { dues } from "../data/data";

export default function DuesTable() {
  return (
    <section className="border-line bg-surface overflow-hidden rounded-2xl border">
      <div className="border-line border-b p-5">
        <p className="text-ink-soft text-sm font-medium">This year</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface">
            <tr className="text-ink-soft">
              <th className="px-5 py-3 font-medium">Item</th>
              <th className="px-5 py-3 font-medium">Due by</th>
              <th className="px-5 py-3 font-medium">Amount</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {dues.map((due) => (
              <tr key={due.id} className="border-line border-t">
                <td className="text-ink px-5 py-4 font-medium">{due.item}</td>

                <td className="text-ink-soft px-5 py-4">{due.dueDate}</td>

                <td className="text-ink px-5 py-4 font-semibold">
                  ₦{due.amount.toLocaleString("en-NG")}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      due.status === "Confirmed"
                        ? "bg-ok/10 text-ok"
                        : due.status === "Awaiting confirmation"
                          ? "bg-warn/10 text-warn"
                          : "bg-bad/10 text-bad"
                    }`}
                  >
                    {due.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
