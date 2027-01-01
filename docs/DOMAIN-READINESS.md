# Custom Domain Readiness — cleverbrightstoryworks.com.ng

## Purpose

Prepare CleverBright StoryWorks to move from the current GitHub Pages address to the intended custom domain:

- Intended primary hostname: `cleverbrightstoryworks.com.ng`
- Intended canonical origin: `https://cleverbrightstoryworks.com.ng`
- Optional `www` hostname: decide at cutover whether it redirects to the apex hostname or the apex redirects to `www`. Use one canonical hostname consistently.

This document is preparation only. The domain has not been purchased or verified, and no DNS, registrar, GitHub Pages, hosting, email, or production settings have been changed.

## Current repository findings

- The portfolio repository is a public static website repository with GitHub Pages enabled.
- The current root-page canonical URL and structured-data identity use `https://cleverbrightstoryworks.github.io/`.
- The current `robots.txt` sitemap declaration points to `https://cleverbrightstoryworks.github.io/sitemap.xml`.
- The current `sitemap.xml` contains absolute URLs on the GitHub Pages hostname.
- No `CNAME` file exists on the inspected `main` branch.
- No GitHub Actions workflow directory was present on the inspected `main` branch. A demonstration branch adds its own validation workflow; that is not a domain deployment workflow.
- The healthcare and hospitality demonstrations are being reviewed in separate pull requests. Their merge state must be checked before final sitemap generation.


### Baseline sitemap inventory (checked 2027-01-01)

The current `main` branch sitemap contains 20 absolute URL entries. They cover the homepage; about, services, portfolio, industries, pricing, resources, FAQ, contact and partnerships pages; privacy, terms, refunds and copyright pages; five service-detail pages; and the personal demonstration entry point. The exact list remains in the tracked `sitemap.xml` and should be regenerated from the final public-page inventory at cutover rather than mechanically replacing the hostname in every entry.

The current `robots.txt` allows crawling and declares the GitHub Pages sitemap URL. The current sitemap does not yet include the healthcare or hospitality demonstration routes; their pull requests remain separate and must be reviewed for merge status and intended indexing before any sitemap change. Both demonstrations are intentionally `noindex,follow` and must remain excluded from the canonical sitemap unless that policy is deliberately changed.

## Work to complete only after domain ownership is confirmed

1. Confirm the exact registered hostname and registrar account access.
2. In GitHub Pages settings, configure the custom domain using the exact hostname selected above.
3. Follow the DNS records GitHub Pages displays for this repository and the selected hostname. Do not copy generic or stale IP records from an old guide.
4. At the registrar, add only the records required by GitHub Pages. Preserve existing MX, SPF, DKIM, DMARC and other mail-related records; website DNS changes must not break business email.
5. Add the matching `CNAME` file to the publishing source only when the domain is owned and the GitHub Pages custom-domain setting is ready. Do not add it speculatively.
6. Enable HTTPS in GitHub Pages after DNS verification and certificate provisioning. Do not announce HTTPS as active until GitHub confirms it.
7. Choose one canonical hostname (apex or `www`) and configure the other to redirect using GitHub Pages' supported domain behaviour.
8. Replace old absolute canonical, Open Graph, Twitter, JSON-LD and sitemap URLs across the site. Keep relative internal links and asset paths unchanged.
9. Update `robots.txt` to declare the new sitemap URL and regenerate `sitemap.xml` from the actual public pages. Exclude noindex demonstrations and non-public/test paths.
10. Check redirects, certificate validity, navigation, images, forms, analytics, search-console ownership and sitemap submission.
11. Keep the GitHub Pages URL available as a rollback reference until the custom-domain site has been checked.

## SEO and analytics migration checklist

- [ ] One canonical URL per indexable page on the selected hostname.
- [ ] Open Graph and Twitter URL/image metadata use the selected hostname where absolute URLs are required.
- [ ] JSON-LD Organization and WebSite identifiers and URLs use the selected hostname.
- [ ] Sitemap contains only canonical, indexable public pages.
- [ ] `robots.txt` references the new sitemap.
- [ ] No accidental `noindex` on the main business pages.
- [ ] Healthcare and hospitality demonstration pages retain their intentional `noindex,follow` policy unless a deliberate later decision changes it.
- [ ] GA4 and Google Tag Manager continue to collect data on the new hostname; verify cross-domain settings only if multiple domains are actually used.
- [ ] Google Search Console and Bing Webmaster Tools verify the new domain property and sitemap.
- [ ] Existing email DNS records remain intact.

## Security and ownership

- The domain registration and registrar account should be controlled by the authorised business owner, with recovery options secured.
- Never publish registrar credentials, DNS API tokens, or verification secrets in this repository.
- Do not enable registrar forwarding as a substitute for GitHub Pages DNS configuration.
- Do not change hosting plans, buy add-ons, or enable paid services as part of this repository preparation.
- Keep domain registration, hosting, email and renewal costs separately documented.

## Cutover acceptance criteria

The domain migration is ready to announce only when:
- GitHub Pages reports the custom domain configured and HTTPS available.
- Both the chosen canonical hostname and its alternate behave as intended.
- Main pages, navigation, assets, enquiry forms and analytics have been tested.
- Canonical metadata, robots and sitemap consistently use the selected hostname.
- Search Console can fetch the new sitemap.
- No prospect demo, existing enquiry path, or email DNS record was disrupted.

## Explicitly not done

No domain has been purchased, no DNS records have been edited, no CNAME file has been added, no GitHub Pages setting has been changed, and no website has been switched to the intended hostname.
