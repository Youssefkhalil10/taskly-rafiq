export function getAuthConfig() {
  const baseUrl = process.env.AUTH_BASE_URL;
  const apiKey = process.env.AUTH_API_KEY;

  if (!baseUrl || !apiKey) {
    throw new Error("Missing auth environment variables.");
  }

  return {
    baseUrl,
    apiKey,
  };
}
