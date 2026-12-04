import { z } from "zod";

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1, "should not be empty"),
  rememberMe: z.boolean().default(false),
});

export type loginInput = z.input<typeof loginSchema>; // before zod
export type loginValues = z.output<typeof loginSchema>; // after zod
