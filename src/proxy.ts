import { getAuthConfig } from "@/lib/auth/config";
import { ONE_MONTH_SECONDS } from "@/lib/cookies";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  console.log("[Proxy] Running:", request.nextUrl.pathname);
  const accessToken = request.cookies.get("taskly_access_token")?.value;
  const refreshToken = request.cookies.get("taskly_refresh_token")?.value;
  const rememberMe =
    request.cookies.get("taskly_remember_me")?.value === "true";

  const loginUrl = new URL("/login", request.url);

  if (!accessToken && !refreshToken) {
    return NextResponse.redirect(loginUrl);
  }

  const { baseUrl, apiKey } = getAuthConfig();

  // Check whether the current access token is valid.
  if (accessToken) {
    try {
      const authResponse = await fetch(`${baseUrl}/auth/v1/user`, {
        method: "GET",
        headers: {
          apikey: apiKey,
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      });
      console.log("[Proxy] Access token status:", authResponse.status);
      if (authResponse.ok) {
        return NextResponse.next();
      }
    } catch {
      return NextResponse.redirect(loginUrl);
    }
  }

  console.log("[Proxy] Attempting token refresh...");

  // Refresh the session if the access token is invalid or missing.
  if (!refreshToken) {
    return NextResponse.redirect(loginUrl);
  }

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
    console.log("[Proxy] Refresh status:", refreshResponse.status);

    if (!refreshResponse.ok) {
      return NextResponse.redirect(loginUrl);
    }

    const authData = await refreshResponse.json();

    // Update cookies in the request so the current page can read them.
    request.cookies.set("taskly_access_token", authData.access_token);
    request.cookies.set("taskly_refresh_token", authData.refresh_token);

    const response = NextResponse.next({
      request,
    });

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      path: "/",
    };

    response.cookies.set("taskly_access_token", authData.access_token, {
      ...cookieOptions,
      ...(rememberMe ? { maxAge: authData.expires_in } : {}),
    });

    response.cookies.set("taskly_refresh_token", authData.refresh_token, {
      ...cookieOptions,
      ...(rememberMe ? { maxAge: ONE_MONTH_SECONDS } : {}),
    });

    response.cookies.set("taskly_remember_me", String(rememberMe), {
      ...cookieOptions,
      ...(rememberMe ? { maxAge: ONE_MONTH_SECONDS } : {}),
    });

    return response;
  } catch {
    return NextResponse.redirect(loginUrl);
  }
}

export const config = {
  matcher: ["/project/:path*"],
};
