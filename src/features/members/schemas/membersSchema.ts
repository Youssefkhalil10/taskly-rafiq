import { z } from "zod";

export const memberSchema = z.object({
  id: z.string().uuid(),
  project_id: z.string().uuid(),
  user_id: z.string().uuid(),
  role: z.enum(["admin", "owner", "viewer", "member"]),
  created_at: z.string(),
  email: z.string().nullable(),
  name: z.string().nullable(),
});

export const membersResponseSchema = z.object({
  members: z.array(memberSchema),
});

export type Member = z.infer<typeof memberSchema>;
