import { getAuthConfig } from "@/lib/auth/config";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("taskly_access_token")?.value;
  const refreshToken = cookieStore.get("taskly_refresh_token")?.value;

  let remoteSignOutSucceeded = false;
  let finalAccessToken = accessToken;
  const { baseUrl, apiKey } = getAuthConfig();

  if (!accessToken && refreshToken) {
    try {
      const refreshResponse = await fetch(
        `${baseUrl}/auth/v1/token?grant_type=refresh_token`,
        {
          method: "POST",
          headers: {
            apikey: apiKey,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            refresh_token: refreshToken,
          }),
          cache: "no-store",
        },
      );
      if (refreshResponse.ok) {
        const refreshData = await refreshResponse.json();
        finalAccessToken = refreshData.access_token;
      }
    } catch {}
  }
  if (finalAccessToken) {
    try {
      const authResponse = await fetch(
        `${baseUrl}/auth/v1/logout?scope=global`,
        {
          method: "POST",
          headers: {
            apikey: apiKey,
            Authorization: `Bearer ${finalAccessToken}`,
          },
          cache: "no-store",
        },
      );
      remoteSignOutSucceeded = authResponse.ok;
    } catch {
      //local cookies will be removed if req fails
    }
  }
  const response = NextResponse.json({
    message: "Session cleared",
    remoteSignOutSucceeded,
  });
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 0,
  };
  response.cookies.set("taskly_access_token", "", cookieOptions);
  response.cookies.set("taskly_refresh_token", "", cookieOptions);
  response.cookies.set("taskly_remember_me", "", cookieOptions);
  return response;
}
