
"use client";

import { useState } from "react";
import EventsTabs from "./EventsTabs";
import EventCard from "./EventCard";
import { events } from "../data/data";

export default function EventsList() {
  const [activeTab, setActiveTab] = useState("Upcoming");

  const filteredEvents = events.filter((event) => {
    if (activeTab === "Upcoming") {
      return event.status === "upcoming";
    }

    if (activeTab === "Past events") {
      return event.status === "past";
    }

    return false;
  });

  return (
    <section className="border-line bg-surface rounded-2xl border p-5">
      <EventsTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="flex flex-col">
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}
