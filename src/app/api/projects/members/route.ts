import { membersResponseSchema } from "@/features/members/schemas/membersSchema";
import { getAuthConfig } from "@/lib/auth/config";
import { getAccessToken } from "@/lib/auth/getAccessToken";
import { NextResponse } from "next/server";
import z from "zod";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get("projectId");

    const validation = z.uuid().safeParse(projectId);

    if (!validation.success) {
      return NextResponse.json(
        { message: "Invalid project ID" },
        { status: 400 },
      );
    }

    const accessToken = await getAccessToken();

    if (!accessToken) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 },
      );
    }

    const { baseUrl, apiKey } = getAuthConfig();

    const membersResponse = await fetch(
      `${baseUrl}/rest/v1/rpc/get_project_members`,
      {
        method: "POST",
        headers: {
          apikey: apiKey,
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          p_project_id: projectId,
        }),
        cache: "no-store",
      },
    );

    if (!membersResponse.ok) {
      if (membersResponse.status === 401) {
        return NextResponse.json(
          { message: "Not authenticated" },
          { status: 401 },
        );
      }

      return NextResponse.json(
        { message: "Unable to get project members, please try again" },
        { status: 502 },
      );
    }

    const members = await membersResponse.json();

    const validationMembers = membersResponseSchema.safeParse({ members });

    if (!validation.success) {
      return NextResponse.json(
        { message: "Invalid members response from server" },
        { status: 502 },
      );
    }

    return NextResponse.json(validationMembers.data);
  } catch {
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
