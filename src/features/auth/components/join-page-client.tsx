
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ApiRequestError } from "@/lib/api-client";
import { useMe } from "../hooks/use-me";
import SignUp from "./sign-up";
import JoinForm from "./join-form";

export default function JoinPageClient() {
  const [hasSession, setHasSession] = useState<boolean | null>(null);

  useEffect(() => {
    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setHasSession(Boolean(session));
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setHasSession(Boolean(session));
    });

    return () => subscription.unsubscribe();
  }, []);

  if (hasSession === null) {
    return <p className="py-10 text-center">Checking account...</p>;
  }

  if (!hasSession) {
    return <SignUp />;
  }

  return <MembershipStep />;
}

function MembershipStep() {
  const { data, isPending, error } = useMe();
  const router = useRouter();

  useEffect(() => {
    if (data?.status === "pending") {
      router.replace("/pending");
    }

    if (data?.status === "active") {
      router.replace("/dashboard");
    }
  }, [data, router]);

  if (isPending) {
    return <p className="py-10 text-center">Checking membership...</p>;
  }

  if (error instanceof ApiRequestError && error.code === "NOT_FOUND") {
    return <JoinForm />;
  }

  if (error) {
    return (
      <p className="py-10 text-center">
        Unable to check your membership. Please try again.
      </p>
    );
  }

  return <p className="py-10 text-center">Redirecting...</p>;
}
