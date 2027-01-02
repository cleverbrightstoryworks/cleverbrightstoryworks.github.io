import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const cssPath = path.join(root, 'assets/shared/css/styles.css');
const css = fs.readFileSync(cssPath, 'utf8');
const htmlFiles = fs.readdirSync(root).filter(name => name.endsWith('.html'));
const failures = [];
let checked = 0;

if (/\.page-hero\[data-header-light\]\s+\.wrap\.narrow\s*\{[^}]*width\s*:\s*1px\s*!important/s.test(css)) {
  failures.push('Shared page-hero content is still forced to 1px wide.');
}
if (/\.page-hero\[data-header-light\]\s+\.wrap\.narrow\s*\{[^}]*clip-path\s*:\s*inset\(50%\)\s*!important/s.test(css)) {
  failures.push('Shared page-hero content is still clipped from visual display.');
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  if (!/<section\b[^>]*class=["'][^"']*\bpage-hero\b[^"']*["'][^>]*data-header-light/i.test(html)) continue;
  checked += 1;
  const hero = html.match(/<section\b(?=[^>]*\bpage-hero\b)(?=[^>]*\bdata-header-light\b)[\s\S]*?<\/section>/i)?.[0] ?? '';
  if (!/<div\b[^>]*class=["'][^"']*\bwrap\b[^"']*\bnarrow\b[^"']*["']/i.test(hero)) {
    failures.push(file + ': page hero is missing its visible narrow content wrapper.');
  }
  if (!/<h1\b[\s\S]*?<\/h1>/i.test(hero)) {
    failures.push(file + ': page hero is missing an h1 heading.');
  }
}

if (checked === 0) failures.push('No banner-style page heroes were found to validate.');
if (failures.length) {
  console.error('Page hero visibility validation failed:');
  for (const failure of failures) console.error(' - ' + failure);
  process.exit(1);
}
console.log('Page hero visibility validation passed for ' + checked + ' banner-style pages.');
