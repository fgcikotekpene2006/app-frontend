import BusinessHeader from "./BusinessHeader";
import BusinessFilters from "./BusinessFilters";
import BusinessGrid from "./BusinessGrid";

export default function Businesses() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <BusinessHeader />

      <section className="border-line bg-surface mt-8 rounded-2xl border p-5">
        <BusinessFilters />

        <div className="mt-6">
          <BusinessGrid />
        </div>
      </section>
    </main>
  );
}
