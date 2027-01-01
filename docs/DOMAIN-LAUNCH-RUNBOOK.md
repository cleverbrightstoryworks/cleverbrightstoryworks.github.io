# CleverBright StoryWorks — Custom Domain Launch Runbook

## Objective
Prepare the existing GitHub Pages portfolio for a controlled move to `cleverbrightstoryworks.com.ng` without purchasing the domain, changing DNS, or publishing a domain switch before the registrar account and hosting target are confirmed.

## Current verified baseline
- Current public-site origin referenced by the repository: `https://cleverbrightstoryworks.github.io`.
- The root `robots.txt` sitemap directive currently points to `https://cleverbrightstoryworks.github.io/sitemap.xml`.
- The root `sitemap.xml` currently lists the GitHub Pages origin.
- No root `CNAME` file was found on the inspected main branch.
- Healthcare and hospitality demonstrations are marked `noindex,follow`; keep them out of the public XML sitemap while they remain fictional demonstrations.
- GitHub Pages is the current hosting assumption. Do not add DNS records until the repository's Pages settings show the intended custom-domain target and GitHub's current instructions are checked.

## Before buying
1. Confirm the exact spelling and availability of `cleverbrightstoryworks.com.ng` with an accredited registrar.
2. Have an authorised adult/business owner handle registration, payment, registrant details and recovery information.
3. Enable registrar account two-factor authentication where available.
4. Keep the registrar account, renewal notices and recovery email under the business owner's control.
5. Record renewal date, renewal price, support contact and transfer/lock settings in the business's own secure records. Never commit credentials or recovery codes to this repository.

## Before DNS configuration
1. Confirm the domain is registered and the registrar account can manage DNS.
2. Confirm GitHub Pages is the chosen hosting destination and inspect the repository's Pages settings.
3. Read the current GitHub Pages custom-domain documentation and use the exact DNS record values shown there. Do not copy generic or stale IP addresses from an old checklist.
4. Decide the canonical hostname: apex `cleverbrightstoryworks.com.ng` or `www.cleverbrightstoryworks.com.ng`. Prefer one canonical host and redirect the other.
5. Add only the records required by the verified hosting instructions. Do not change MX records if business email is already configured or planned without coordinating the email provider.
6. Add the custom domain through GitHub Pages settings and verify ownership. Add the matching root `CNAME` file only as part of the approved Pages configuration.
7. Wait for HTTPS provisioning; do not advertise the domain until HTTPS is active.

## Site migration checklist
- Update canonical URLs, Open Graph URLs, JSON-LD organisation/website URLs and social metadata from the old origin to the chosen canonical domain.
- Update `robots.txt` sitemap URL and every absolute URL in `sitemap.xml`.
- Keep fictional healthcare and hospitality demonstration pages excluded from indexing and the sitemap.
- Check all local navigation, assets, forms, contact links and redirects on both apex and www hosts.
- Confirm the old GitHub Pages URLs redirect or remain safely reachable as intended.
- Update Google Search Console and Bing Webmaster Tools: add/verify the new domain, submit the new sitemap, and retain the old property during transition.
- Update analytics configuration only if required; preserve the existing measurement continuity and verify consent/privacy notices as applicable.
- Test mobile layout, keyboard navigation, 404 handling, HTTPS, mixed content, canonical tags and redirects.
- Monitor indexing, 404s and analytics after launch.

## Rollback
If the custom domain fails, restore the previous GitHub Pages custom-domain setting and DNS configuration according to the provider's instructions. Keep a copy of the last known-good sitemap, robots file and deployment commit. Do not delete the old Search Console property or old DNS records until the new site is stable.

## Explicitly out of scope until owner approval
- Domain purchase or renewal.
- Registrar account creation or ownership changes.
- DNS, nameserver, MX or email-provider changes.
- Adding a CNAME or changing canonical URLs.
- GitHub Pages publishing-source changes or public deployment.
- Paid hosting, email or other subscriptions.
