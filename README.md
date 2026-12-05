# Websence

Marketing site for Websence, a web design studio in Tacoma, WA.
React + Vite, deployed to Netlify at https://websencestudio.com.

## Running it

Use Node.js 24 LTS, the version pinned for Netlify builds.

```
npm ci
npm run dev      # local dev server
npm run build    # production build to dist/client/
npm run preview  # serve the production build
npm run lint
npm test         # mocked form and conversion tests
npm run verify   # inspect generated HTML, crawler files, and client assets
```

## How the build works

`npm run build` is three steps, and all three have to run:

1. `vite build` — the browser bundle, into `dist/client`.
2. `vite build --ssr` — `src/entry-server.jsx` into `dist/server`. Build-time
   only; step 3 deletes it.
3. `node scripts/prerender.mjs` — renders every route in `src/routes.js` to a
   real HTML file in `dist/client`, plus a `404.html`.

The site ships as static HTML with the page's text and head tags already in
it, and the bundle hydrates it in the browser. That is the point: most AI
answer-engine crawlers do not execute JavaScript, and before this they fetched
an empty `<div id="root">` on every URL. A route added to `src/App.jsx` must
also be added to `src/routes.js` or it ships without prerendered HTML.

## Where things live

`src/config/site.js` is the single source for business details, the
services, the process, the agreement terms, the team, and the service area.
The footer NAP block, the LocalBusiness schema, the consultation form, the
FAQ, and every page that lists services or steps read from it, so a fact is
changed in one place and follows everywhere.

- `src/data/projects.js` — portfolio entries, and which appear where
- `src/lib/schema.js` — linked business, website, page, services, and FAQ structured data
- `src/data/faq.js` — the FAQ questions and answers, and the source of both
  the visible copy and the FAQPage markup
- `src/routes.js` — the routes the build prerenders
- `src/components/Seo.jsx` — per-page head tags, rendered as plain elements
  that React 19 hoists, so the prerender step can lift them into each file
- `src/components/Nap.jsx` — the name/address/phone block, used everywhere it
  appears so it stays byte identical across pages
- `netlify.toml` — build settings, redirects, cache and security headers
- `gbp/` — assets for the Google Business Profile. Not part of the build.

## Consultation and analytics

The form submits to the same-origin Netlify function at `/api/consultation`. It accepts JSON from the published production site. Only an inquiry accepted by Netlify Blobs or Resend gets a receipt. Forwarding means Resend accepted the message, so the inbox and delivery status still need monitoring. Netlify supplies the IP for rate limiting. A bounded in-memory counter supplements its edge rule and clears every minute. Websence does not store client IPs with inquiries.

Configure `RESEND_API_KEY`, `QUOTE_TO_EMAIL`, and `QUOTE_FROM_EMAIL` in Netlify with **Functions** scope and **Production** context. Use a sending-scoped key and a verified sender domain in Resend. Keep these names out of all `VITE_*` variables. Blobs uses Netlify's production site identity. Restrict access to the website's Netlify project, Resend account, and receiving mailbox to staff who administer or answer inquiries. Require MFA and review access when staff change. [Netlify environment scopes](https://docs.netlify.com/build/environment-variables/overview/) · [Resend sending domains](https://resend.com/docs/dashboard/domains/introduction)

Analytics is off. The future loader requires a production build, the canonical origin, `VITE_ENABLE_ANALYTICS=true`, a valid `VITE_GA4_MEASUREMENT_ID`, and explicit consent from a flow that still needs implementation. Before enabling it, approve the privacy notice and consent and withdrawal behavior, review GA settings with the property owner, disable Enhanced Measurement and advertising features that could collect uncontrolled data, update CSP for the approved Google endpoints, and retest in a real browser. The retained `generate_lead` hook fires after a newly recorded consultation receipt with fixed event labels and a canonical route URL stripped of queries and fragments. DebugView should show one event for a new acceptance, zero for failures or stored replays, and no submitted form fields or identifiers. [Google Analytics terms](https://marketingplatform.google.com/about/analytics/terms/us/) · [Google consent documentation](https://developers.google.com/tag-platform/security/concepts/consent-mode)

## Inquiry recovery and retention

Assign a primary inquiry monitor and a backup before release. The monitor checks the business inbox and the production `quote-requests` store each business day and after a storage or delivery incident. Keep the last checked timestamp and any unresolved request references in a restricted team record, without copying inquiry details. The backup covers absences. Investigate repeated failures in Netlify and Resend and keep pending requests on the follow-up list until the customer has been contacted.

1. Open the production Netlify project and inspect the site-wide `quote-requests` Blob store from the authenticated dashboard. Filter new records by the `request-` prefix. Records without the prefix may predate this change. Use `receivedAt` to find entries in the outage window. Do not copy inquiry records into issues, chat, or logs.
2. Prioritize blobs with notification metadata `pending`; older records may have no notification metadata. A pending record can also mean Resend accepted the message but the metadata update failed. Cross-check the request reference against the team inbox and Resend delivery activity before replying from the business inbox.
3. When storage is unavailable but Resend accepts the notification, recover the inquiry from the inbox or Resend delivery activity. Investigate delivery rejections and repeated storage failures in the private function logs. Logs contain operation outcomes and provider status codes, with no payload or credential values.
4. Approve a retention period and an operational owner before release. Review records on that schedule. Delete expired inquiries or approved deletion requests from Blobs, the mailbox, and local exports. Review Resend log and message retention and use its available removal process or vendor support where needed. Check backups and any required recordkeeping hold before promising a deletion date. These steps are manual in this release.
5. The new client reuses an opaque reference on unchanged retries. Blobs uses atomic writes and Resend uses its idempotency window. Replays with stored records receive a receipt without another notification. Reloading, editing and resending, older cached clients, and retries after the provider window during a storage outage can still create duplicates. [Netlify Blobs](https://docs.netlify.com/build/data-and-storage/netlify-blobs/) · [Resend idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys)

## Production release and rollback

- [ ] Record the last healthy Netlify production deploy. Review the Node.js runtime and any `AWS_LAMBDA_JS_RUNTIME` override. Use Node.js 24 where supported and make sure the function shows the intended runtime.
- [ ] Confirm the three function settings by name in authenticated Netlify and verify the sender and intended recipient with the owner. Verify the Blob store and access controls. Use mocked delivery for QA. Any live submission needs approval and a designated recipient.
- [ ] Review the PR’s generated build and available automatic preview. Check preview `noindex` header and HTML, form write isolation, canonical direct 200 responses, real 404 behavior, redirects, share assets, CSP and asset caching.
- [ ] After owner approval, publish from the production branch and recheck HTTPS, HTTP/WWW/Netlify alias redirects, all eight public routes, sitemap and robots, headers, the GET-only function health probe (405), and absence of analytics requests.
- [ ] After a successful production deploy and with owner authorization, submit one fictional consultation through the public form. Use a unique test marker and an address approved for the test. Confirm the browser displays “Thanks. We will be in touch.” Match the request reference in the production Blob store and the designated inbox. Record the outcome without copying the submission or private settings. Delete the exact test blob and remove the test notification from the inbox. Escalate a missing receipt or delivery for investigation before any repeat submission.
- [ ] To roll back, publish the recorded healthy Netlify deploy. Recheck the public routes and stop any newly observed failure. Blobs are site-wide and surviving inquiries remain after rollback. The old frontend may resume GA4 and the older function can report false success, so review those impacts before publishing an older build. [Netlify deploys and rollback](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#rollbacks)

## Conventions worth knowing

- No figures anywhere: not in copy, meta, schema, or the FAQ. Every price
  comes in a proposal written for that business. There are no tiers and no
  package names. Do not reintroduce a number without a decision from Alex.
- Schema carries nothing unverifiable: no ratings, reviews, price range, or
  opening hours.
- Every FAQ answer is a self-contained paragraph that names the business and
  makes sense on its own. An answer engine quotes a passage, not a page.
- A client's `relationship` and `result` lines in `src/data/projects.js`, and
  `site.guarantee` and `site.testimonials`, are claims about live clients
  and terms. Each is set only
  once Alex has confirmed it, and renders nothing while unset. Testimonials
  are the client's own words, verbatim, with their written permission.
- Placeholders are never shown to visitors. A missing photo renders a blank
  tile, a missing phone renders nothing at all.
