import EventsHeader from "./EventsHeader";
import EventsList from "./EventsList";
import EventSidebar from "./EventSidebar";

export default function Events() {
  return (
    <main className="">
      <EventsHeader />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <EventsList />
        </div>

        <aside className="space-y-6">
          <EventSidebar />
        </aside>
      </div>
    </main>
  );
}
