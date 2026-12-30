import { getAuthConfig } from "@/lib/auth/config";
import { getAccessToken } from "@/lib/auth/getAccessToken";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ epicId: string }> },
) {
  try {
    const { epicId } = await params;

    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get("projectId");

    if (!projectId || !epicId) {
      return NextResponse.json(
        { message: "Invalid project id or epic Id" },
        { status: 400 },
      );
    }

    const accessToken = await getAccessToken();
    const { baseUrl, apiKey } = getAuthConfig();

    const response = await fetch(
      `${baseUrl}/rest/v1/project_epics?project_id=eq.${projectId}&id=eq.${epicId}`,
      {
        method: "GET",
        headers: {
          apikey: apiKey,
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      },
    );
    if (!response.ok) {
      const error = await response.json();
      return NextResponse.json(
        { message: error.message || "Failed to load epic details" },
        { status: response.status },
      );
    }

    const epic = await response.json();
    if (!epic.length) {
      return NextResponse.json({ message: "Epic not found" }, { status: 404 });
    }
    return NextResponse.json({ epic });
  } catch {
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
