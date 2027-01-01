from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "live-websites/events-catering/index.html"
CSS = ROOT / "live-websites/events-catering/events.css"
JS = ROOT / "live-websites/events-catering/events.js"
README = ROOT / "live-websites/events-catering/README.md"

errors = []
for path in (PAGE, CSS, JS, README):
    if not path.is_file():
        errors.append(f"Missing required file: {path.relative_to(ROOT)}")

if not errors:
    html = PAGE.read_text(encoding="utf-8")
    css = CSS.read_text(encoding="utf-8")
    js = JS.read_text(encoding="utf-8")
    readme = README.read_text(encoding="utf-8")

    checks = {
        "noindex directive": 'name="robots" content="noindex,follow"' in html,
        "semantic main landmark": '<main id="main">' in html,
        "skip link": 'class="skip-link" href="#main"' in html,
        "all primary sections": all(f'id="{section}"' in html for section in ("occasions", "food", "approach", "details")),
        "mobile navigation controls": 'aria-controls="primary-nav"' in html and 'aria-expanded="false"' in html,
        "navigation script": 'src="events.js" defer' in html,
        "reduced-motion support": "prefers-reduced-motion:reduce" in css,
        "fictional disclosure": "Fictional events and catering website demonstration" in html and "Gather & Co. is fictional" in readme,
        "contact links": "../../contact.html" in html,
        "Escape closes menu and restores focus": 'event.key === "Escape"' in js and "toggle.focus()" in js,
        "menu state is exposed": 'setAttribute("aria-expanded"' in js,
        "no booking or payment claim": not re.search(r"\b(book now|reserve your date|pay online|live availability)\b", html, re.I),
    }
    for label, passed in checks.items():
        if not passed:
            errors.append(f"Failed: {label}")

if errors:
    print("\n".join(errors))
    sys.exit(1)

print("Events and catering demonstration checks passed.")
