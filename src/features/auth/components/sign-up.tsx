"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUp } from "../api/sign-up";
import {
  signUpSchema,
  type SignUpValues,
} from "@/features/auth/schemas/sign-up.schema";

export default function SignUp() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const form = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: SignUpValues) => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      setSuccessMessage("");

      const result = await signUp(values.email, values.password);

      setSuccessMessage(
        "Account created. Please check your email to confirm your account.",
      );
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
        Request membership
      </h1>
      <p className="text-ink-soft text-center text-sm">
        Enter your details here
      </p>

      <div>
        <label className="text-ink block text-sm font-semibold" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="Enter your Email..."
          {...form.register("email")}
          className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
        />
        {form.formState.errors.email && (
          <p className="text-sm text-red-600">
            {form.formState.errors.email.message}
          </p>
        )}
      </div>
      <div>
        <label
          className="text-ink block text-sm font-semibold"
          htmlFor="password"
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          placeholder="Enter your Last Name..."
          {...form.register("password")}
          className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
        />
        {form.formState.errors.password && (
          <p className="text-sm text-red-600">
            {form.formState.errors.password.message}
          </p>
        )}
      </div>

      <div>
        <label
          className="text-ink block text-sm font-semibold"
          htmlFor="confirm-password"
        >
          Confirm Password
        </label>
        <input
          id="confirm-password"
          type="password"
          placeholder="Confirm password"
          {...form.register("confirmPassword")}
          className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
        />
        {form.formState.errors.confirmPassword && (
          <p className="text-sm text-red-600">
            {form.formState.errors.confirmPassword.message}
          </p>
        )}
      </div>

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
      <button
        type="submit"
        disabled={isLoading}
        className="bg-gold text-navy w-full rounded-full px-6 py-3 font-semibold transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
