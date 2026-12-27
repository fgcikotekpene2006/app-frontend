import React from "react";
import MemberLayout from "@/components/layouts/member-layout";

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <MemberLayout>{children}</MemberLayout>;
}
