export async function getEpicDetails(projectId: string, epicId: string) {
  const response = await fetch(`/api/epics/${epicId}?projectId=${projectId}`, {
    method: "GET",
    cache: "no-store",
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error("Faild to load epic details.");
  }

  console.log("Epic API response:", data);

  if (!data.epic?.length) {
    throw new Error("Epic not found.");
  }

  return data.epic[0];
}
