type EventsTabsProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

const tabLabels = ["Upcoming", "Past events", "Announcements"];

export default function EventsTabs({
  activeTab,
  setActiveTab,
}: EventsTabsProps) {
  return (
    <div className="border-line flex border-b">
      {tabLabels.map((tab) => (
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
  );
}