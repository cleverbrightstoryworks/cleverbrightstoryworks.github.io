import fs from "node:fs";
import path from "node:path";

const files = [
  "industries.html",
  "live-websites/personal/index.html",
  "live-websites/school/index.html",
  "live-websites/organisational/index.html",
  "live-websites/healthcare/index.html",
  "live-websites/hospitality/index.html",
  "live-websites/events-catering/index.html",
];

const failures = [];
for (const file of files) {
  const source = fs.readFileSync(path.resolve(file), "utf8");
  const opens = (source.match(/<main\\b/gi) ?? []).length;
  const closes = (source.match(/<\\/main\\s*>/gi) ?? []).length;
  if (opens !== 1 || closes !== 1) {
    failures.push(`${file}: expected one <main> and one </main>; found ${opens} and ${closes}`);
  }
}
if (failures.length) {
  console.error("Main landmark integrity failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Main landmark integrity passed for ${files.length} key pages.`);
}
