import { getAuthConfig } from "@/lib/auth/config";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("taskly_access_token")?.value;

    if (!accessToken) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 },
      );
    }
    const { baseUrl, apiKey } = getAuthConfig();
    const authResponse = await fetch(`${baseUrl}/auth/v1/user`, {
      method: "GET",
      headers: {
        apikey: apiKey,
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    });

    if (!authResponse.ok) {
      return NextResponse.json(
        { message: "Unable to get user data" },
        { status: 401 },
      );
    }
    const user = await authResponse.json();

    return NextResponse.json({
      user: {
        name: user.user_metadata?.name ?? "",
        job_title: user.user_metadata?.job_title ?? "",
      },
    });
  } catch {
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
