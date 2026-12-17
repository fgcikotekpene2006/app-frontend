"use client";

import { useState } from "react";

const tabs = ["Photos", "Memories"];

export default function GalleryTabs() {
  const [activeTab, setActiveTab] = useState("Photos");

  return (
    <div className="border-line flex border-b">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-6 py-4 text-sm font-semibold transition ${
            activeTab === tab
              ? "border-royal text-royal border-b-2"
              : "text-ink-soft"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}