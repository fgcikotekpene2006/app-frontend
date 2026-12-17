import React from "react";
import NextUpCard from "./NextUpCard";
import JustHeldCard from "./JustHeldCard";
import ReconnectCard from "./ReconnectCard";
import Searchbar from "./Searchbar";

export default function EventSidebar() {
  return (
    <div className="flex flex-col gap-3">
      <Searchbar />
      <NextUpCard />
      <JustHeldCard />
      <ReconnectCard />
    </div>
  );
}
