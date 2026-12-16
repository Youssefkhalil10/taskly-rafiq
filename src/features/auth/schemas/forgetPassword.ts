import { z } from "zod";

export const forgetPasswordSchema = z.object({
  email: z
    .email("please enter a valid email address")
    .min(1, "Email is required"),
});

export type ForgetPasswordValues = z.infer<typeof forgetPasswordSchema>;
