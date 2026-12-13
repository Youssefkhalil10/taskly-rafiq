import { getAuthConfig } from "@/lib/auth/config";
import { ONE_MONTH_SECONDS } from "@/lib/cookies";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    //get req from loginForm page
    const { email, password, rememberMe } = await request.json();

    //handle error
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      typeof rememberMe !== "boolean"
    ) {
      return NextResponse.json(
        { message: "Invalid request data" },
        { status: 400 },
      );
    }

    //get authConfig to fetch the data.
    const { baseUrl, apiKey } = getAuthConfig();

    //fetch data
    const authResponse = await fetch(
      `${baseUrl}/auth/v1/token?grant_type=password`,
      {
        method: "POST",
        headers: {
          apikey: apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
        cache: "no-store",
      },
    );
    //handle authResponse.
    const authData = await authResponse.json();
    if (!authResponse.ok) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 },
      );
    }

    if (
      typeof authData.access_token !== "string" ||
      !authData.access_token ||
      typeof authData.refresh_token !== "string" ||
      !authData.refresh_token ||
      typeof authData.expires_at !== "number" ||
      !Number.isFinite(authData.expires_at) ||
      typeof authData.expires_in !== "number" ||
      !Number.isFinite(authData.expires_in) ||
      authData.expires_in <= 0 ||
      !authData.user ||
      typeof authData.user !== "object"
    ) {
      return NextResponse.json(
        { message: "Invalid authentication response" },
        { status: 502 },
      );
    }
    const response = NextResponse.json({
      user: authData.user,
    });

    //handle cookies
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      path: "/",
    };

    //handle accessToken
    response.cookies.set("taskly_access_token", authData.access_token, {
      ...cookieOptions,
      ...(rememberMe ? { maxAge: authData.expires_in } : {}),
    });

    //handle refreshToken
    response.cookies.set("taskly_refresh_token", authData.refresh_token, {
      ...cookieOptions,
      ...(rememberMe ? { maxAge: ONE_MONTH_SECONDS } : {}),
    });
    //handle expires_at
    response.cookies.set("taskly_expires_at", String(authData.expires_at), {
      ...cookieOptions,
      ...(rememberMe ? { maxAge: ONE_MONTH_SECONDS } : {}),
    });

    //handle rememberMe
    response.cookies.set("taskly_remember_me", String(rememberMe), {
      ...cookieOptions,
      ...(rememberMe ? { maxAge: ONE_MONTH_SECONDS } : {}),
    });
    return response;
  } catch {
    return NextResponse.json(
      {
        message: "Something went wrong, Please try again.",
      },
      { status: 500 },
    );
  }
}
