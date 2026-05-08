#!/usr/bin/env node
// Kreuz-Konsistenz-Check über die drei Modul-Schichten:
//   1. Datei-System  (./module/<slug>.md)
//   2. konzept.json.module[].slug
//   3. konzept.json.modulgraph.bauReihenfolge[]
//
// Plus: Kanten referenzieren existierende Module.
//
// Usage:  node scripts/cross-check.mjs <path-to-docs/konzept>
// Exit:   0 = konsistent, 1 = Mängel, 2 = Setup-Fehler

import { readFileSync, readdirSync, statSync } from "node:fs";
import { resolve } from "node:path";

const konzeptDir = process.argv[2];
if (!konzeptDir) {
  console.error("Usage: cross-check.mjs <docs/konzept/>");
  process.exit(2);
}

const konzeptPath = resolve(konzeptDir, "konzept.json");
const moduleDir = resolve(konzeptDir, "module");

let konzept;
try {
  konzept = JSON.parse(readFileSync(konzeptPath, "utf8"));
} catch (err) {
  console.error(`Konnte ${konzeptPath} nicht lesen: ${err.message}`);
  process.exit(2);
}

let fsEntries;
try {
  fsEntries = readdirSync(moduleDir);
} catch (err) {
  console.error(`Konnte ${moduleDir} nicht lesen: ${err.message}`);
  process.exit(2);
}

const fsModules = fsEntries
  .filter((f) => f.endsWith(".md") && f !== "_template.md")
  .map((f) => f.replace(/\.md$/, ""))
  .sort();

const jsonModules = (konzept.module ?? []).map((m) => m.slug).sort();
const buildOrder = [...(konzept.modulgraph?.bauReihenfolge ?? [])].sort();

const errors = [];

function diffSet(listA, listB, labelA, labelB) {
  const setA = new Set(listA);
  const setB = new Set(listB);
  const onlyA = listA.filter((x) => !setB.has(x));
  const onlyB = listB.filter((x) => !setA.has(x));
  if (onlyA.length || onlyB.length) {
    errors.push(`Mismatch zwischen ${labelA} und ${labelB}:`);
    if (onlyA.length) errors.push(`  nur in ${labelA}: ${onlyA.join(", ")}`);
    if (onlyB.length) errors.push(`  nur in ${labelB}: ${onlyB.join(", ")}`);
  }
}

diffSet(fsModules, jsonModules, "module/-Files", "konzept.json.module[]");
diffSet(jsonModules, buildOrder, "konzept.json.module[]", "bauReihenfolge");

const moduleSet = new Set(jsonModules);
for (const k of konzept.modulgraph?.kanten ?? []) {
  if (!moduleSet.has(k.from)) errors.push(`Kante from='${k.from}' → '${k.to}': from-Slug nicht in module[]`);
  if (!moduleSet.has(k.to)) errors.push(`Kante from='${k.from}' → '${k.to}': to-Slug nicht in module[]`);
}

if (errors.length) {
  console.error(`FAIL · Kreuz-Konsistenz-Fehler in ${konzeptDir}:`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`OK · Kreuz-Konsistenz für ${konzeptDir} (${jsonModules.length} Module: ${jsonModules.join(", ")})`);
process.exit(0);
