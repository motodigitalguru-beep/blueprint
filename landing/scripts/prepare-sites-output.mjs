import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const staticDir = join(root, ".vercel", "output", "static");
const distDir = join(root, "dist");
const clientDir = join(distDir, "client");
const serverDir = join(distDir, "server");

rmSync(distDir, { recursive: true, force: true });
mkdirSync(clientDir, { recursive: true });
cpSync(staticDir, clientDir, { recursive: true });
mkdirSync(serverDir, { recursive: true });
mkdirSync(join(distDir, ".openai"), { recursive: true });
cpSync(join(root, ".openai", "hosting.json"), join(distDir, ".openai", "hosting.json"));

writeFileSync(
  join(serverDir, "index.js"),
  `function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-store"
    }
  });
}

function clean(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

function isEmail(value) {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value);
}

async function handleLead(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json(400, { ok: false, error: "Invalid JSON" });
  }

  const lead = {
    name: clean(body.name, 120),
    company: clean(body.company, 160),
    website: clean(body.website, 240),
    email: clean(body.email, 254),
    message: clean(body.message, 2000),
    source: clean(body.source, 80),
    hp: clean(body.hp, 200)
  };

  if (lead.hp) return json(200, { ok: true });
  if (lead.source !== "flow-code-labs.io" || !isEmail(lead.email)) {
    return json(400, { ok: false, error: "Ungültige Anfrage." });
  }

  const endpoint = env.AAIOS_LEADS_ENDPOINT || "https://api.flow-code-labs.io/api/leads";
  const secret = env.AAIOS_LEADS_SECRET;
  if (!secret) {
    console.error("Missing AAIOS_LEADS_SECRET");
    return json(500, { ok: false, error: "Lead endpoint not configured" });
  }

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-aaios-lead-secret": secret
      },
      body: JSON.stringify(lead)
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
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "POST" && url.pathname === "/api/leads") {
      return handleLead(request, env || {});
    }

    if (env && env.ASSETS && typeof env.ASSETS.fetch === "function") {
      const first = await env.ASSETS.fetch(request);
      if (first.status !== 404) return first;

      if (!url.pathname.includes(".")) {
        const htmlUrl = new URL(request.url);
        htmlUrl.pathname = url.pathname.endsWith("/")
          ? url.pathname + "index.html"
          : url.pathname + "/index.html";
        return env.ASSETS.fetch(new Request(htmlUrl, request));
      }

      return first;
    }
    return new Response("Flow Code Labs deployment asset binding missing.", {
      status: 500,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }
};
`,
);
