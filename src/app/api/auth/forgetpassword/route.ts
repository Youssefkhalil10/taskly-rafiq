import { getAuthConfig } from "@/lib/auth/config";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (typeof email !== "string" || !email.trim()) {
      return NextResponse.json(
        { message: "Invalid request data" },
        { status: 400 },
      );
    }
    const { baseUrl, apiKey } = getAuthConfig();
    const redirectURL = new URL(`${baseUrl}/auth/v1/recover`);
    const appURL = process.env.NEXT_PUPBLIC_APP_URL;
    if (!appURL) {
      throw new Error("NEXT_PUBLIC_APP_URL is not configured");
    }
    redirectURL.searchParams.set(
      "redirect_to",
      new URL("/reset-password", appURL).toString(),
    );
    const response = await fetch(redirectURL, {
      method: "POST",
      headers: {
        apikey: apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json({ message: "Invalid email" }, { status: 401 });
    }

    return NextResponse.json(
      {
        message:
          "If an account exists with this email, a password reset link has been sent.",
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { message: "Something went wrong, please try again" },
      { status: 500 },
    );
  }
}
