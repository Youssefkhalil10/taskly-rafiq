import { z } from "zod";

export const projectResponseSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  description: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  created_by: z.uuid(),
  updated_at: z.iso.datetime({ offset: true }),
  role: z.string(),
});

export const projectsResponseSchema = z.array(projectResponseSchema);
