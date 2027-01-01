from pathlib import Path
import re
import sys
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
DEMO = ROOT / "live-websites" / "hospitality"
PAGE = DEMO / "index.html"
CSS = DEMO / "hospitality.css"
JS = DEMO / "hospitality.js"
README = DEMO / "README.md"

errors = []
for path in (PAGE, CSS, JS, README):
    if not path.is_file():
        errors.append(f"Missing required file: {path.relative_to(ROOT)}")

if not errors:
    html = PAGE.read_text(encoding="utf-8")
    css = CSS.read_text(encoding="utf-8")
    js = JS.read_text(encoding="utf-8")
    readme = README.read_text(encoding="utf-8")

    required = {
        "search exclusion": 'name="robots" content="noindex,follow"' in html,
        "skip link": 'href="#main"' in html and '<main id="main">' in html,
        "accessible menu control": 'aria-controls="primary-nav"' in html and 'id="primary-nav"' in html,
        "reduced-motion support": "prefers-reduced-motion:reduce" in css,
        "Escape-key menu close": "event.key==='Escape'" in js,
        "outside-click menu close": "!nav.contains(event.target)" in js,
        "focus enters opened menu": "nav.querySelector('a')?.focus()" in js,
        "focus returns to menu control on Escape": "if(focus)menu.focus()" in js,
        "menu exposes expanded state": "aria-expanded" in js and "setAttribute('aria-expanded','false')" in js,
        "fictional-property disclosure": "CleverBright Hotels and Suites is a fictional hospitality brand" in readme,
        "booking limitation disclosure": "not to a hotel booking system" in readme,
    }
    for label, passed in required.items():
        if not passed:
            errors.append(f"Failed check: {label}")

    for section in ("stay", "dining", "experiences", "details"):
        if f'id="{section}"' not in html or f'href="#{section}"' not in html:
            errors.append(f"Missing section navigation target: {section}")

    for href in re.findall(r'href="([^"]+)"', html):
        parsed = urlparse(href)
        if parsed.scheme or parsed.netloc or href.startswith("#") or href.startswith("mailto:") or href.startswith("tel:"):
            continue
        target = (PAGE.parent / parsed.path).resolve()
        if not target.is_file():
            errors.append(f"Broken local link: {href}")

if errors:
    print("\n".join(f"ERROR: {item}" for item in errors))
    sys.exit(1)

print("Hospitality demonstration static checks passed.")
