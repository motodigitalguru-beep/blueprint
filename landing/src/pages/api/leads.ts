import type { APIRoute } from "astro";
import { z } from "zod";

export const prerender = false;

const LeadSchema = z.object({
  name: z.string().trim().max(120).optional().default(""),
  company: z.string().trim().max(160).optional().default(""),
  website: z.string().trim().max(240).optional().default(""),
  email: z.string().email().max(254),
  message: z.string().trim().max(2000).optional().default(""),
  source: z.literal("flow-code-labs.io"),
  hp: z.string().trim().max(200).optional().default(""),
});

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

export const POST: APIRoute = async ({ request }) => {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json(400, { ok: false, error: "Invalid JSON" });
  }

  const parsed = LeadSchema.safeParse(payload);
  if (!parsed.success) {
    return json(400, { ok: false, error: "Ungültige Anfrage." });
  }

  const lead = parsed.data;

  // Honeypot: bots that fill hidden fields are silently accepted and dropped.
  if (lead.hp) {
    return json(200, { ok: true });
  }

  const endpoint = import.meta.env.AAIOS_LEADS_ENDPOINT || "https://api.flow-code-labs.io/api/leads";
  const secret = import.meta.env.AAIOS_LEADS_SECRET;

  if (!secret) {
    console.error("Missing AAIOS_LEADS_SECRET");
    return json(500, { ok: false, error: "Lead endpoint not configured" });
  }

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-AAIOS-Lead-Secret": secret,
      },
      body: JSON.stringify(lead),
    });
    const data = await upstream.json().catch(() => ({}));

    if (upstream.status === 401) {
      return json(502, { ok: false, error: "Lead gateway authentication failed" });
    }

    return json(upstream.status, data);
  } catch (err) {
    console.error("AAIOS lead forwarding failed:", err);
    return json(502, { ok: false, error: "Lead gateway unavailable" });
  }
};
