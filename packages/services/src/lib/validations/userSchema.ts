import z from "zod";

export const userSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required"),
  password: z
    .string()
    .min(1, "Password is required")
    .max(20, "Password must be less than 20 characters"),
  profileId: z.string().nullable().optional(),
});

export type UserData = z.infer<typeof userSchema>;
