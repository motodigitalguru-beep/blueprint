import type { APIRoute } from "astro";
import { Resend } from "resend";
import { z } from "zod";

export const prerender = false;

const BodySchema = z.object({
  email: z.string().email().max(254),
  intent: z.enum(["early-access", "founders-access"]).optional().default("founders-access"),
});

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => {
    switch (c) {
      case "&": return "&amp;";
      case "<": return "&lt;";
      case ">": return "&gt;";
      case '"': return "&quot;";
      case "'": return "&#39;";
      default: return c;
    }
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
  const fromEmail = import.meta.env.FROM_EMAIL;
  const notifyEmail = import.meta.env.NOTIFY_EMAIL;

  if (!apiKey || !audienceId || !fromEmail || !notifyEmail) {
    console.error("Missing required env var(s): RESEND_API_KEY, RESEND_AUDIENCE_ID, FROM_EMAIL, NOTIFY_EMAIL");
    return json(500, { error: "Server is not configured. Try again later." });
  }

  const resend = new Resend(apiKey);
  const { email, intent } = parsed.data;
  const intentLabel = intent === "founders-access" ? "Founders Access" : "Early Access";

  // 1. Add to Resend audience.
  try {
    const { error } = await resend.contacts.create({
      email,
      audienceId,
      unsubscribed: false,
    });

    if (error) {
      const msg = (error.message || "").toLowerCase();
      const isDuplicate = msg.includes("already") || msg.includes("exists");
      if (!isDuplicate) {
        console.error("Resend audience error:", error);
        return json(502, { error: "Could not subscribe right now. Try again." });
      }
      // Duplicate signup — silent-success. Don't re-send confirmation, don't notify owner.
      return json(200, { ok: true });
    }
  } catch (err) {
    console.error("Unexpected audience error:", err);
    return json(500, { error: "Something went wrong on our end." });
  }

  // 2. Send confirmation + owner-notification in parallel.
  // Failures here are logged but don't fail the signup — the contact is already in the list.
  const fromAddress = `AI Tresor <${fromEmail}>`;
  const safeEmail = escapeHtml(email);
  const ts = new Date().toISOString();

  const [confirmation, notification] = await Promise.allSettled([
    resend.emails.send({
      from: fromAddress,
      to: email,
      subject: `Dein AI Tresor ${intentLabel} ist vorgemerkt`,
      html: `<p>Hey,</p>
<p>du bist fuer den AI Tresor ${intentLabel} vorgemerkt. Wir melden uns, sobald der lokale AI Tresor getestet werden kann — kein Spam, keine fremden Listen.</p>
<p>Hinweis: Das ist noch keine Zahlung und kein Kaufvertrag. Der geplante Founders-Preis liegt bei 19 Euro.</p>
<p>Wichtig: Bitte sende uns keine Zugangsdaten, Passwoerter, API-Keys oder Recovery-Codes per E-Mail oder Formular.</p>
<p>Wenn du dich nicht eingetragen hast, ignoriere diese Mail einfach — deine Adresse (${safeEmail}) wird fuer nichts anderes genutzt.</p>
<p>— AI Tresor</p>`,
      text: `Hey,

du bist fuer den AI Tresor ${intentLabel} vorgemerkt. Wir melden uns, sobald der lokale AI Tresor getestet werden kann — kein Spam, keine fremden Listen.

Hinweis: Das ist noch keine Zahlung und kein Kaufvertrag. Der geplante Founders-Preis liegt bei 19 Euro.

Wichtig: Bitte sende uns keine Zugangsdaten, Passwoerter, API-Keys oder Recovery-Codes per E-Mail oder Formular.

Wenn du dich nicht eingetragen hast, ignoriere diese Mail einfach — deine Adresse (${email}) wird fuer nichts anderes genutzt.

— AI Tresor`,
    }),
    resend.emails.send({
      from: fromAddress,
      to: notifyEmail,
      subject: `New AI Tresor ${intentLabel}: ${email}`,
      html: `<p>New AI Tresor ${intentLabel}: <strong>${safeEmail}</strong></p><p>${ts}</p>`,
      text: `New AI Tresor ${intentLabel}: ${email}\n${ts}`,
    }),
  ]);

  if (confirmation.status === "rejected") {
    console.error("Confirmation email failed:", confirmation.reason);
  }
  if (notification.status === "rejected") {
    console.error("Notification email failed:", notification.reason);
  }

  return json(200, { ok: true });
};
