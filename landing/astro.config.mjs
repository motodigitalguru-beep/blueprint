import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";

// Gestaltung über public/assets/site.css (Navy/Gold, Schriften lokal).
// Tailwind wird nicht mehr eingebunden.
export default defineConfig({
  site: "https://flow-code-labs.io",
  output: "server",
  adapter: vercel(),
});
