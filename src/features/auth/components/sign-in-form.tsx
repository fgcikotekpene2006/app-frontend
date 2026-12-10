"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import {
  credentials,
  type Credentials,
} from "@/features/auth/schemas/sign-in.schema";
import { createClient } from "@/lib/supabase/client";

export function SignInForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const form = useForm<Credentials>({
    resolver: zodResolver(credentials),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: Credentials) => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });

      if (error) {
        throw error;
      }
      router.push("/join");
      router.refresh();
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
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
    >
      <h1 className="font-heading text-ink text-center text-3xl font-bold">
        Welcome back
      </h1>
      <p className="text-ink-soft text-center text-sm">
        Sign in to access your alumni network.
      </p>
      {errorMessage && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMessage}
        </p>
      )}

      <label className="text-ink block text-sm font-semibold" htmlFor="email">
        Email
      </label>
      <input
        id="email"
        type="email"
        placeholder="enter your email..."
        {...form.register("email")}
        className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
      />
      {form.formState.errors.email && (
        <p className="txt-sm text-red-500">
          {form.formState.errors.email.message}
        </p>
      )}
      <label
        className="text-ink block text-sm font-semibold"
        htmlFor="password"
      >
        Password
      </label>
      <input
        id="password"
        type="password"
        placeholder="enter password..."
        {...form.register("password")}
        className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
      />
      {form.formState.errors.password && (
        <p className="text-sm text-red-500">
          {form.formState.errors.password.message}
        </p>
      )}
      <div className="flex justify-end">
        <Link
          href="/reset"
          className="text-royal mt-2 text-sm font-medium underline-offset-4 transition hover:underline"
        >
          Forgot password?
        </Link>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="bg-gold text-navy w-full rounded-full px-6 py-3 font-semibold transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
