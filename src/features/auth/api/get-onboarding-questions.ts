import apiFetch from "@/lib/api-client";
import {
  onboardingQuestionsSchema,
  type OnboardingQuestions,
} from "../schemas/onboarding-questions.schema";

export async function getOnboardingQuestions(): Promise<OnboardingQuestions> {
  const result = await apiFetch<OnboardingQuestions>(
    "/onboarding/questions",
    undefined,
    onboardingQuestionsSchema,
  );
  if (!result) {
    throw new Error("Questions failed to load.");
  }
  return result;
}
