"use client";
import { applications } from "../data/data";
import ApplicationStatus from "./ApplicationStatus";
import Link from "next/link";
import { useRouter } from "next/navigation";
export default function ApplicationsTable() {
  const router = useRouter();
  return (
    <div className="border-line bg-surface overflow-hidden rounded-xl border">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-background text-ink-soft">
            <tr>
              <th className="px-5 py-4 font-medium">Applicant</th>
              <th className="px-5 py-4 font-medium">Class set</th>
              <th className="px-5 py-4 font-medium">Submitted</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((application) => (
              <tr
                key={application.id}
                className="border-line border-t"
                onClick={() =>
                  router.push(`/admin/applications/${application.id}`)
                }
              >
                <td className="px-5 py-4">
                  <p className="text-ink font-medium">{application.fullName}</p>
                  <p className="text-ink-soft mt-1 text-xs">
                    {application.email}
                  </p>
                </td>

                <td className="text-ink-soft px-5 py-4">
                  {application.classSet}
                </td>

                <td className="text-ink-soft px-5 py-4">
                  {application.submittedAt}
                </td>

                <td className="px-5 py-4">
                  <ApplicationStatus status={application.status} />
                </td>

                <td className="px-5 py-4">
                  <Link
                    href={`/admin/applications/${application.id}`}
                    className="text-royal font-medium hover:underline"
                  >
                    Review
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
