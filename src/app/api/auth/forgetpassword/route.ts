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
    redirectURL.searchParams.set(
      "redirect_to",
      "http://localhost:3000/reset-password",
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
    const data = await response.json();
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
