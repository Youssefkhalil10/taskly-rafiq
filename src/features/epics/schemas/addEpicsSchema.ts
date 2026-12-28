import z from "zod";

export const addEpicSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters"),

  description: z.string().optional(),

  assignee_id: z.uuid("Invalid assignee").nullable().optional(),

  project_id: z.uuid("Invalid project ID").optional(),

  deadline: z.string().optional(),
});

export const addEpicFormSchema = addEpicSchema.omit({
  project_id: true,
});

export type AddEpicFormData = z.infer<typeof addEpicFormSchema>;
