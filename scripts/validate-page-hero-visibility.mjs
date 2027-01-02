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

const imageRules = [...css.matchAll(/\.page-hero\[data-header-light\]::before\s*\{([^}]*)\}/g)];
const overlayRules = [...css.matchAll(/\.page-hero\[data-header-light\]::after\s*\{([^}]*)\}/g)];
const contentRules = [...css.matchAll(/\.page-hero\[data-header-light\]\s+\.wrap\.narrow\s*\{([^}]*)\}/g)];
const imageLayer = imageRules.at(-1)?.[1] ?? '';
const overlayLayer = overlayRules.map(rule => rule[1]).find(body => /z-index\s*:\s*1\s*;/.test(body)) ?? '';
const contentLayer = contentRules.at(-1)?.[1] ?? '';
if (!/z-index\s*:\s*0\s*;/.test(imageLayer) || !/background-image\s*:\s*var\(--header-light\)/.test(imageLayer)) {
  failures.push('Canva artwork layer is not explicitly placed in the visible foreground stack.');
}
if (!/z-index\s*:\s*1\s*;/.test(overlayLayer)) {
  failures.push('Hero overlay is not layered above the Canva artwork.');
}
if (!/z-index\s*:\s*2\s*;/.test(contentLayer)) {
  failures.push('Hero heading and intro are not layered above the artwork and overlay.');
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

  for (const theme of ['light', 'dark']) {
    const match = hero.match(new RegExp('--header-' + theme + '\\s*:\\s*url\\(\\s*([\\x22\\x27])(.*?)\\1\\s*\\)', 'i'));
    if (!match) {
      failures.push(file + ': page hero is missing its ' + theme + '-theme Canva artwork reference.');
      continue;
    }
    const raw = match[2].trim();
    let decoded;
    try { decoded = decodeURIComponent(raw); } catch { decoded = raw; }
    const relative = decoded.startsWith('/') ? decoded.slice(1) : decoded;
    const assetPath = path.resolve(root, relative);
    if (!assetPath.startsWith(root + path.sep) || !fs.existsSync(assetPath)) {
      failures.push(file + ': ' + theme + '-theme Canva artwork is missing: ' + raw);
    }
  }
}

if (checked === 0) failures.push('No banner-style page heroes were found to validate.');
if (failures.length) {
  console.error('Page hero visibility validation failed:');
  for (const failure of failures) console.error(' - ' + failure);
  process.exit(1);
}
console.log('Page hero visibility validation passed for ' + checked + ' banner-style pages, including artwork files and foreground layer order.');
