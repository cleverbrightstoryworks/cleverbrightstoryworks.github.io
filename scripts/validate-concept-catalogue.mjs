import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const concepts = [
  { name: "Personal", route: "live-websites/personal/index.html", indexed: true, homepage: true, portfolio: true },
  { name: "School", route: "live-websites/school/index.html", indexed: false, homepage: true, portfolio: false },
  { name: "Organisation", route: "live-websites/organisational/index.html", indexed: false, homepage: true, portfolio: true },
  { name: "Healthcare", route: "live-websites/healthcare/index.html", indexed: false, homepage: true, portfolio: true },
  { name: "Hospitality", route: "live-websites/hospitality/index.html", indexed: false, homepage: true, portfolio: true },
  { name: "Events and catering", route: "live-websites/events-catering/index.html", indexed: false, homepage: true, portfolio: true },
];
const failures = [];
const requiredNavigationPages = ["index.html", "portfolio.html"];

function resolveReference(reference, page) {
  const value = reference.trim().replaceAll("&amp;", "&");
  if (!value || value.startsWith("#") || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) return;
  const pathname = value.split(/[?#]/, 1)[0];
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

for (const concept of concepts) {
  const fullPath = path.join(root, concept.route);
  if (!fs.existsSync(fullPath)) {
    failures.push(`${concept.name}: missing entry page ${concept.route}`);
    continue;
  }
  const html = fs.readFileSync(fullPath, "utf8");
  if (!/<title>\s*[^<]+<\/title>/i.test(html)) failures.push(`${concept.name}: missing document title`);
  if (!/<main\b/i.test(html)) failures.push(`${concept.name}: missing main landmark`);
  const robots = html.match(/<meta\b(?=[^>]*\bname=["']robots["'])[^>]*>/i)?.[0] ?? "";
  const isNoindex = /\bcontent=["'][^"']*\bnoindex\b/i.test(robots);
  if (!concept.indexed && !isNoindex) failures.push(`${concept.name}: fictional concept must remain noindex`);
  if (concept.indexed && isNoindex) failures.push(`${concept.name}: personal website index policy changed unexpectedly`);
  for (const match of html.matchAll(/\b(?:href|src|poster)\s*=\s*["']([^"']+)["']/gi)) {
    resolveReference(match[1], concept.route);
  }
}

for (const page of requiredNavigationPages) {
  const fullPath = path.join(root, page);
  if (!fs.existsSync(fullPath)) {
    failures.push(`Missing portfolio navigation page: ${page}`);
    continue;
  }
  const html = fs.readFileSync(fullPath, "utf8");
  for (const concept of concepts) {
    const required = page === "index.html" ? concept.homepage : concept.portfolio;
    if (required && !html.includes(concept.route)) failures.push(`${page}: missing link to ${concept.name} concept`);
    if (!required && html.includes(concept.route)) failures.push(`${page}: unexpected link to ${concept.name} concept before release approval`);
  }
}

if (failures.length) {
  console.error(`Demo catalogue validation found ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Validated ${concepts.length} concept entry pages, local references, indexing policy and both portfolio entry points.`);
}
