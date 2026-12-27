"use client";
import { paths } from "@/config/paths";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { canAccessAdminScreen } from "@/features/management/access";
import { useRolePreview } from "@/stores/role-preview";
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
  Plus,
  LogOut,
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
  const { role } = useRolePreview();
  const canAccessAdmin = canAccessAdminScreen(role);
  const navigationItems = [
    ...navigation,
    ...(canAccessAdmin
      ? [
          {
            group: "ADMIN",
            label: "Admin",
            href: paths.admin,
            icon: Briefcase,
          },
        ]
      : []),
  ];
  const handleSignOut = async () => {};
  return (
    <aside className="bg-sidebar sticky top-0 flex h-screen w-64 max-w-64 min-w-64 flex-none flex-col overflow-y-auto p-5 text-white">
      <div className="mb-6 flex items-center gap-3">
        <div className="bg-gold text-navy flex h-11 w-11 items-center justify-center rounded-xl font-bold">
          FGC
        </div>

        <div>
          <p className="font-bold text-white">FGC &apos;06</p>
          <p className="text-xs text-white/70">Alumni Network</p>
        </div>
      </div>

      <Link
        href={paths.activities}
        className="bg-gold text-navy mb-5 flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold transition hover:opacity-90"
      >
        <Plus size={20} />
        Create Post
      </Link>

      <nav className="flex-1">
        {navigationItems.map((nav, index) => {
          const Icon = nav.icon;
          const isActive = pathname === nav.href;
          const showGroup =
            index === 0 || navigationItems[index - 1]?.group !== nav.group;

          return (
            <div key={nav.href}>
              {showGroup && (
                <p className="mt-4 mb-2 text-xs font-semibold tracking-widest text-white/50">
                  {nav.group}
                </p>
              )}

              <Link
                href={nav.href}
                className={`mb-1 flex items-center gap-3 rounded-xl px-4 py-2.5 transition ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {nav.label}
              </Link>
            </div>
          );
        })}
      </nav>

      <button
        onClick={handleSignOut}
        className="text-navy bg-gold mt-4 flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-white/10 hover:text-white"
      >
        <LogOut size={19} />
        Sign Out
      </button>
    </aside>
  );
}
