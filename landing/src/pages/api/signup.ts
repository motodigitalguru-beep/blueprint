import type { APIRoute } from "astro";
import { Resend } from "resend";
import { z } from "zod";

export const prerender = false;

const BodySchema = z.object({
  email: z.string().email().max(254),
  intent: z.enum(["early-access", "founders-access", "flow-code-audit"]).optional().default("flow-code-audit"),
  name: z.string().trim().max(120).optional().default(""),
  company: z.string().trim().max(160).optional().default(""),
  website: z.string().trim().max(240).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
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
  const { email, intent, name, company, website, message } = parsed.data;
  const intentLabel =
    intent === "flow-code-audit"
      ? "Audit-Anfrage"
      : intent === "founders-access"
        ? "Founders Access"
        : "Early Access";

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
  const fromAddress = `Flow Code Labs <${fromEmail}>`;
  const safeEmail = escapeHtml(email);
  const safeName = escapeHtml(name || "-");
  const safeCompany = escapeHtml(company || "-");
  const safeWebsite = escapeHtml(website || "-");
  const safeMessage = escapeHtml(message || "-").replace(/\n/g, "<br>");
  const ts = new Date().toISOString();
  const isAudit = intent === "flow-code-audit";

  const [confirmation, notification] = await Promise.allSettled([
    resend.emails.send({
      from: fromAddress,
      to: email,
      subject: isAudit ? "Deine Flow Code Labs Anfrage ist angekommen" : `Dein AI Tresor ${intentLabel} ist vorgemerkt`,
      html: isAudit ? `<p>Hey,</p>
<p>danke für deine Anfrage an Flow Code Labs. Wir melden uns mit den nächsten Schritten für ein erstes Audit-Gespräch.</p>
<p>Wichtig: Bitte sende uns keine Zugangsdaten, Passwörter, API-Keys oder Recovery-Codes per E-Mail oder Formular.</p>
<p>Wenn du dich nicht eingetragen hast, ignoriere diese Mail einfach — deine Adresse (${safeEmail}) wird für nichts anderes genutzt.</p>
<p>— Flow Code Labs</p>` : `<p>Hey,</p>
<p>du bist für den AI Tresor ${intentLabel} vorgemerkt. Wir melden uns, sobald der lokale AI Tresor getestet werden kann — kein Spam, keine fremden Listen.</p>
<p>Hinweis: Das ist noch keine Zahlung und kein Kaufvertrag. Der geplante Founders-Preis liegt bei 19 Euro.</p>
<p>Wichtig: Bitte sende uns keine Zugangsdaten, Passwörter, API-Keys oder Recovery-Codes per E-Mail oder Formular.</p>
<p>Wenn du dich nicht eingetragen hast, ignoriere diese Mail einfach — deine Adresse (${safeEmail}) wird für nichts anderes genutzt.</p>
<p>— AI Tresor</p>`,
      text: isAudit ? `Hey,

danke für deine Anfrage an Flow Code Labs. Wir melden uns mit den nächsten Schritten für ein erstes Audit-Gespräch.

Wichtig: Bitte sende uns keine Zugangsdaten, Passwörter, API-Keys oder Recovery-Codes per E-Mail oder Formular.

Wenn du dich nicht eingetragen hast, ignoriere diese Mail einfach — deine Adresse (${email}) wird für nichts anderes genutzt.

— Flow Code Labs` : `Hey,

du bist für den AI Tresor ${intentLabel} vorgemerkt. Wir melden uns, sobald der lokale AI Tresor getestet werden kann — kein Spam, keine fremden Listen.

Hinweis: Das ist noch keine Zahlung und kein Kaufvertrag. Der geplante Founders-Preis liegt bei 19 Euro.

Wichtig: Bitte sende uns keine Zugangsdaten, Passwörter, API-Keys oder Recovery-Codes per E-Mail oder Formular.

Wenn du dich nicht eingetragen hast, ignoriere diese Mail einfach — deine Adresse (${email}) wird für nichts anderes genutzt.

— AI Tresor`,
    }),
    resend.emails.send({
      from: fromAddress,
      to: notifyEmail,
      subject: `New Flow Code Labs ${intentLabel}: ${email}`,
      html: isAudit
        ? `<p>New Flow Code Labs ${intentLabel}: <strong>${safeEmail}</strong></p>
<p><strong>Name:</strong> ${safeName}<br>
<strong>Unternehmen:</strong> ${safeCompany}<br>
<strong>Website:</strong> ${safeWebsite}</p>
<p><strong>Anliegen:</strong><br>${safeMessage}</p>
<p>${ts}</p>`
        : `<p>New Flow Code Labs ${intentLabel}: <strong>${safeEmail}</strong></p><p>${ts}</p>`,
      text: isAudit
        ? `New Flow Code Labs ${intentLabel}: ${email}
Name: ${name || "-"}
Unternehmen: ${company || "-"}
Website: ${website || "-"}
Anliegen:
${message || "-"}
${ts}`
        : `New Flow Code Labs ${intentLabel}: ${email}\n${ts}`,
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
