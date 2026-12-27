import DuesHeader from "@/features/dues/components/DuesHeader";
import DuesSummary from "@/features/dues/components/DuesSummary";
import DuesTable from "@/features/dues/components/DuesTable";
import PaymentHistory from "@/features/dues/components/PaymentHistory";
import RecordPayment from "@/features/dues/components/RecordPayment";

export default function DuesPage() {
  return (
    <div className="space-y-6">
      <DuesHeader />
      <DuesSummary />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(20rem,0.8fr)]">
        <div className="space-y-6">
          <DuesTable />
          <PaymentHistory />
        </div>
        <RecordPayment />
      </div>
    </div>
  );
}
