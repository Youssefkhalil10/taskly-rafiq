import { getAuthConfig } from "@/lib/auth/config";
import { ONE_MONTH_SECONDS } from "@/lib/cookies";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const accessToken = request.cookies.get("taskly_access_token")?.value;
  const refreshToken = request.cookies.get("taskly_refresh_token")?.value;
  const rememberMe =
    request.cookies.get("taskly_remember_me")?.value === "true";

  const loginUrl = new URL("/login", request.url);

  if (!accessToken && !refreshToken) {
    const response = NextResponse.redirect(loginUrl);

    response.cookies.delete("taskly_access_token");
    response.cookies.delete("taskly_refresh_token");
    response.cookies.delete("taskly_expires_at");
    response.cookies.delete("taskly_remember_me");

    return response;
  }

  // Check whether the current access token is valid.
  if (accessToken) {
    try {
      const { baseUrl, apiKey } = getAuthConfig();
      const authResponse = await fetch(`${baseUrl}/auth/v1/user`, {
        method: "GET",
        headers: {
          apikey: apiKey,
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      });
      if (authResponse.ok) {
        return NextResponse.next();
      }
      if (authResponse.status !== 401 && authResponse.status !== 403) {
        return new NextResponse("Authentication unavailable", {
          status: 503,
        });
      }
    } catch {
      return new NextResponse("Authentication unavailable", {
        status: 503,
      });
    }
  }

  // Refresh the session if the access token is invalid or missing.
  if (!refreshToken) {
    const response = NextResponse.redirect(loginUrl);

    response.cookies.delete("taskly_access_token");
    response.cookies.delete("taskly_refresh_token");
    response.cookies.delete("taskly_expires_at");
    response.cookies.delete("taskly_remember_me");

    return response;
  }

  try {
    const { baseUrl, apiKey } = getAuthConfig();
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

    if (!refreshResponse.ok) {
      if (refreshResponse.status === 400 || refreshResponse.status === 401) {
        const response = NextResponse.redirect(loginUrl);

        response.cookies.delete("taskly_access_token");
        response.cookies.delete("taskly_refresh_token");
        response.cookies.delete("taskly_expires_at");
        response.cookies.delete("taskly_remember_me");

        return response;
      }

      return new NextResponse("Authentication unavailable", {
        status: 503,
      });
    }

    const authData = await refreshResponse.json();

    if (
      typeof authData.access_token !== "string" ||
      !authData.access_token ||
      typeof authData.refresh_token !== "string" ||
      !authData.refresh_token ||
      typeof authData.expires_at !== "number" ||
      !Number.isFinite(authData.expires_at) ||
      typeof authData.expires_in !== "number" ||
      !Number.isFinite(authData.expires_in) ||
      authData.expires_in <= 0
    ) {
      const response = NextResponse.redirect(loginUrl);

      response.cookies.delete("taskly_access_token");
      response.cookies.delete("taskly_refresh_token");
      response.cookies.delete("taskly_expires_at");
      response.cookies.delete("taskly_remember_me");

      return response;
    }

    // Update cookies in the request so the current page can read them.
    request.cookies.set("taskly_access_token", authData.access_token);
    request.cookies.set("taskly_refresh_token", authData.refresh_token);
    request.cookies.set("taskly_expires_at", String(authData.expires_at));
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
    response.cookies.set("taskly_expires_at", String(authData.expires_at), {
      ...cookieOptions,
      ...(rememberMe ? { maxAge: ONE_MONTH_SECONDS } : {}),
    });

    response.cookies.set("taskly_remember_me", String(rememberMe), {
      ...cookieOptions,
      ...(rememberMe ? { maxAge: ONE_MONTH_SECONDS } : {}),
    });

    return response;
  } catch {
    return new NextResponse("There was an Error, please try again.", {
      status: 503,
    });
  }
}

export const config = {
  matcher: ["/project/:path*"],
};
