import { z } from "zod";

export const joinSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required"),
  stream: z.union([z.literal(""), z.enum(["science", "arts", "commercial"])]),
  arm: z.string(),
  city: z.string(),
  country: z.string(),
  phone: z.string(),
  answers: z
    .record(z.string(), z.string())
    .refine((answers) => Object.keys(answers).length > 0, {
      message: "Please answer at least one question",
    }),
  profession: z.string(),
  house: z.string(),
});

export type JoinValues = z.infer<typeof joinSchema>;
