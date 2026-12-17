"use client";

import { Search } from "lucide-react";
import { useState } from "react";

export default function SidebarSearch() {
  const [search, setSearch] = useState("");

  return (
    <div className="relative w-full">
      <Search className="text-ink-soft absolute top-1/2 left-4 size-4 -translate-y-1/2" />

      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Name, profession or city"
        className="border-line bg-surface text-ink placeholder:text-ink-soft focus:border-royal w-full rounded-full border py-3 pr-4 pl-11 text-sm outline-none"
      />
    </div>
  );
}
