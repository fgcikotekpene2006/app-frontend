import SummaryCards from "./summary-cards";
import CommunityFeed from "./community-feed";
import UpcomingEvents from "./upcoming-events";
import Announcements from "./announcement-card";
import ReconnectCard from "./reconnect-card";
import DashboardSearch from "./dashboard-search";
import NewMembersActivity from "./new-members-activity";
import JustHeld from "./just-held";
import NextUp from "./next-up";
import SidebarSearch from "./sidebar-search";
import DashboardFooter from "./dashboard-footer";
export default function Dashboard() {
  return (
    <main className="bg-background min-h-screen p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-ink text-3xl font-bold">
            Welcome back!
          </h1>
          <p className="text-ink-soft mt-2">
            Here's what's happening across the FGC '06 Network.
          </p>
        </div>
        <DashboardSearch />
      </div>

      <div className="mt-6">
        <SummaryCards />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="flex flex-col gap-6">
          <CommunityFeed />
          <Announcements />
        </div>
        <div className="flex flex-col gap-6">
          <UpcomingEvents />
          <NewMembersActivity />
        </div>
        <div className="flex flex-col gap-6">
          <SidebarSearch />
          <JustHeld />
          <NextUp />
          <ReconnectCard />
        </div>
      </div>

      <DashboardFooter />
    </main>
  );
}
