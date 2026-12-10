"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  resetPasswordSchema,
  type ResetPasswordValues,
} from "@/features/auth/schemas/reset-password.schema";
import { createClient } from "@/lib/supabase/client";

export default function ResetPassword() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onReset = async (values: ResetPasswordValues) => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(
        values.email,
        {
          redirectTo:
            "http://localhost:3000/auth/confirm?next=/update-password",
        },
      );

      setSuccessMessage(
        "If an account exists with this email, you'll receive a password reset link shortly.",
      );

      if (error) {
        throw error;
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      className="border-line bg-surface mx-auto mt-6 flex w-full max-w-md flex-col gap-5 rounded-2xl border p-6 shadow-lg sm:p-8"
      onSubmit={form.handleSubmit(onReset)}
      noValidate
    >
      <h1 className="font-heading text-ink text-center text-3xl font-bold">
        Reset
      </h1>
      <p className="text-ink-soft text-center text-sm">
        Enter your email and we'll send you a link to reset your password
      </p>
      <label className="text-ink block text-sm font-semibold" htmlFor="email">
        Send reset link
      </label>

      {successMessage && (
        <p
          role="status"
          className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700"
        >
          {successMessage}
        </p>
      )}

      {errorMessage && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMessage}
        </p>
      )}
      <input
        id="email"
        type="email"
        placeholder="enter your email..."
        {...form.register("email")}
        className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
      />
      {form.formState.errors.email && (
        <p className="text-sm text-red-600">
          {form.formState.errors.email.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isLoading || isSent}
        className="bg-gold text-navy w-full rounded-full px-6 py-3 font-semibold transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Sending..." : isSent ? "Link sent" : "Send reset link"}
      </button>
    </form>
  );
}
