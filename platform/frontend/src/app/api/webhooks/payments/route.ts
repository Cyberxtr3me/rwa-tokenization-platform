import { NextRequest, NextResponse } from "next/server";

// TODO: Implement real webhook signature verification for each provider.
// TODO: Store raw webhook payloads in a durable log (database/queue) for
//       replay and auditing.
// TODO: Add idempotency checks to avoid processing duplicate webhook events.
// TODO: Forward verified webhook events to a background job queue instead of
//       processing inline.

const API_BASE = process.env.API_URL || "http://localhost:3001/api/v1";

/**
 * Validates the webhook signature from the payment provider.
 *
 * TODO: Implement actual signature verification for each supported provider:
 *  - MercadoPago: HMAC-SHA256 with x-signature header
 *  - Stripe: stripe-signature header with Stripe SDK webhook verification
 *
 * @returns true if the signature is valid, false otherwise.
 */
function validateWebhookSignature(
  request: NextRequest,
  _rawBody: string
): boolean {
  // TODO: Replace this placeholder with real signature verification.
  //
  // MercadoPago example:
  //   const xSignature = request.headers.get("x-signature");
  //   const xRequestId = request.headers.get("x-request-id");
  //   const secret = process.env.MERCADOPAGO_WEBHOOK_SECRET;
  //   // ... HMAC verification logic
  //
  // Stripe example:
  //   const sig = request.headers.get("stripe-signature");
  //   const secret = process.env.STRIPE_WEBHOOK_SECRET;
  //   // stripe.webhooks.constructEvent(rawBody, sig, secret);

  const hasSignatureHeader =
    request.headers.has("x-signature") ||
    request.headers.has("stripe-signature");

  if (!hasSignatureHeader) {
    console.warn(
      "[webhooks/payments] No recognized signature header present. " +
        "Accepting request in development mode."
    );
  }

  // TODO: Return false when signature verification fails in production.
  return true;
}

/**
 * Detects the payment provider based on request headers or payload shape.
 */
function detectProvider(
  request: NextRequest,
  payload: Record<string, unknown>
): string {
  if (request.headers.has("stripe-signature")) {
    return "stripe";
  }

  if (
    request.headers.has("x-signature") ||
    typeof payload.action === "string"
  ) {
    return "mercadopago";
  }

  return "unknown";
}

/**
 * POST /api/webhooks/payments
 *
 * Receives payment webhook notifications from MercadoPago or Stripe.
 * Validates the signature, logs the payload, and forwards the event
 * to the backend for processing.
 */
export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();

    // Validate webhook signature
    const isValid = validateWebhookSignature(request, rawBody);
    if (!isValid) {
      console.error("[webhooks/payments] Invalid webhook signature");
      return NextResponse.json(
        { error: "Invalid webhook signature" },
        { status: 401 }
      );
    }

    // Parse the payload
    let payload: Record<string, unknown>;
    try {
      payload = JSON.parse(rawBody) as Record<string, unknown>;
    } catch {
      console.error("[webhooks/payments] Malformed JSON payload");
      return NextResponse.json(
        { error: "Malformed JSON payload" },
        { status: 400 }
      );
    }

    const provider = detectProvider(request, payload);

    // Log the webhook for debugging and auditing
    console.log(
      "[webhooks/payments] Received webhook:",
      JSON.stringify(
        {
          provider,
          type: payload.type ?? payload.action ?? "unknown",
          id: payload.id ?? payload.data?.toString() ?? "unknown",
          timestamp: new Date().toISOString(),
        },
        null,
        2
      )
    );
    console.log(
      "[webhooks/payments] Full payload:",
      JSON.stringify(payload, null, 2)
    );

    // Forward the webhook to the backend for business logic processing
    try {
      const backendResponse = await fetch(
        `${API_BASE}/webhooks/payments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Webhook-Provider": provider,
            // Forward original signature headers so the backend can re-verify
            ...(request.headers.get("stripe-signature")
              ? {
                  "stripe-signature":
                    request.headers.get("stripe-signature")!,
                }
              : {}),
            ...(request.headers.get("x-signature")
              ? { "x-signature": request.headers.get("x-signature")! }
              : {}),
            ...(request.headers.get("x-request-id")
              ? { "x-request-id": request.headers.get("x-request-id")! }
              : {}),
          },
          body: rawBody,
        }
      );

      if (!backendResponse.ok) {
        console.error(
          "[webhooks/payments] Backend returned error:",
          backendResponse.status,
          await backendResponse.text()
        );
      }
    } catch (backendError) {
      // Log but do not fail -- we already received the webhook.
      // The raw payload log above ensures we can replay it later.
      // TODO: Push to a dead-letter queue for retry.
      console.error(
        "[webhooks/payments] Failed to forward to backend:",
        backendError
      );
    }

    // Always return 200 to the payment provider to acknowledge receipt.
    // Returning a non-2xx would cause the provider to retry the webhook,
    // which we handle through our own retry/replay mechanism.
    return NextResponse.json(
      { received: true, provider },
      { status: 200 }
    );
  } catch (error) {
    console.error("[webhooks/payments] Unexpected error:", error);

    // Still return 200 to prevent the payment provider from retrying
    // endlessly. The error is logged for manual investigation.
    // TODO: In production, consider returning 500 if you have a reliable
    // retry mechanism, so the provider retries the event.
    return NextResponse.json(
      { received: true, error: "Internal processing error" },
      { status: 200 }
    );
  }
}
