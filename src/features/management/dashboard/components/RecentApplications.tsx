import Link from "next/link";

const applications = [
  {
    id: 1,
    name: "John Okon",
    classSet: "2006",
    submitted: "20 Dec 2026",
    status: "Pending",
  },
  {
    id: 2,
    name: "Mary James",
    classSet: "2006",
    submitted: "19 Dec 2026",
    status: "Pending",
  },
  {
    id: 3,
    name: "David Essien",
    classSet: "2006",
    submitted: "18 Dec 2026",
    status: "Under review",
  },
];

export default function RecentApplications() {
  return (
    <section className="border-line bg-surface rounded-xl border">
      <div className="border-line flex items-center justify-between border-b p-5">
        <div>
          <h3 className="text-ink font-semibold">Recent Applications</h3>
          <p className="text-ink-soft mt-1 text-sm">
            Review recent membership requests.
          </p>
        </div>

        <Link
          href="/admin/applications"
          className="text-royal text-sm font-medium hover:underline"
        >
          View all
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-background text-ink-soft">
            <tr>
              <th className="px-5 py-3 font-medium">Applicant</th>
              <th className="px-5 py-3 font-medium">Class set</th>
              <th className="px-5 py-3 font-medium">Submitted</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((application) => (
              <tr key={application.id} className="border-line border-t">
                <td className="text-ink px-5 py-4 font-medium">
                  {application.name}
                </td>

                <td className="text-ink-soft px-5 py-4">
                  {application.classSet}
                </td>

                <td className="text-ink-soft px-5 py-4">
                  {application.submitted}
                </td>

                <td className="px-5 py-4">
                  <span className="bg-warn/10 text-warn rounded-full px-3 py-1 text-xs font-medium">
                    {application.status}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <button className="text-royal font-medium hover:underline">
                    Review
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
