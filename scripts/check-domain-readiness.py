from pathlib import Path
import re
import sys
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
ROBOTS = ROOT / "robots.txt"
SITEMAP = ROOT / "sitemap.xml"
DOC = ROOT / "docs" / "DOMAIN-LAUNCH-RUNBOOK.md"

errors = []
for path in (ROBOTS, SITEMAP, DOC):
    if not path.is_file():
        errors.append(f"Missing required file: {path.relative_to(ROOT)}")

if not errors:
    robots = ROBOTS.read_text(encoding="utf-8")
    sitemap = SITEMAP.read_text(encoding="utf-8")
    doc = DOC.read_text(encoding="utf-8")

    sitemap_urls = re.findall(r"<loc>(.*?)</loc>", sitemap)
    sitemap_host = urlparse(sitemap_urls[0]).netloc if sitemap_urls else ""

    checks = {
        "robots sitemap directive matches sitemap origin": f"Sitemap: https://{sitemap_host}/sitemap.xml" in robots,
        "sitemap has entries": bool(sitemap_urls),
        "sitemap URLs share one HTTPS origin": all(urlparse(url).scheme == "https" and urlparse(url).netloc == sitemap_host for url in sitemap_urls),
        "fictional healthcare demo excluded from sitemap": not any("/live-websites/healthcare" in url for url in sitemap_urls),
        "fictional hospitality demo excluded from sitemap": not any("/live-websites/hospitality" in url for url in sitemap_urls),
        "domain purchase requires authorised owner": "authorised adult/business owner" in doc,
        "DNS values must be checked against current host instructions": "use the exact DNS record values shown there" in doc,
        "MX records protected": "Do not change MX records" in doc,
        "deployment and DNS changes gated": "DNS, nameserver, MX or email-provider changes." in doc,
        "rollback documented": "## Rollback" in doc,
    }
    for label, passed in checks.items():
        if not passed:
            errors.append(f"Failed check: {label}")

if errors:
    print("\n".join(f"ERROR: {item}" for item in errors))
    sys.exit(1)

print("Domain launch-readiness checks passed.")
