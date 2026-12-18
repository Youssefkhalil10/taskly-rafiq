import { membersResponseSchema } from "../schemas/membersSchema";

export async function getMembers(projectId: string) {
  const response = await fetch(`/api/projects/members?projectId=${projectId}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Unable to get members");
  }

  const data = await response.json();

  const validation = membersResponseSchema.safeParse(data);

  if (!validation.success) {
    throw new Error("Invalid members response");
  }

  return validation.data.members;
}
