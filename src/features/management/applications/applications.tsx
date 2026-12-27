import ApplicationsHeader from "./components/ApplicationsHeader";
import ApplicationsTable from "./components/ApplicationsTable";

export default function Applications() {
  return (
    <div className="space-y-6">
      <ApplicationsHeader />
      <ApplicationsTable />
    </div>
  );
}