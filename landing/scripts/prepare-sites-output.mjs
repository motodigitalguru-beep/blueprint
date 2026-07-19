import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const staticDir = join(root, ".vercel", "output", "static");
const distDir = join(root, "dist");
const serverDir = join(distDir, "server");

rmSync(distDir, { recursive: true, force: true });
cpSync(staticDir, distDir, { recursive: true });
mkdirSync(serverDir, { recursive: true });
mkdirSync(join(distDir, ".openai"), { recursive: true });
cpSync(join(root, ".openai", "hosting.json"), join(distDir, ".openai", "hosting.json"));

writeFileSync(
  join(serverDir, "index.js"),
  `export default {
  async fetch(request, env) {
    if (env && env.ASSETS && typeof env.ASSETS.fetch === "function") {
      return env.ASSETS.fetch(request);
    }
    return new Response("Flow Code Labs deployment asset binding missing.", {
      status: 500,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }
};
`,
);
