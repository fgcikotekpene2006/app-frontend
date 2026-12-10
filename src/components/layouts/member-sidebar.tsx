"use client";
import { paths } from "@/config/paths";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Images,
  BookOpen,
  BriefcaseBusiness,
  Wallet,
  Activity,
  UserRound,
  Briefcase,
} from "lucide-react";
const navigation = [
  {
    group: "COMMUNITY",
    label: "Dashboard",
    href: paths.dashboard,
    icon: LayoutDashboard,
  },
  {
    group: "COMMUNITY",
    label: "Directory",
    href: paths.directory,
    icon: Users,
  },
  {
    group: "COMMUNITY",
    label: "Events",
    href: paths.events,
    icon: CalendarDays,
  },
  {
    group: "COMMUNITY",
    label: "Chapters",
    href: paths.chapters,
    icon: BookOpen,
  },
  {
    group: "COMMUNITY",
    label: "Activities",
    href: paths.activities,
    icon: Activity,
  },

  {
    group: "COMMUNITY",
    label: "Gallery",
    href: paths.gallery,
    icon: Images,
  },
  {
    group: "CLASS LIFE",
    label: "Businesses",
    href: paths.businesses,
    icon: BriefcaseBusiness,
  },
  {
    group: "CLASS LIFE",
    label: "Dues",
    href: paths.dues,
    icon: Wallet,
  },
  {
    group: "CLASS LIFE",
    label: "Our Work",
    href: paths.ourWork,
    icon: Briefcase,
  },
  {
    group: "YOUR",
    label: "Profile",
    href: paths.profile,
    icon: UserRound,
  },
];

export default function SideBar() {
  const pathname = usePathname();
  return (
    <aside className="bg-sidebar flex min-h-screen w-64 flex-col p-5 text-white">
      <div className="mb-10 flex items-center gap-3">
        <div className="bg-gold text-navy flex h-11 items-center justify-center rounded-xl font-bold">
          FGC
        </div>
        <div>
          <p className="font-bold text-white">FGC '06</p>
          <p className="text-xs text-white/70">Alumni Network</p>
        </div>
      </div>
      {navigation.map((nav, index) => {
        const Icon = nav.icon;
        const isActive = pathname === nav.href;
        const showGroup =
          index === 0 || navigation[index - 1]?.group !== nav.group;
        return (
          <div key={nav.href}>
            {showGroup && (
              <p className="mt-6 mb-3 text-xs font-semibold tracking-widest text-white/50">
                {nav.group}
              </p>
            )}
            <Link
              className={`mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-white/80 transition ${isActive ? "bg-white/20 text-white " : "text-white/80 hover:bg-white/10 hover:text-white "}`}
              href={nav.href}
            >
              <Icon size={20} />
              {nav.label}
            </Link>
          </div>
        );
      })}
    </aside>
  );
}
