import type { ReactNode } from "react";
import SideBar from "./member-sidebar";
export default function MemberLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <SideBar />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
