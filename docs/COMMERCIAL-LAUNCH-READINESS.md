# Commercial Launch Readiness Review

**Review date:** 2027-01-02  
**Repository:** `cleverbrightstoryworks/cleverbrightstoryworks.github.io`  
**Baseline reviewed:** `8fe6289899a19105db2ee0b05fde2caa2b357bdd`

This is an operational review, not a declaration that the business or website is legally or commercially launch-ready. It records repository evidence and separates completed checks from owner decisions and external verification.

## 1. Pricing and payment consistency

- The published website pricing page states 50% initial / 50% before final handover for standard projects.
- Larger website projects may use 50% / 30% / 20%.
- Tasks valued at or below US$100 may require full payment upfront.
- The FAQ and draft Terms page previously stated a conflicting 40% / 30% / 30% website schedule.
- This branch aligns the FAQ and draft Terms with the pricing page. Project-specific written quotations and agreements remain controlling.

**Owner review required:** confirm these are the actual payment practices before treating them as binding public terms.

## 2. Enquiry form

Repository inspection confirms:
- Name, email, preferred contact method, country, service and project description are collected.
- Email is required as a backup contact.
- WhatsApp and X details are conditionally requested.
- WhatsApp number validation is handled in the submit handler rather than through the browser's native required constraint, avoiding the previously observed hidden-field/focus issue.
- The form only reports success after the form service confirms receipt.

**Not verified in this repository-only review:** a real browser submission on desktop and mobile, inbox delivery, spam handling, and the WhatsApp hand-off after a successful submission. Complete one controlled end-to-end test before relying on the form for paid campaigns. Do not use real customer data for test submissions.

## 3. Public policies

The following public pages explicitly identify themselves as drafts:
- Privacy Policy
- Terms of Service
- Refunds & Cancellations
- Copyright & Intellectual Property

They should not be represented as final legal policies. Review actual data flows, service providers, retention practices, payment/cancellation practices, intellectual-property arrangements and applicable requirements with a qualified professional before approving final wording.

The Privacy Policy currently describes Web3Forms and Google Analytics 4. Confirm those descriptions against the live configuration and actual operating practices.

## 4. Search indexing and sitemap

- `robots.txt` points to the current GitHub Pages sitemap.
- `sitemap.xml` contains 20 absolute HTTPS URLs on the current GitHub Pages origin.
- The personal website concept is included.
- Healthcare and hospitality concepts are intentionally excluded while marked noindex.
- The Testimonials page is marked `noindex,follow` and is not included in the sitemap.
- The other non-public concept routes should remain excluded unless their indexing policy is deliberately reviewed.

Do not change sitemap hostnames until the custom domain is registered, configured and verified.

## 5. Custom domain

The intended domain is `cleverbrightstoryworks.com.ng`, but repository preparation does not establish ownership or DNS control. No CNAME, DNS, registrar, GitHub Pages custom-domain or canonical-host change is included in this review.

Follow `docs/DOMAIN-LAUNCH-RUNBOOK.md` only after an authorised business owner confirms registration and hosting decisions. Preserve existing email DNS records.

## 6. Release gates

Before a paid public campaign:
1. Confirm the payment schedule and ensure all pricing/FAQ/contract materials agree.
2. Complete controlled desktop and mobile enquiry-form tests and confirm delivery to the intended studio inbox.
3. Obtain review and approval of the four policy pages; do not present drafts as final.
4. Verify the live public pages, navigation, mobile layout, analytics and search-console sitemap fetch.
5. Keep fictional concepts accurately labelled and preserve their noindex/indexing restrictions.
6. For a custom-domain launch, complete ownership, DNS, HTTPS, canonical, redirect, sitemap and email-DNS checks in the domain runbook.

## 7. Boundaries

This review does not purchase a domain, change DNS, modify account settings, submit real enquiries, send messages to prospects, make legal determinations, or merge/deploy any pending pull request.
