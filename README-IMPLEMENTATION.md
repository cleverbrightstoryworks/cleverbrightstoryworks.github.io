# CleverBright StoryWorks website implementation

## What changed
- Reworked the existing site to the approved ivory, charcoal and antique-gold editorial design system.
- Rebuilt the navigation and core information architecture.
- Added About, Industries, Pricing & Payments, Resources, FAQ, Testimonials and policy pages.
- Preserved the existing portfolio media and source assets.
- Removed the malformed reviews placeholder page and duplicate `founder.jpg.jpg` file.
- Kept `team.html` as a redirect to `about.html` so old links have a destination.
- Replaced the previously exposed Web3Forms access key in the public source with a setup placeholder. The form will not submit until a fresh access key is configured.
- Added Sanity article/category schema files and a read-only browser integration scaffold.

## Required setup before deployment
1. Confirm the final production domain and update `sitemap.xml` and canonical metadata.
2. Create the Sanity project and Studio, import `sanity/schemas`, and confirm the dataset is public-read only for published public content.
3. Add the Sanity project ID to `cms-config.js`. Never add a Sanity write token to browser code.
4. Create/verify the Web3Forms account and put its newly generated access key in the hidden `access_key` field in `contact.html`. The old key was removed from this repository because it was exposed in public source.
5. Verify the notification recipient and run real form tests. The selected Free plan does not support attachments or automatic acknowledgement emails.
6. Replace or review all draft policy language against actual business practices and applicable law.
7. Confirm team names, roles, bios, photos and permissions before publishing any team-specific claims. The current About page deliberately avoids unverified individual profiles.
8. Confirm that all portfolio images/videos are owned or cleared for public display. Existing concepts are labelled as concepts; do not imply client commissions.
9. Test every page, all navigation, contact submission, mobile layouts, keyboard access, contrast, video playback, metadata and broken links.
10. Review the entire staging site before production deployment.

## Sanity setup
The schema files are provided in `sanity/schemas`. They are intended to be imported into a Sanity Studio project. This repository is still a static website; the Sanity project must be created and configured separately. Until the project ID is configured, the Resources page intentionally retains its "being prepared" state.

## Contact form
Web3Forms Free is selected. No attachment upload or autoresponder is advertised. The browser script reports a setup error until a valid access key is configured. Do not commit the access key to a public repository; use a secure deployment/configuration method supported by the form provider or keep it out of version-controlled source.

## Important
This update edits the supplied ZIP snapshot only. It does not change the live GitHub repository, configure third-party accounts, publish the website, or deploy to the domain.


## Team profile update (6 December 2026)
- The About page now contains individual profiles for Clever Okpo and Goodnews Okon.
- The founder portrait uses `founder.jpg`.
- Add Goodnews's approved portrait to the repository root with the exact filename `goodnews.png` before publishing.
- The legacy `team.html` address redirects visitors to `about.html#team`.
- Team role wording is descriptive; confirm both people approve their names, photographs and biographies before public release.

## Checks still required before production
- The Web3Forms access key is still a placeholder in `contact.html`; the enquiry form will not send until a valid key is configured and tested.
- Sanity is still an unconfigured, read-only scaffold; the Resources page remains a prepared placeholder until the project ID and dataset are configured.
- Confirm the final domain and correct the sitemap/canonical URLs for that domain and the GitHub Pages project path before launch.
- Add `goodnews.png`, then run the image/link checks again.
- Review policy text, prices, timelines, payment arrangements and portfolio permissions before accepting client work.
