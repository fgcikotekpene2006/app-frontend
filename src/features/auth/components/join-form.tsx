"use client";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DatePicker } from "@/components/ui/date-picker";

import {
  joinSchema,
  type JoinValues,
} from "@/features/auth/schemas/join.schema";

export default function JoinForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const form = useForm<JoinValues>({
    resolver: zodResolver(joinSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      maritalStatus: "",
      occupation: "",
      houseInSchool: "",
      gender: "",
    },
  });

  const onSubmit = async (values: JoinValues) => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      setSuccessMessage("");

      (values.email,
        values.firstName,
        values.lastName,
        values.dateOfBirth,
        values.maritalStatus,
        values.occupation,
        values.houseInSchool,
        values.gender,
        setSuccessMessage(
          "If an account exists with this email, you'll receive a password reset link shortly.",
        ));
      console.log(values);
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
        <label
          className="text-ink block text-sm font-semibold"
          htmlFor="first-name"
        >
          First Name
        </label>
        <input
          id="first-name"
          type="text"
          placeholder="Enter your First Name..."
          {...form.register("firstName")}
          className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
        />
        {form.formState.errors.firstName && (
          <p className="text-sm text-red-600">
            {form.formState.errors.firstName.message}
          </p>
        )}
      </div>

      <div>
        <label
          className="text-ink block text-sm font-semibold"
          htmlFor="last-name"
        >
          Last Name
        </label>
        <input
          id="last-name"
          type="text"
          placeholder="Enter your Last Name..."
          {...form.register("lastName")}
          className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
        />
        {form.formState.errors.lastName && (
          <p className="text-sm text-red-600">
            {form.formState.errors.lastName.message}
          </p>
        )}
      </div>
      <div>
        <label
          className="text-ink block text-sm font-semibold"
          htmlFor="gender"
        >
          Gender
        </label>
        <select
          id="gender"
          {...form.register("gender")}
          className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
        >
          <option value="">Select your gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="non-binary">Non binary</option>
          <option value="prefer-not-to-say">Prefer not to say</option>
        </select>
        {form.formState.errors.gender && (
          <p className="text-sm text-red-600">
            {form.formState.errors.gender.message}
          </p>
        )}
      </div>
      <div>
        <label
          className="text-ink block text-sm font-semibold"
          htmlFor="date-of-birth"
        >
          Date of birth
        </label>
        <Controller
          name="dateOfBirth"
          control={form.control}
          render={({ field }) => (
            <DatePicker
              value={field.value ? new Date(field.value) : undefined}
              onChange={(date) =>
                field.onChange(date ? date.toISOString().split("T")[0] : "")
              }
            />
          )}
        />
        {form.formState.errors.dateOfBirth && (
          <p className="text-sm text-red-600">
            {form.formState.errors.dateOfBirth.message}
          </p>
        )}
      </div>
      <div>
        <label
          className="text-ink block text-sm font-semibold"
          htmlFor="marital-status"
        >
          Marital Status
        </label>
        <select
          id="marital status"
          {...form.register("maritalStatus")}
          className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
        >
          <option value="">Select marital status</option>
          <option value="married">Married</option>
          <option value="single">Single</option>
          <option value="divorced">Divorced</option>
          <option value="widowed">Widowed</option>
          <option value="prefernottosay"> Prefer not to say</option>
        </select>

        {form.formState.errors.maritalStatus && (
          <p className="text-sm text-red-600">
            {form.formState.errors.maritalStatus.message}
          </p>
        )}
      </div>
      <div>
        <label
          className="text-ink block text-sm font-semibold"
          htmlFor="occupation"
        >
          Occupation
        </label>
        <input
          id="occupation"
          type="text"
          placeholder="Enter your Occupation here..."
          {...form.register("occupation")}
          className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
        />
        {form.formState.errors.occupation && (
          <p className="text-sm text-red-600">
            {form.formState.errors.occupation.message}
          </p>
        )}
      </div>

      <div>
        <label
          className="text-ink block text-sm font-semibold"
          htmlFor="house-in-school"
        >
          House in School
        </label>
        <select
          id="house-in-school"
          {...form.register("houseInSchool")}
          className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 transition outline-none focus:ring-2"
        >
          <option value="">Select House in School</option>
          <option value="gongola-river-house">Gongola River House</option>
          <option value="ogun-river-house">Ogun River House</option>
          <option value="rima-river-house">Rima River House</option>
          <option value="cross-river-house">Cross River House</option>
          <option value="benue-river-house">Benue River House</option>
          <option value="niger-river-house">Niger River House</option>
        </select>
        {form.formState.errors.email && (
          <p className="text-sm text-red-600">
            {form.formState.errors.email.message}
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
        {isLoading ? "Sending..." : "Link sent"}
      </button>
    </form>
  );
}
