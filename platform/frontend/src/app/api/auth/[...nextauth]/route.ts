import { NextRequest, NextResponse } from "next/server";

// TODO: Replace this placeholder with a real authentication proxy once the
// backend auth endpoints (JWT / OAuth) are finalized.
// TODO: Implement CSRF protection for state-changing auth operations.
// TODO: Add rate-limiting middleware to prevent brute-force attacks.

const API_BASE = process.env.API_URL || "http://localhost:3001/api/v1";

/**
 * GET /api/auth/[...nextauth]
 *
 * Placeholder handler that will eventually proxy authentication requests
 * (session checks, OAuth callbacks, etc.) to the backend API.
 */
export async function GET(request: NextRequest) {
  const { searchParams, pathname } = request.nextUrl;

  // Extract the auth sub-path after /api/auth/
  const segments = pathname.replace(/^\/api\/auth\/?/, "");

  try {
    const backendUrl = new URL(`${API_BASE}/auth/${segments}`);
    searchParams.forEach((value, key) => {
      backendUrl.searchParams.set(key, value);
    });

    // TODO: Proxy the request to the backend once auth endpoints are ready.
    // const response = await fetch(backendUrl.toString(), {
    //   headers: {
    //     "Content-Type": "application/json",
    //     ...(request.headers.get("authorization")
    //       ? { Authorization: request.headers.get("authorization")! }
    //       : {}),
    //   },
    // });
    // const data = await response.json();
    // return NextResponse.json(data, { status: response.status });

    return NextResponse.json(
      {
        message: "Auth GET endpoint placeholder",
        path: segments || "/",
        backendTarget: backendUrl.toString(),
        status: "not_implemented",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[auth/GET] Error:", error);
    return NextResponse.json(
      { error: "Internal server error in auth proxy" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/auth/[...nextauth]
 *
 * Placeholder handler that will eventually proxy authentication mutations
 * (login, logout, token refresh, etc.) to the backend API.
 */
export async function POST(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segments = pathname.replace(/^\/api\/auth\/?/, "");

  try {
    const body = await request.json().catch(() => ({}));

    // TODO: Proxy the request to the backend once auth endpoints are ready.
    // const response = await fetch(`${API_BASE}/auth/${segments}`, {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     ...(request.headers.get("authorization")
    //       ? { Authorization: request.headers.get("authorization")! }
    //       : {}),
    //   },
    //   body: JSON.stringify(body),
    // });
    // const data = await response.json();
    // return NextResponse.json(data, { status: response.status });

    return NextResponse.json(
      {
        message: "Auth POST endpoint placeholder",
        path: segments || "/",
        backendTarget: `${API_BASE}/auth/${segments}`,
        receivedBody: Object.keys(body as Record<string, unknown>),
        status: "not_implemented",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[auth/POST] Error:", error);
    return NextResponse.json(
      { error: "Internal server error in auth proxy" },
      { status: 500 }
    );
  }
}
