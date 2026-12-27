"use client";

import { useState } from "react";

import ProfileHeader from "@/features/profile/components/ProfileHeader";
import ProfileTabs from "@/features/profile/components/ProfileTabs";
import ProfilePosts from "@/features/profile/components/ProfilePosts";
import ProfileDetails from "@/features/profile/components/ProfileDetails";
import ProfilePrivacy from "@/features/profile/components/ProfilePrivacy";

export default function Profile() {
  const [activeTab, setActiveTab] = useState("Details");

  return (
    <div className="space-y-6">
      <ProfileHeader />

      <div className="border-line bg-surface overflow-hidden rounded-xl border">
        <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {activeTab === "Posts" && <ProfilePosts />}
        {activeTab === "Details" && <ProfileDetails />}
        {activeTab === "Privacy" && <ProfilePrivacy />}
      </div>
    </div>
  );
}
