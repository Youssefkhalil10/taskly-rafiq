import { addProjectSchema } from "@/features/projects/add-project/schemas/addProjectSchema";
import { projectsResponseSchema } from "@/features/projects/schemas/projectResponseSchema";
import { getAuthConfig } from "@/lib/auth/config";
import { getAccessToken } from "@/lib/auth/getAccessToken";
import { NextResponse } from "next/server";
import z from "zod";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limitParam = searchParams.get("limit");
  const offsetParam = searchParams.get("offset");

  const limit = Number(limitParam);
  const offset = Number(offsetParam);
  if (
    limitParam === null ||
    offsetParam === null ||
    !Number.isInteger(limit) ||
    limit <= 0 ||
    !Number.isInteger(offset) ||
    offset < 0
  ) {
    return NextResponse.json(
      { message: "Invalid pagination parameters" },
      { status: 400 },
    );
  }
  try {
    const accessToken = await getAccessToken();

    if (!accessToken) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 },
      );
    }

    const { baseUrl, apiKey } = getAuthConfig();

    const projectsResponse = await fetch(
      `${baseUrl}/rest/v1/rpc/get_projects?limit=${limit}&offset=${offset}`,
      {
        method: "GET",
        headers: {
          apikey: apiKey,
          Authorization: `Bearer ${accessToken}`,
          Prefer: "count=exact",
        },
        cache: "no-store",
      },
    );

    if (!projectsResponse.ok) {
      if (projectsResponse.status === 401) {
        return NextResponse.json(
          { message: "Not authenticated" },
          { status: 401 },
        );
      }

      return NextResponse.json(
        { message: "Unable to get projects, please try again" },
        { status: 502 },
      );
    }
    const contentRange = projectsResponse.headers.get("Content-Range");
    const total = Number(contentRange?.split("/")[1]);

    if (!Number.isInteger(total) || total < 0) {
      return NextResponse.json(
        { message: "Invalid projects count" },
        { status: 502 },
      );
    }

    const projects = await projectsResponse.json();
    const validation = projectsResponseSchema.safeParse(projects);

    if (!validation.success) {
      return NextResponse.json(
        { message: "Invalid projects response" },
        { status: 502 },
      );
    }

    return NextResponse.json({
      projects,
      total,
    });
  } catch {
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}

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

    const validation = addProjectSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          message: "Invalid project data",
          errors: z.treeifyError(validation.error),
        },
        { status: 400 },
      );
    }

    const { name, description } = validation.data;

    const accessToken = await getAccessToken();

    if (!accessToken) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 },
      );
    }

    // 4. Get Supabase configuration
    const { baseUrl, apiKey } = getAuthConfig();
    const projectResponse = await fetch(`${baseUrl}/rest/v1/projects`, {
      method: "POST",
      headers: {
        apikey: apiKey,
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        description,
      }),
      cache: "no-store",
    });

    if (!projectResponse.ok) {
      if (projectResponse.status === 401) {
        return NextResponse.json(
          { message: "Not authenticated" },
          { status: 401 },
        );
      }

      return NextResponse.json(
        { message: "Unable to create project, please try again" },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { message: "Project created successfully" },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const { name, projectId, description } = await request.json();
    const accessToken = await getAccessToken();
    if (!accessToken) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 },
      );
    }
    const validation = addProjectSchema.safeParse({
      name,
      description,
    });
    if (!validation.success) {
      return NextResponse.json(
        { message: "Invalid Project Data" },
        { status: 400 },
      );
    }

    const projectIdValidation = z.uuid().safeParse(projectId);
    if (!projectIdValidation.success) {
      return NextResponse.json(
        { message: "Invalid Project ID" },
        { status: 400 },
      );
    }

    const { baseUrl, apiKey } = getAuthConfig();
    const response = await fetch(
      `${baseUrl}/rest/v1/projects?id=eq.${projectId}`,
      {
        method: "PATCH",
        headers: {
          apikey: apiKey,
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          name,
          description,
        }),
        cache: "no-store",
      },
    );
    if (!response.ok) {
      return NextResponse.json(
        { message: "Unable to Update Project Data, please try again" },
        { status: 502 },
      );
    }
    return NextResponse.json(
      { message: "Project Data updated Successfully" },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
