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
  `export default {
  async fetch(request, env) {
    if (env && env.ASSETS && typeof env.ASSETS.fetch === "function") {
      const first = await env.ASSETS.fetch(request);
      if (first.status !== 404) return first;

      const url = new URL(request.url);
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
