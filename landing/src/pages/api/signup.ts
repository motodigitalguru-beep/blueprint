import type { APIRoute } from "astro";
import { Resend } from "resend";
import { z } from "zod";

export const prerender = false;

const BodySchema = z.object({
  email: z.string().email().max(254),
});

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export const POST: APIRoute = async ({ request }) => {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json(400, { error: "Invalid JSON" });
  }

  const parsed = BodySchema.safeParse(payload);
  if (!parsed.success) {
    return json(400, { error: "Please enter a valid email address." });
  }

  const apiKey = import.meta.env.RESEND_API_KEY;
  const audienceId = import.meta.env.RESEND_AUDIENCE_ID;

  if (!apiKey || !audienceId) {
    console.error("Missing RESEND_API_KEY or RESEND_AUDIENCE_ID env var");
    return json(500, { error: "Server is not configured. Try again later." });
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.contacts.create({
      email: parsed.data.email,
      audienceId,
      unsubscribed: false,
    });

    if (error) {
      // Resend returns an error object for things like "already exists".
      // We treat duplicates as success to avoid leaking list membership.
      const msg = (error.message || "").toLowerCase();
      if (msg.includes("already") || msg.includes("exists")) {
        return json(200, { ok: true });
      }
      console.error("Resend error:", error);
      return json(502, { error: "Could not subscribe right now. Try again." });
    }

    return json(200, { ok: true });
  } catch (err) {
    console.error("Unexpected signup error:", err);
    return json(500, { error: "Something went wrong on our end." });
  }
};
