type ProfileTabsProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

const tabs = ["Posts", "Details", "Privacy"];

export default function ProfileTabs({
  activeTab,
  setActiveTab,
}: ProfileTabsProps) {
  return (
    <div className="flex gap-6 border-b border-line px-5">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => setActiveTab(tab)}
          className={`border-b-2 py-4 text-sm font-medium transition ${
            activeTab === tab
              ? "border-royal text-royal"
              : "border-transparent text-ink-soft hover:text-ink"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}