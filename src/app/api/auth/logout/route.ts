import { getAuthConfig } from "@/lib/auth/config";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStor = await cookies();
  const accessToken = cookieStor.get("taskly_access_token")?.value;

  let remoteSignOutSucceeded = false;
  if (accessToken) {
    try {
      const { baseUrl, apiKey } = getAuthConfig();
      const authResponse = await fetch(
        `${baseUrl}/auth/v1/logout?scope=global`,
        {
          method: "POST",
          headers: {
            apikey: apiKey,
            Authorization: `Bearer ${accessToken}`,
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
