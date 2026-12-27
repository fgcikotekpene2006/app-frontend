"use client";

import { useState } from "react";

import ProfileHeader from "./ProfileHeader";
import ProfileTabs from "./ProfileTabs";
import ProfilePosts from "./ProfilePosts";
import ProfileDetails from "./ProfileDetails";
import ProfilePrivacy from "./ProfilePrivacy";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("Details");

  return (
    <div>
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
