import DuesHeader from "./DuesHeader";
import DuesSummary from "./DuesSummary";
import DuesTable from "./DuesTable";
import PaymentHistory from "./PaymentHistory";
import RecordPayment from "./RecordPayment";

export default function Dues() {
  return (
    <main>
      <DuesHeader />

      <div className="mt-8 space-y-6">
        <DuesSummary />

        <DuesTable />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PaymentHistory />
          <RecordPayment />
        </div>
      </div>
    </main>
  );
}
