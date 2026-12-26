import type { z } from "zod";
import { addEpicSchema } from "../schemas/addEpicsSchema";
type AddEpicData = z.infer<typeof addEpicSchema>;

export async function createEpic(data: AddEpicData) {
  const response = await fetch("/api/epics", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unable to create epic");
  }

  return result;
}
