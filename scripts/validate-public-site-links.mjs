import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pages = fs.readdirSync(root).filter((name) => name.endsWith(".html")).sort();
const failures = [];

function resolveLocalReference(reference, page) {
  const trimmed = reference.trim().replaceAll("&amp;", "&");
  if (!trimmed || trimmed.startsWith("#") || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(trimmed)) return;
  const pathname = trimmed.split(/[?#]/, 1)[0];
  if (!pathname) return;
  let decoded;
  try { decoded = decodeURIComponent(pathname); }
  catch { failures.push(`${page}: malformed URL encoding in ${reference}`); return; }
  const target = decoded.startsWith("/")
    ? path.resolve(root, `.${decoded}`)
    : path.resolve(root, path.dirname(page), decoded);
  const candidates = [target, path.join(target, "index.html")];
  if (!candidates.some((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile())) {
    failures.push(`${page}: missing local target ${reference}`);
  }
}

for (const page of pages) {
  const source = fs.readFileSync(path.join(root, page), "utf8");
  for (const match of source.matchAll(/\b(?:href|src|poster)\s*=\s*["']([^"']+)["']/gi)) {
    resolveLocalReference(match[1], page);
  }
  for (const match of source.matchAll(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^)]*))\s*\)/gi)) {
    resolveLocalReference(match[1] ?? match[2] ?? match[3] ?? "", page);
  }
}

if (failures.length) {
  console.error(`Found ${failures.length} broken local reference(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Validated local href/src/poster and CSS url() references across ${pages.length} root HTML pages.`);
}
