import { AddProjectValues } from "../../add-project/schemas/addProjectSchema";

export async function updateProject(
  formValues: AddProjectValues,
  projectId: string,
) {
  const response = await fetch("/api/projects", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      projectId,
      name: formValues.name,
      description: formValues.description,
    }),
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Faild to update project data.");
  }
  return result;
}
