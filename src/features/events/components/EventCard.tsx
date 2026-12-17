"use client";
import EventDate from "./EventDate";
import { useState } from "react";
import { AlumniEvent } from "../types";

export default function EventCard({ event }: { event: AlumniEvent }) {
  const [rsvp, setRsvp] = useState("");

  return (
    <article className="border-line border-b p-5 last:border-0">
      <div className="flex gap-4">
        <EventDate month={event.month} day={event.day} year={event.year} />
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="bg-royal/10 text-royal rounded-full px-3 py-1 text-xs font-semibold">
              Chapter · London
            </span>
          </div>
          <h3 className="text-ink text-lg font-semibold">
            London Chapter Christmas Meet-up
          </h3>
          <p className="text-ink-soft mt-1 text-sm">
            Jollof, carols and a toast to twenty years.
          </p>
          <p className="text-ink-soft mt-2 text-sm">
            <span className="text-ink font-semibold">When:</span> Saturday, 19
            December 2026 · 18:00
          </p>
          <p className="text-ink-soft mt-1 text-sm">
            <span className="text-ink font-semibold">Where:</span> Peckham,
            London
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {["I'm going", "Maybe", "Can't make it"].map((option) => (
              <button
                key={option}
                onClick={() => setRsvp(option)}
                className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${
                  rsvp === option
                    ? "border-royal bg-royal text-white"
                    : "border-line text-ink hover:border-royal"
                }`}
              >
                {option}
              </button>
            ))}
            <span className="text-ink-soft text-xs">14 going · 3 maybe</span>
            <button className="border-line text-ink hover:border-royal rounded-full border px-3 py-2 text-xs font-semibold">
              Add to calendar
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
