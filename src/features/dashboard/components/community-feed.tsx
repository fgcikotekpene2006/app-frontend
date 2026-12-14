"use client";

import { useState } from "react";

const tabs = ["For you", "Events", "Announcements"];

export default function CommunityFeed() {
  const [activeTab, setActiveTab] = useState("For you");

  return (
    <section className="border-line bg-surface overflow-hidden rounded-2xl border">
      <div className="border-line flex border-b">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 px-3 py-4 text-sm font-semibold transition ${
              activeTab === tab
                ? "border-royal text-ink border-b-2"
                : "text-ink-soft"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="border-line border-b p-5">
        <p className="text-ink font-semibold">Share with your community</p>

        <textarea
          placeholder="Share a memory, an update or an opportunity..."
          rows={3}
          className="border-line bg-background text-ink focus:border-royal mt-3 w-full resize-none rounded-xl border p-3 outline-none"
        />

        <div className="mt-3 flex items-center justify-between">
          <select className="border-line bg-background text-ink rounded-lg border px-3 py-2 text-sm">
            <option>Memory</option>
            <option>Update</option>
            <option>Opportunity</option>
          </select>

          <button className="bg-gold text-navy rounded-full px-6 py-2 text-sm font-semibold">
            Post
          </button>
        </div>
      </div>

      <article className="p-5">
        <div className="flex items-center gap-3">
          <div className="bg-royal flex size-10 items-center justify-center rounded-full font-bold text-white">
            F
          </div>

          <div>
            <p className="text-ink font-semibold">Class of 2006</p>
            <p className="text-ink-soft text-xs">Secretariat · 2h ago</p>
          </div>
        </div>

        <p className="text-ink mt-4 leading-7">
          Thank you for an unforgettable 20th Anniversary Reunion. Upload your
          photos to the reunion album so we can build the class archive
          together.
        </p>

        <div className="text-ink-soft mt-5 flex gap-5 text-sm">
          <button>Reply 38</button>
          <button>Like 142</button>
          <button>Report</button>
        </div>
      </article>
    </section>
  );
}
