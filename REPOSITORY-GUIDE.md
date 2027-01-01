# CleverBright StoryWorks — Repository Guide

## Main website routes
Main website HTML files remain in the repository root to preserve public URLs and search indexing.

## Shared code
- `assets/shared/css/styles.css` — global site stylesheet.
- `assets/shared/js/script.js` — shared site interactions.
- `assets/shared/js/cms.js` and `cms-config.js` — resources/CMS support.

## Shared image collections
- `assets/shared/images/brand/` — CleverBright logo used throughout the main site.
- `assets/shared/images/services/` — service artwork shared by homepage and service pages.
- `assets/shared/images/portfolio/` — portfolio and homepage showcase images.
- `assets/shared/images/illustration-portfolio/` — artwork shared by illustration, services and portfolio.
- `assets/shared/images/legal/` — shared legal/policy hero imagery.

## Page-specific assets
Images and styles used by one page live under `assets/pages/<page-name>/`. Current folders include homepage, about, book-marketing, contact, faq, industries, illustration, market-research, portfolio, pricing, privacy, refunds, resources, school-website-design, services and testimonials.

## Archive policy
`assets/archive/` is reserved for confirmed unused images and code. Do not move files there until all HTML, CSS, JavaScript, live demos and metadata have been checked. Record each original path and reason in an inventory.

## Separate projects
- `live-websites/shared/` — common CSS and JavaScript used by the personal, school and organisational demos.
- `live-websites/<project>/` — standalone client/demo websites; each project keeps its own assets and project-specific code.
- `studio-tools/` — internal tools, separate from the public site.

## Custom domain readiness
See [docs/DOMAIN-READINESS.md](docs/DOMAIN-READINESS.md) for the planned `cleverbrightstoryworks.com.ng` migration checklist. It documents current hostname dependencies and the safe cutover sequence; it does not configure DNS or change the live hostname.

## Safe editing rule
When moving an asset, update every HTML, CSS, JavaScript, social-preview and manifest reference before removing the original. Verify affected pages after each move.
