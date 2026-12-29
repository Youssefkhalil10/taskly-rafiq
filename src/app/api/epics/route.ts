import { addEpicSchema } from "@/features/epics/schemas/addEpicsSchema";
import { getAuthConfig } from "@/lib/auth/config";
import { getAccessToken } from "@/lib/auth/getAccessToken";
import { NextResponse } from "next/server";
import z from "zod";

export async function POST(request: Request) {
  try {
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid request body" },
        { status: 400 },
      );
    }

    const validation = addEpicSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          message: "Invalid project data",
          errors: z.treeifyError(validation.error),
        },
        { status: 400 },
      );
    }

    const { title, description, assignee_id, project_id, deadline } =
      validation.data;

    const accessToken = await getAccessToken();

    if (!accessToken) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 },
      );
    }

    // 4. Get Supabase configuration
    const { baseUrl, apiKey } = getAuthConfig();
    const epicsResponse = await fetch(`${baseUrl}/rest/v1/epics`, {
      method: "POST",
      headers: {
        apikey: apiKey,
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        description,
        assignee_id: assignee_id ?? null,
        project_id,
        deadline: deadline || null,
      }),
      cache: "no-store",
    });

    if (!epicsResponse.ok) {
      if (epicsResponse.status === 401) {
        return NextResponse.json(
          { message: "Not authenticated" },
          { status: 401 },
        );
      }

      return NextResponse.json(
        { message: "Unable to create epic, please try again" },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { message: "Epic created successfully" },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limitParam = searchParams.get("limit");
    const offsetParam = searchParams.get("offset");
    const limit = Number(limitParam);
    const offset = Number(offsetParam);
    const projectId = searchParams.get("projectId");
    const searchTerm = searchParams.get("searchTerm")?.trim() || "";

    if (
      !projectId ||
      limitParam === null ||
      offsetParam === null ||
      !Number.isInteger(limit) ||
      limit <= 0 ||
      !Number.isInteger(offset) ||
      offset < 0
    ) {
      return NextResponse.json(
        { message: "Something went wrong in url, please try again" },
        { status: 400 },
      );
    }

    const accessToken = await getAccessToken();
    const { baseUrl, apiKey } = getAuthConfig();

    const params = new URLSearchParams({
      project_id: `eq.${projectId}`,
      limit: String(limit),
      offset: String(offset),
    });
    if (searchTerm) {
      params.set("title", `ilike.%${searchTerm}%`);
    }

    const response = await fetch(
      `${baseUrl}/rest/v1/project_epics?${params.toString()}`,
      {
        method: "GET",
        headers: {
          apikey: apiKey,
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
          Prefer: "count=exact",
        },
        cache: "no-store",
      },
    );

    if (!response.ok) {
      const error = await response.json();

      return NextResponse.json(
        { message: error.message || "Unable to get epics" },
        { status: response.status },
      );
    }
    const contentRange = response.headers.get("Content-Range");
    const total = Number(contentRange?.split("/")[1]);

    if (!Number.isInteger(total) || total < 0) {
      return NextResponse.json(
        { message: "Invalid Project Epics count" },
        { status: 502 },
      );
    }
    const epics = await response.json();

    return NextResponse.json({ epics, total });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Something went wrong",
      },
      { status: 500 },
    );
  }
}
