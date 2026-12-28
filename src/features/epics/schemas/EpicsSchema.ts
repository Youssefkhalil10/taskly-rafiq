import z from "zod";

export const epicSchema = z.object({
  id: z.uuid(),

  project_id: z.uuid(),

  title: z.string(),

  description: z.string(),

  created_by: z.uuid(),

  assignee_id: z.uuid().nullable(),

  created_at: z.string(),

  updated_at: z.string(),

  deadline: z.string().nullable(),

  epic_number: z.number(),
});

export const epicsResponseSchema = z.array(epicSchema);

export type Epic = z.infer<typeof epicSchema>;
