import { resetPasswordSchema } from "@/features/auth/schemas/resetPassword";
import { getAuthConfig } from "@/lib/auth/config";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { password } = await request.json();
    const validation = resetPasswordSchema.shape.password.safeParse(password);
    if (!validation.success) {
      return NextResponse.json(
        { message: "Invalid password" },
        { status: 400 },
      );
    }

    const cookieStore = await cookies();
    const recoveryToken = cookieStore.get("taskly_recovery_token")?.value;

    if (!recoveryToken) {
      return NextResponse.json(
        { message: "Recovery session expired." },
        { status: 401 },
      );
    }

    const { baseUrl, apiKey } = getAuthConfig();

    const response = await fetch(`${baseUrl}/auth/v1/user`, {
      method: "PUT",
      headers: {
        apikey: apiKey,
        Authorization: `Bearer ${recoveryToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password }),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { message: result.message || "Unable to update password" },
        { status: response.status },
      );
    }

    cookieStore.delete("taskly_recovery_token");

    return NextResponse.json(
      {
        message:
          "Your password has been updated successfully. You can now log in",
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
