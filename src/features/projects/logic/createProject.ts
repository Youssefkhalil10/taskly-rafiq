import { AddProjectValues } from "../add-project/schemas/addProjectSchema";

export async function creatProject(formValues: AddProjectValues) {
  const response = await fetch("/api/projects", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formValues),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to create project.");
  }

  return result;
}
