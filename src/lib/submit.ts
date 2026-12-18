import type { EnquiryData } from "./validation";

export interface SubmitResult {
  ok: boolean;
  /** Reusable message shown in the error panel */
  message?: string;
  /** Echoed summary for the success panel */
  summary?: Record<string, string | number>;
}

/**
 * POSTs the enquiry to the Supabase Edge Function. The browser NEVER talks
 * to the database directly. Success is returned only after the server's
 * DB insert succeeds — never faked client-side.
 */
export async function submitEnquiry(data: EnquiryData): Promise<SubmitResult> {
  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined;

  if (!endpoint) {
    // Honest failure: without a configured endpoint we cannot save.
    return {
      ok: false,
      message:
        "The enquiry service is not configured yet. Please call or WhatsApp us — we'll be happy to help!",
    };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return {
        ok: false,
        message:
          res.status === 429
            ? "You've sent several enquiries just now. Please wait a little while and try again, or call us directly."
            : `We couldn't submit your enquiry right now. ${text || `(${res.status})`} Please try again, or call / WhatsApp us.`,
      };
    }

    const body = (await res.json()) as {
      ok?: boolean;
      summary?: Record<string, string | number>;
      message?: string;
    };

    if (!body.ok) {
      return {
        ok: false,
        message: body.message ?? "Something went wrong. Please try again.",
      };
    }

    return { ok: true, summary: body.summary };
  } catch {
    return {
      ok: false,
      message:
        "We couldn't reach the enquiry service (network error). Please try again, or call / WhatsApp us.",
    };
  }
}
