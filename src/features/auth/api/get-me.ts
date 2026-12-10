import apiFetch from "@/lib/api-client";
import { profileSchema, type ProfileValues } from "../schemas/me.schema";

export async function getMe() {
  const profile = apiFetch<ProfileValues>("/me", undefined, profileSchema);
  if (!profile) {
    throw new Error("Profile response was empty.");
  }
  return profile;
}
