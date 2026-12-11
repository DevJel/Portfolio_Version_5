#!/usr/bin/env node
/** Minimal structure check for Portfolio V5 */
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const required = [
  "index.html",
  "package.json",
  "wrangler.toml",
  "functions/api/contact.js",
  "db/schema.sql",
  "_headers",
  "robots.txt",
  "sitemap.xml",
  "favicon.svg",
  "docs/DEPLOYMENT.md",
  "docs/COMPLETE.md",
  "assets/js/boot.js",
];

let ok = true;
for (const p of required) {
  const abs = resolve(process.cwd(), p);
  if (!existsSync(abs)) {
    console.error("MISSING", p);
    ok = false;
  } else {
    console.log("OK     ", p);
  }
}

if (!ok) {
  process.exit(1);
}
console.log("\nStructure validation passed.");
