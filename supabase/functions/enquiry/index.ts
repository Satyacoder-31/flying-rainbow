// Supabase Edge Function: enquiry
// Runtime: Deno. Deploy with:
//   supabase functions deploy enquiry --no-verify-jwt
//
// Flow:
//   1. CORS preflight
//   2. Rate limit by IP (simple in-memory window; swap for a table-based
//      limiter on multi-instance deployments)
//   3. Honeypot check (bots get a fake 200 — never tip them off)
//   4. Re-validate with the SAME zod rules as the client
//      (src/lib/validation.ts — keep both in sync)
//   5. Insert into public.enquiries with the service-role key
//   6. Send notification email via Resend
//   7. Success (200) is returned ONLY after the DB insert succeeds.
//      If the email fails, the enquiry is still saved, the error is
//      logged, and notified=false is flagged for retry.
//
// Env vars (supabase secrets set ...):
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY  (provided by the platform)
//   RESEND_API_KEY                            (or SMTP_* if using SMTP)
//   NOTIFY_EMAIL   e.g. support@flyingrainbow.in

import { z } from "npm:zod@3.23.8";

const CORS = {
  "Access-Control-Allow-Origin": "*", // lock down to your site origin in production
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });

/* ---------------------------- validation ---------------------------- */
// Mirrors src/lib/validation.ts — keep both in sync.

const normaliseIndianMobile = (raw: string): string => {
  let v = raw.replace(/[\s()\-.]/g, "");
  v = v.replace(/^\+?91(?=\d{10}$)/, "");
  v = v.replace(/^0(?=\d{10}$)/, "");
  return v;
};

const todayISO = () =>
  new Date(new Date().getTime() - new Date().getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);

const enquirySchema = z.object({
  parentName: z.string().trim().min(2).max(60),
  childName: z.string().trim().min(2).max(60),
  childAge: z.coerce.number().int().min(2).max(16),
  phone: z
    .string()
    .trim()
    .transform(normaliseIndianMobile)
    .refine((v) => /^[6-9]\d{9}$/.test(v)),
  email: z.string().trim().email().max(120),
  centre: z.enum(["Kilpauk", "Porur – Samayapuram", "No preference"]),
  programme: z
    .enum([
      "Creative Drawing",
      "Creative Colouring",
      "Creative Crafts",
      "Puppetry Art",
      "Kids Library",
      "Kids & Parents Workshops",
      "Not sure",
    ])
    .default("Not sure"),
  preferredDate: z
    .string()
    .optional()
    .refine((v) => !v || v >= todayISO()),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
  company: z.string().optional().default(""), // honeypot
  consent: z.boolean().optional(), // client enforces literal(true)
});

type Enquiry = z.infer<typeof enquirySchema>;

/* ---------------------------- rate limit ---------------------------- */

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear(); // crude memory guard
  return list.length > MAX_PER_WINDOW;
}

/* ------------------------------ email ------------------------------- */

async function sendEmail(e: Enquiry, id: string): Promise<void> {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  const to = Deno.env.get("NOTIFY_EMAIL") ?? "support@flyingrainbow.in";
  if (!apiKey) {
    console.error("RESEND_API_KEY not set — enquiry saved but not notified");
    return;
  }

  const rows = Object.entries({
    Parent: e.parentName,
    Child: `${e.childName} (${e.childAge} yrs)`,
    Phone: e.phone,
    Email: e.email,
    Centre: e.centre,
    Programme: e.programme,
    "Preferred date": e.preferredDate || "—",
    Message: e.message || "—",
    "Enquiry ID": id,
  })
    .map(([k, v]) => `<tr><th align="left" style="padding:4px 12px 4px 0">${k}</th><td>${v}</td></tr>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Flying Rainbow Enquiries <enquiries@resend.dev>", // set your verified domain
      to: [to],
      subject: `New enquiry — ${e.childName} (${e.centre})`,
      html: `<h2 style="font-family:sans-serif">New consultation enquiry</h2>
             <table style="font-family:sans-serif;font-size:14px">${rows}</table>`,
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Resend error ${res.status}: ${text}`);
  }
}

/* ----------------------------- handler ------------------------------ */

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ ok: false, message: "Method not allowed" }, 405);

  // Rate limit by IP (x-forwarded-for behind the platform proxy)
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return json(
      { ok: false, message: "Too many enquiries. Please try again later." },
      429,
    );
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return json({ ok: false, message: "Invalid JSON body" }, 400);
  }

  // Honeypot: bots fill hidden fields → respond like success, save nothing
  const company = (payload as { company?: unknown })?.company;
  if (typeof company === "string" && company.trim() !== "") {
    console.warn(`Honeypot triggered from ${ip}`);
    return json({ ok: true, summary: {} });
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return json(
      {
        ok: false,
        message: `${first?.path?.join(".") || "Form"}: ${first?.message ?? "Validation failed"}`,
      },
      422,
    );
  }
  const e = parsed.data;

  // Insert with the service-role key — the browser never touches the DB
  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

  let enquiryId: string;
  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/enquiries`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${serviceKey}`,
        apikey: serviceKey,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        parent_name: e.parentName,
        child_name: e.childName,
        child_age: e.childAge,
        phone: e.phone,
        email: e.email,
        centre: e.centre,
        programme: e.programme,
        preferred_date: e.preferredDate || null,
        message: e.message || null,
        source: "website",
      }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Insert failed ${res.status}: ${text}`);
    }
    const rows = await res.json();
    enquiryId = rows[0].id;
  } catch (err) {
    console.error("DB insert error:", err);
    return json(
      {
        ok: false,
        message:
          "We couldn't save your enquiry just now. Please try again in a moment, or call / WhatsApp us.",
      },
      502,
    );
  }

  // Notify — failure must NOT fail the request (enquiry is already saved)
  let notified = false;
  try {
    await sendEmail(e, enquiryId);
    notified = true;
  } catch (err) {
    console.error("Email notification error:", err, "enquiry:", enquiryId);
  }

  if (!notified) {
    // Flag for retry (e.g. a scheduled job re-sends rows where notified=false)
    await fetch(
      `${supabaseUrl}/rest/v1/enquiries?id=eq.${enquiryId}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${serviceKey}`,
          apikey: serviceKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ notified: false }),
      },
    ).catch((err) => console.error("Flag notified=false failed:", err));
  }

  return json({
    ok: true,
    summary: {
      parentName: e.parentName,
      childName: e.childName,
      childAge: e.childAge,
      centre: e.centre,
      programme: e.programme,
      reference: enquiryId,
    },
  });
});
