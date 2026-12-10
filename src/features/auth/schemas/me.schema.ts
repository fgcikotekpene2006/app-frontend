import {z} from "zod";

export const profileSchema = z.object({
  id: z.string(),
  email: z.string(),
  fullName: z.string(),
  arm: z.string().nullable(),
  stream: z.string().nullable(),
  house: z.string(),
  profession: z.string().nullable(),
  city: z.string().nullable(),
  country: z.string().nullable(),
  bio: z.string().nullable(),
  phone: z.string().nullable(),
  avatarPath: z.string().nullable(),
  emailVisibility: z.string(),
  phoneVisibility: z.string(),
  cityVisibility: z.string(),
  professionVisibility: z.string(),
  status: z.enum(["pending", "active","suspended"]),
});
export type ProfileValues = z.infer<typeof profileSchema>;
