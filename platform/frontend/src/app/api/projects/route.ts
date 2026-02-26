import { NextRequest, NextResponse } from "next/server";

// TODO: Add request validation with zod schemas.
// TODO: Implement response caching headers for public project listings.
// TODO: Add rate-limiting per user/IP.

const API_BASE = process.env.API_URL || "http://localhost:3001/api/v1";

/**
 * GET /api/projects
 *
 * Proxies project listing and filtering requests to the backend API.
 * Forwards all query parameters (page, limit, status, category, search, etc.)
 * and the Authorization header for authenticated requests.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  try {
    const backendUrl = new URL(`${API_BASE}/projects`);
    searchParams.forEach((value, key) => {
      backendUrl.searchParams.set(key, value);
    });

    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    const authorization = request.headers.get("authorization");
    if (authorization) {
      headers["Authorization"] = authorization;
    }

    const response = await fetch(backendUrl.toString(), {
      method: "GET",
      headers,
      // TODO: Evaluate whether Next.js caching (revalidate) makes sense here
      // or if the data should always be fresh.
      next: { revalidate: 0 },
    });

    const data: unknown = await response.json();

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("[projects/GET] Failed to proxy request:", error);

    return NextResponse.json(
      { error: "Failed to fetch projects from backend" },
      { status: 502 }
    );
  }
}
