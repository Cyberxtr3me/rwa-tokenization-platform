import { NextRequest, NextResponse } from "next/server";

// TODO: Add zod request body validation for POST.
// TODO: Implement idempotency key support to prevent duplicate investments.
// TODO: Add rate-limiting per user.
// TODO: Consider adding request logging/audit trail for financial operations.

const API_BASE = process.env.API_URL || "http://localhost:3001/api/v1";

/**
 * Builds a common headers object forwarding the Authorization token
 * from the incoming request to the backend.
 */
function buildProxyHeaders(request: NextRequest): HeadersInit {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  const authorization = request.headers.get("authorization");
  if (authorization) {
    headers["Authorization"] = authorization;
  }

  return headers;
}

/**
 * GET /api/investments
 *
 * Proxies investment listing requests to the backend API.
 * Forwards query parameters (page, limit, projectId, status, etc.)
 * and the Authorization header.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  try {
    const backendUrl = new URL(`${API_BASE}/investments`);
    searchParams.forEach((value, key) => {
      backendUrl.searchParams.set(key, value);
    });

    const response = await fetch(backendUrl.toString(), {
      method: "GET",
      headers: buildProxyHeaders(request),
      next: { revalidate: 0 },
    });

    const data: unknown = await response.json();

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("[investments/GET] Failed to proxy request:", error);

    return NextResponse.json(
      { error: "Failed to fetch investments from backend" },
      { status: 502 }
    );
  }
}

/**
 * POST /api/investments
 *
 * Proxies investment creation requests to the backend API.
 * The request body is expected to contain the investment details
 * (projectId, amount, paymentMethod, etc.).
 */
export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();

    // TODO: Validate the request body against a zod schema before proxying.
    // Example:
    // const parsed = createInvestmentSchema.safeParse(body);
    // if (!parsed.success) {
    //   return NextResponse.json(
    //     { error: "Validation failed", details: parsed.error.flatten() },
    //     { status: 400 }
    //   );
    // }

    const response = await fetch(`${API_BASE}/investments`, {
      method: "POST",
      headers: buildProxyHeaders(request),
      body: JSON.stringify(body),
    });

    const data: unknown = await response.json();

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("[investments/POST] Failed to proxy request:", error);

    return NextResponse.json(
      { error: "Failed to create investment via backend" },
      { status: 502 }
    );
  }
}
