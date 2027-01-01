import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = process.cwd();
const pages = [
  "live-websites/healthcare/index.html",
  "live-websites/healthcare/services.html",
  "live-websites/healthcare/patient-guide.html",
  "live-websites/healthcare/contact.html",
];
const failures = [];
const seen = new Map();

for (const relative of pages) {
  const absolute = path.join(root, relative);
  if (!existsSync(absolute)) {
    failures.push(`${relative}: missing required page`);
    continue;
  }
  const html = await readFile(absolute, "utf8");
  const requireMatch = (pattern, message) => {
    if (!pattern.test(html)) failures.push(`${relative}: ${message}`);
  };
  requireMatch(/<title>[^<]+<\/title>/i, "missing document title");
  requireMatch(/<meta\s+name=["']robots["']\s+content=["'][^"']*noindex\s*,\s*follow/i, "must retain noindex,follow");
  requireMatch(/<a\b[^>]*href=["']#main["'][^>]*>/i, "missing skip link to main content");
  requireMatch(/<main\b[^>]*id=["']main["']/i, "missing main landmark with id=main");
  requireMatch(/<html\b[^>]*lang=["'][^"']+["']/i, "missing document language");

  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map(match => match[1]);
  const localIds = new Set();
  for (const id of ids) {
    if (localIds.has(id)) failures.push(`${relative}: duplicate id "${id}"`);
    localIds.add(id);
  }

  const refs = [...html.matchAll(/\b(?:href|src)=["']([^"'#]+(?:#[^"']*)?)["']/gi)].map(match => match[1]);
  for (const ref of refs) {
    if (/^(?:https?:|mailto:|tel:|javascript:|data:|\/\/)/i.test(ref)) continue;
    const clean = decodeURIComponent(ref.split("#")[0].split("?")[0]);
    if (!clean) continue;
    const target = path.resolve(path.dirname(absolute), clean);
    if (!target.startsWith(root + path.sep) || !existsSync(target)) {
      failures.push(`${relative}: broken local reference "${ref}"`);
    }
  }
  seen.set(relative, ids.length);
}

if (failures.length) {
  console.error("Healthcare demonstration validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Healthcare demonstration validation passed for ${pages.length} pages.`);
  for (const [page, count] of seen) console.log(`- ${page}: ${count} unique IDs; required metadata and local references checked`);
}
