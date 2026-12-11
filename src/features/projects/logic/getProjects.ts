export async function getProjects() {
  const response = await fetch("/api/projects");
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to get projects");
  }

  return data.projects;
}
