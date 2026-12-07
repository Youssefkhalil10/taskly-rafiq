import { getAuthConfig } from "@/lib/auth/config";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const {
      email,
      password,
      data: { name, job_title },
    } = await request.json();

    if (
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password ||
      typeof name !== "string" ||
      !name.trim() ||
      (job_title !== undefined && typeof job_title !== "string")
    ) {
      return NextResponse.json({ message: "Invalid data" }, { status: 400 });
    }
    const { baseUrl, apiKey } = getAuthConfig();
    const authResponse = await fetch(`${baseUrl}/auth/v1/signup`, {
      method: "POST",
      headers: {
        apikey: apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
        data: {
          name,
          job_title: job_title?.trim() || "",
        },
      }),
      cache: "no-store",
    });
    const authData = await authResponse.json();
    if (!authResponse.ok) {
      return NextResponse.json(
        { message: "Invalid data, please try again" },
        { status: 401 },
      );
    }
    return NextResponse.json({
      message: "Account created successfully",
      user: {
        id: authData.user.id,
        email: authData.user.email,
      },
    });
  } catch {
    return NextResponse.json(
      { message: "Something went wrond. please try again." },
      { status: 500 },
    );
  }
}
