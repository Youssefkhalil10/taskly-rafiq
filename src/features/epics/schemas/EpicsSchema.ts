import z from "zod";

export const epicSchema = z.object({
  id: z.uuid(),

  project_id: z.uuid(),

  title: z.string(),

  description: z.string(),

  created_by: z
    .object({
      id: z.uuid(),
      name: z.string().nullable(),
    })
    .nullable(),

  assignee: z
    .object({
      id: z.uuid(),
      name: z.string().nullable(),
    })
    .nullable(),

  created_at: z.string(),

  updated_at: z.string(),

  deadline: z.string().nullable(),

  epic_number: z.number(),
});

export const epicsResponseSchema = z.object({
  epics: z.array(epicSchema),
  total: z.number(),
});

export type Epic = z.infer<typeof epicSchema>;
