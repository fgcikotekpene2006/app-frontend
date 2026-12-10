
import { z } from "zod";

export const onboardingQuestionsSchema = z.object({
  questions: z.array(z.string()),
});

export type OnboardingQuestions = z.infer<
  typeof onboardingQuestionsSchema
>;
