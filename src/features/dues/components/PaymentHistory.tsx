import { payments } from "../data/data";

export default function PaymentHistory() {
  return (
    <section className="border-line bg-surface overflow-hidden rounded-2xl border">
      <div className="border-line border-b p-5">
        <h2 className="text-ink text-lg font-bold">Payment history</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-ink-soft">
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Purpose</th>
              <th className="px-5 py-3 font-medium">Reference</th>
              <th className="px-5 py-3 font-medium">Amount</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id} className="border-line border-t">
                <td className="text-ink-soft px-5 py-4">{payment.date}</td>

                <td className="text-ink px-5 py-4 font-medium">
                  {payment.purpose}
                </td>

                <td className="text-ink-soft px-5 py-4">{payment.reference}</td>

                <td className="text-ink px-5 py-4 font-semibold">
                  ₦{payment.amount.toLocaleString("en-NG")}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      payment.status === "Confirmed"
                        ? "bg-ok/10 text-ok"
                        : "bg-warn/10 text-warn"
                    }`}
                  >
                    {payment.status}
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
