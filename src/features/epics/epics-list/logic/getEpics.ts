import { epicsResponseSchema } from "../../schemas/EpicsSchema";

export async function getEpics(
  projectId: string,
  limit: number,
  offset: number,
  searchTerm: string = "",
) {
  const response = await fetch(
    `/api/epics?projectId=${projectId}&limit=${limit}&offset=${offset}&searchTerm=${encodeURIComponent(searchTerm)}`,
    {
      method: "GET",
      cache: "no-store",
    },
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Unable to get epics");
  }

  const data = await response.json();

  const validation = epicsResponseSchema.safeParse(data);

  if (!validation.success) {
    throw new Error("Invalid epics response");
  }

  return validation.data;
}
