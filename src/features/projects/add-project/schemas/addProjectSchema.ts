import { z } from "zod";

export const addProjectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Project title must be at least 3 characters.")
    .max(100, "Project title max chars is 100"),
  description: z.string().max(500, "max length of description is 500"),
});

export type AddProjectValues = z.infer<typeof addProjectSchema>;
