#!/usr/bin/env node
// Validate ./docs/konzept/konzept.json against schema/konzept.schema.json.
// Usage: node skill/blueprint/scripts/validate.mjs <path-to-konzept.json>
// Exit: 0 = valid, 1 = invalid, 2 = setup error.
//
// ajv und ajv-formats werden aus dem CWD aufgelöst (das Projekt, das den
// Skill nutzt). Dadurch funktioniert das Script auch dann, wenn der Skill
// per Symlink im Home liegt.

import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join, resolve } from "node:path";
import { createRequire } from "node:module";

const __dirname = dirname(fileURLToPath(import.meta.url));
const schemaPath = resolve(__dirname, "..", "schema", "konzept.schema.json");

const arg = process.argv[2];
if (!arg) {
  console.error("Usage: validate.mjs <path-to-konzept.json>");
  process.exit(2);
}
const konzeptPath = resolve(arg);

async function loadDeps() {
  // Strategie 1: relative zur Skript-Datei (wenn der Skill selbst node_modules hat)
  try {
    const Ajv = (await import("ajv/dist/2020.js")).default;
    const addFormats = (await import("ajv-formats")).default;
    return { Ajv, addFormats };
  } catch {}

  // Strategie 2: aus dem CWD via createRequire (Standard-Fall)
  try {
    const cwdRequire = createRequire(join(process.cwd(), "package.json"));
    const Ajv = cwdRequire("ajv/dist/2020.js");
    const addFormats = cwdRequire("ajv-formats");
    return { Ajv: Ajv.default ?? Ajv, addFormats: addFormats.default ?? addFormats };
  } catch {}

  // Strategie 3: explizit aus node_modules im CWD per file URL
  try {
    const cwd = process.cwd();
    const ajvMod = await import(pathToFileURL(join(cwd, "node_modules", "ajv", "dist", "2020.js")).href);
    const fmtMod = await import(pathToFileURL(join(cwd, "node_modules", "ajv-formats", "dist", "index.js")).href);
    return { Ajv: ajvMod.default, addFormats: fmtMod.default };
  } catch {}

  return null;
}

const deps = await loadDeps();
if (!deps) {
  console.error("Missing deps. Im aktuellen Projekt installieren:");
  console.error("  npm install --no-save ajv ajv-formats");
  process.exit(2);
}
const { Ajv, addFormats } = deps;

const schema = JSON.parse(readFileSync(schemaPath, "utf8"));
const data = JSON.parse(readFileSync(konzeptPath, "utf8"));

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);
const ok = validate(data);

if (ok) {
  console.log(`OK · ${konzeptPath} valid against schema (phase: ${data.phase})`);
  process.exit(0);
}

console.error(`FAIL · ${konzeptPath} hat ${validate.errors.length} Fehler:`);
for (const e of validate.errors) {
  const path = e.instancePath || "(root)";
  console.error(`  - ${path}: ${e.message}` + (e.params ? ` ${JSON.stringify(e.params)}` : ""));
}
process.exit(1);
