"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  joinSchema,
  type JoinValues,
} from "@/features/auth/schemas/join.schema";
import { useOnboardingQuestions } from "../hooks/use-onboardingQuestions";

export default function JoinForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const { data, error, isPending } = useOnboardingQuestions();

  const form = useForm<JoinValues>({
    resolver: zodResolver(joinSchema),
    defaultValues: {
      fullName: "",
      stream: "",
      arm: "",
      city: "",
      country: "",
      phone: "",
      answers: {},
      profession: "",
      house: "",
    },
  });

  const onSubmit = async (values: JoinValues) => {
    setIsLoading(true);
    setSuccessMessage("");

    try {
      // API submission will be connected next.
      setSuccessMessage("Form validation passed.");
      console.log(values);
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass =
    "border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2";

  const labelClass = "text-ink block text-sm font-semibold";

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
        <label className={labelClass} htmlFor="full-name">
          Full Name
        </label>
        <input
          id="full-name"
          type="text"
          placeholder="Enter your full name"
          {...form.register("fullName")}
          className={inputClass}
        />
        {form.formState.errors.fullName && (
          <p className="text-sm text-red-600">
            {form.formState.errors.fullName.message}
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="stream">
          Stream
        </label>
        <select id="stream" {...form.register("stream")} className={inputClass}>
          <option value="">Select your stream</option>
          <option value="science">Science</option>
          <option value="arts">Arts</option>
          <option value="commercial">Commercial</option>
        </select>
        {form.formState.errors.stream && (
          <p className="text-sm text-red-600">
            {form.formState.errors.stream.message}
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="arm">
          Arm
        </label>
        <input
          id="arm"
          type="text"
          placeholder="Enter your arm"
          {...form.register("arm")}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="house">
          House in School
        </label>
        <select id="house" {...form.register("house")} className={inputClass}>
          <option value="">Select your house</option>
          <option value="Gongola River House">Gongola River House</option>
          <option value="Ogun River House">Ogun River House</option>
          <option value="Rima River House">Rima River House</option>
          <option value="Cross River House">Cross River House</option>
          <option value="Benue River House">Benue River House</option>
          <option value="Niger River House">Niger River House</option>
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="profession">
          Profession
        </label>
        <input
          id="profession"
          type="text"
          placeholder="Enter your profession"
          {...form.register("profession")}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="city">
          City
        </label>
        <input
          id="city"
          type="text"
          placeholder="Enter your city"
          {...form.register("city")}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="country">
          Country
        </label>
        <input
          id="country"
          type="text"
          placeholder="Enter your country"
          {...form.register("country")}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="phone">
          Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          placeholder="Enter your phone number"
          {...form.register("phone")}
          className={inputClass}
        />
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="text-ink font-semibold">
          School Verification Questions
        </h2>
        {isPending && <p>Loading questions...</p>}
        {error && (
          <p className="text-sm text-red-600">Unable to load questions.</p>
        )}
        {data?.questions.map((question, index) => (
          <div key={question}>
            <label
              className="text-ink block text-sm font-semibold"
              htmlFor={`question-${index}`}
            >
              {question}
            </label>
            <input
              id={`question-${index}`}
              type="text"
              placeholder="Enter your answer"
              {...form.register(`answers.${question}`)}
              className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2"
            />
          </div>
        ))}
      </div>

      {successMessage && (
        <p role="status" className="text-sm text-green-700">
          {successMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="bg-gold text-navy w-full rounded-full px-6 py-3 font-semibold transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Submitting..." : "Submit application"}
      </button>
    </form>
  );
}
