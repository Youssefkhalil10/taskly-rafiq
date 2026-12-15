import { getAccessToken } from "./getAccessToken";
import { getAuthConfig } from "./config";

export async function userData() {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return null;
  }
  const { baseUrl, apiKey } = getAuthConfig();
  const response = await fetch(`${baseUrl}/auth/v1/user`, {
    method: "GET",
    headers: {
      apikey: apiKey,
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });
  if (!response.ok) {
    return null;
  }
  const user = await response.json();
  return {
    name: user.user_metadata?.name ?? "",
    job_title: user.user_metadata?.job_title ?? "",
  };
}
