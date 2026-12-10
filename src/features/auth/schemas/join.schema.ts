import { z } from "zod";

export const joinSchema = z.object({
  email: z.string().email(),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  maritalStatus: z.string().min(1, "Please select your marital status"),
  gender: z.string().min(1, "Please select your gender"),
  occupation: z.string().min(1, "Occupation is required"),
  houseInSchool: z
    .string()
    .min(1, "Please select the house you were in school"),
});

export type JoinValues = z.infer<typeof joinSchema>;
