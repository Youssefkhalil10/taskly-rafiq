import { getAuthConfig } from "@/lib/auth/config";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { accessToken } = await request.json();
    if (typeof accessToken !== "string" || !accessToken) {
      return NextResponse.json(
        { message: "Invalid recovery token" },
        { status: 400 },
      );
    }

    const { baseUrl, apiKey } = getAuthConfig();
    const response = await fetch(`${baseUrl}/auth/v1/user`, {
      headers: {
        apikey: apiKey,
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { message: "Invalid or expired recovery session" },
        { status: 401 },
      );
    }

    const cookieStore = await cookies();

    cookieStore.set("taskly_recovery_token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });
    return NextResponse.json(
      { message: "Recovery session created successfully" },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
