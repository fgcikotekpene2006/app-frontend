"use client";
import { useMe } from "../hooks/use-me";
import { ApiRequestError } from "@/lib/api-client";

export default function Profile() {
  const { data, isPending, error } = useMe();

  if (isPending) {
    return <div>Loading profile...</div>;
  }

  if (error instanceof ApiRequestError && error.code === "NOT_FOUND") {
    return <p>Please complete your membership onboarding</p>;
  }
  if (error) {
    return <p>Unable to load your profile.</p>;
  }

  if (data?.status === "pending") {
    return <p>Your membership is awaiting approval.</p>;
  }
  return (
    <div>
      <h1>Welcome {data?.fullName}</h1>
    </div>
  );
}
