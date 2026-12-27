import React from "react";
import MemberList from "./MemberList";
import Details from "./Details";
export default function DirectoryPage() {
  return (
    <main>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-royal text-3xl text-xs font-bold">
            MEMBERS AND DIRECTORY
          </h1>
          <p className="text-ink mt-3 text-4xl font-bold">
            Find your classmates.
          </p>
          <p className="text-ink-soft mt-3 max-w-2xl text-sm leading-relaxed">
            15 of 186 verified. contact details show only where each classmate
            allows it
          </p>
        </div>
      </div>
      <div className="mt-4">
        <MemberList />
      </div>
      <div className="mt-4">
        <Details />
      </div>
    </main>
  );
}
