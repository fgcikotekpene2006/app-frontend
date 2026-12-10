"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  updatePasswordValues,
  type UpdatePasswordValues,
} from "@/features/auth/schemas/update-password.schema";

export default function UpdatePassword() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isRecoveryReady, setIsRecoveryReady] = useState(false);
  const [isCheckingRecovery, setIsCheckingRecovery] = useState(true);

  const router = useRouter();
  const form = useForm<UpdatePasswordValues>({
    resolver: zodResolver(updatePasswordValues),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: UpdatePasswordValues) => {
    if (!isRecoveryReady) return;
    try {
      setIsLoading(true);
      setErrorMessage("");
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        password: values.password,
      });
      if (error) {
        throw error;
      }
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (
        (event === "PASSWORD_RECOVERY" || event === "INITIAL_SESSION") &&
        session
      ) {
        setIsRecoveryReady(true);
      }
      if (event === "SIGNED_OUT") {
        setIsRecoveryReady(false);
      }
    });

    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      setIsRecoveryReady(Boolean(session));
      setIsCheckingRecovery(false);
    };

    checkSession();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return (
    <form
      className="border-line bg-surface mx-auto mt-6 flex w-full max-w-md flex-col gap-5 rounded-2xl border p-6 shadow-lg sm:p-8"
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
    >
      <h1 className="font-heading text-ink text-center text-3xl font-bold">
        Create a new password
      </h1>
      <p className="text-ink-soft text-center text-sm">
        Choose a new password for your FGC alumni account.
      </p>

      {errorMessage && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMessage}
        </p>
      )}

      <label
        className="text-ink block text-sm font-semibold"
        htmlFor="password"
      >
        Enter new password
      </label>
      <input
        id="password"
        type="password"
        placeholder="enter your password..."
        {...form.register("password")}
        className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
      />
      {form.formState.errors.password && (
        <p className="text-sm text-red-600">
          {form.formState.errors.password.message}
        </p>
      )}
      <label
        className="text-ink block text-sm font-semibold"
        htmlFor="confirmPassword"
      >
        Confirm new password
      </label>
      <input
        id="confirmPassword"
        type="password"
        placeholder="Password must match..."
        {...form.register("confirmPassword")}
        className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
      />
      {form.formState.errors.confirmPassword && (
        <p className="text-sm text-red-600">
          {form.formState.errors.confirmPassword.message}
        </p>
      )}
      {isCheckingRecovery && <p>Checking your reset link...</p>}
      {!isCheckingRecovery && !isRecoveryReady && (
        <p role="alert">
          This password reset link is invalid or has expired. Please request a
          new one.
        </p>
      )}
      <button
        type="submit"
        disabled={isLoading || !isCheckingRecovery || !isRecoveryReady}
        className="bg-gold text-navy w-full rounded-full px-6 py-3 font-semibold transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Updating password..." : "Update password"}
      </button>
    </form>
  );
}
