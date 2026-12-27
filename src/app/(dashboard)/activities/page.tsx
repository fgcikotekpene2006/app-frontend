import CommunityFeed from "@/features/dashboard/components/community-feed";

export default function ActivitiesPage() {
  return (
    <main className="space-y-6">
      <header>
        <p className="text-ink-soft text-sm">Community</p>
        <h1 className="text-ink mt-1 text-3xl font-semibold">Activity feed</h1>
        <p className="text-ink-soft mt-2">
          Memories, updates, opportunities and announcements from classmates.
        </p>
      </header>
      <div className="max-w-3xl">
        <CommunityFeed />
      </div>
    </main>
  );
}
