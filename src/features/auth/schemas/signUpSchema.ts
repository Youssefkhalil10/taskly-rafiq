import { z } from "zod";

export const signUpSchema = z
  .object({
    name: z
      .string()
      .min(3, "Name must be at least 3 characters")
      .max(50, "The max length is 50 charcters")
      .regex(
        /^\p{L}[\p{L}\p{M}]*(?: [\p{L}][\p{L}\p{M}]*)*$/u,
        "Name can only contain letters with single spaces between words",
      ),
    email: z.email(),
    password: z
      .string()
      .min(8, "The min length is 8 chars.")
      .max(64, "The max length is 64 chars.")
      .regex(
        /^(?=\S{8,64}$)(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])/,
        "Password must contain uppercase, lowercase, number, and special character with no spaces",
      ), //(length)(A)(a)(numbers)(*)
    confirmPassword: z.string(),
    jobTitle: z.string().optional().or(z.literal("")),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password don't match ",
    path: ["confirmPassword"],
  });

export type SignUpValues = z.infer<typeof signUpSchema>;
