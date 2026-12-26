export async function getProjects(limit: number, offset: number) {
  const response = await fetch(`/api/projects?limit=${limit}&offset=${offset}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to get projects");
  }

  return {
    projects: data.projects,
    total: data.total,
  };
}
