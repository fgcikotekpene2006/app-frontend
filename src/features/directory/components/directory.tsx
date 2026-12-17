import React from "react";
import MemberList from "./MemberList";
import Details from "./Details";
export default function DirectoryPage() {
  return (
    <main>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-ink text-3xl font-bold">
            MEMBERS AND DIRECTORY
          </h1>
          <p className="text-ink-soft mt-2">Find your classmates.</p>
          <p className="text-ink-soft mt-2">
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
