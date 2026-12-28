# CleverBright StoryWorks — Repository Guide

## Main website
The public studio website is served from the repository root. Its HTML routes remain at the root so existing links and search-engine URLs continue to work.

## Shared code
- `assets/shared/css/styles.css` — global styles for the main studio website.
- `assets/shared/js/script.js` — shared navigation, theme and site interactions.
- `assets/shared/js/cms.js` and `cms-config.js` — resources/CMS support shared scripts.

## Page-specific code
- `assets/pages/illustration/illustration.css` — illustration page styling.

## Page images
Use `assets/pages/<page-name>/images/` for artwork used by only one page. When an image is used by multiple pages, place it in `assets/shared/images/` or a clearly named shared collection folder.

## Unused or retired assets
Do not delete assets merely because they are not currently referenced. After checking all HTML, CSS, JavaScript and live demo pages, move confirmed unused items into `assets/archive/unused-images/` or `assets/archive/unused-code/`. Keep a note of the original path and reason for archiving.

## Live website demonstrations
`live-websites/` contains separate demo projects. Keep each demo self-contained in its own folder; do not mix its assets with the main studio website.

## Studio tools
`studio-tools/` contains internal tools and should remain separate from public site pages.

## Safe editing rule
When moving an asset, update every reference in HTML, CSS, JavaScript, manifests and metadata first. Verify the affected page and its mobile layout before deleting the original path.
