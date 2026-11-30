# Websence

Marketing site for Websence, a web design studio in Tacoma, WA.
React + Vite, deployed to Netlify at https://websencestudio.com.

## Running it

```
npm install
npm run dev      # local dev server
npm run build    # production build to dist/client/
npm run preview  # serve the production build
npm run lint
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
- `src/lib/schema.js` — LocalBusiness (home page) and FAQPage (`/services`)
- `src/data/faq.js` — the FAQ questions and answers, and the source of both
  the visible copy and the FAQPage markup
- `src/routes.js` — the routes the build prerenders
- `src/components/Seo.jsx` — per-page head tags, rendered as plain elements
  that React 19 hoists, so the prerender step can lift them into each file
- `src/components/Nap.jsx` — the name/address/phone block, used everywhere it
  appears so it stays byte identical across pages
- `netlify.toml` — build settings, redirects, cache and security headers
- `gbp/` — assets for the Google Business Profile. Not part of the build.

## Environment

Both are read at build time, so changing either needs a redeploy, not just a
restart.

```
VITE_CONTACT_FORM_ENDPOINT=   # Formspree/Web3Forms/Getform URL
VITE_GA4_MEASUREMENT_ID=      # G-XXXXXXXX
```

Without the first, the consultation form posts to the Netlify function in this
repo, `netlify/functions/quote.js`, which stores each request and emails it.
Without the second, nothing is tracked.

## Conventions worth knowing

- No `<form>` element. Submission and validation are explicit handlers, so
  Enter-to-submit and email checking are implemented rather than inherited.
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
