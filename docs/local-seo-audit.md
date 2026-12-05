# Websence local search audit

December 5, 2026 · Tacoma, Washington

Websence’s clearest sales message is custom websites with ongoing help after launch. The first SEO priority is to connect that message to website management, maintenance, and support searches in Tacoma. Puyallup, Lakewood, Gig Harbor, and the South Sound belong in the service-area context. A separate city page is unnecessary for this offer.

## Production and discovery baseline

- [PR #10](https://github.com/alexshanless/websence/pull/10) was merged as `d18653c`. Production served the new consultation form action at `/api/consultation`, its GET method guard returned 405, and the initial HTML contained no active Google Analytics tag. This audit used read-only production requests.
- All eight canonical URLs returned direct HTTP 200 with meaningful prerendered content, one H1 each, unique titles and descriptions, and matching self-canonicals. [Sitemap](https://websencestudio.com/sitemap.xml), [robots.txt](https://websencestudio.com/robots.txt), and the [share image](https://websencestudio.com/assets/og-default.jpg) returned 200. An unknown URL returned 404. `/services/` also returned 200, so the canonical on the slashless route and internal links should stay consistent. Prioritize changes to URL handling only if Search Console shows persistent duplicate selections.
- On-site identity is consistent across the footer, About, Contact, and existing structured data. The public brand is **Websence** (styled **WEBSENCE**), the base is **Tacoma, WA**, the phone is **(564) 225-2639**, and the website is **https://websencestudio.com/**. The site names Tacoma, Puyallup, Lakewood, Gig Harbor, and the South Sound as its service area. Use the existing brand artwork across listings. [Websence](https://websencestudio.com/) · [Contact](https://websencestudio.com/contact)
- The [site’s Google profile link](https://share.google/CekJqWzTnKLePG9iw) resolved to a Google entity reference (`/g/11q96w93gg`). The automated public response required a browser and did not expose the profile fields reliably. Categories, verification, displayed phone and website, service areas, photos, reviews, and location visibility remain unverified.
- The public web-search sample included a profile-like registry scrape for a same-name Tacoma entity. It did not establish a matching phone, domain, or branding, so it is unverified and unsuitable for `sameAs`. It includes a street address that should stay out of the website and public marketing listings. A similarly named Iowa web design business also surfaced. Treat it as a separate business. No matching Websence listing on the candidate platforms below was verified in the sample. [Similarly named business](https://websencedesign.com/)
- Sampled the exact domain, name and city, business phone, and `site:websencestudio.com`. The returned sample did not surface an unambiguous indexed Websence website result. This is limited public visibility evidence. Google’s index count, selected canonicals, geographic rankings, and impressions require owner data. Live HTTP 200 and inclusion in a sitemap show crawl readiness. [Google on site: search limits](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site)

**Owner access needed:** Search Console domain verification or delegated access, URL Inspection and Page indexing for the eight canonicals, 28-day Performance exports by page and query, and Business Profile dashboard access for eligibility, verification, fields, and performance. Bing Webmaster Tools is useful after ownership verification. Keep GA4 disabled and log weekly inquiry source counts using a non-sensitive intake tally.

## Commercial keyword research and page mapping

The priority below comes from service fit and the kinds of businesses and pages surfaced by public searches. Queries included Tacoma website management and maintenance, Puyallup small-business website design, Lakewood website development, Gig Harbor website support, and Tacoma local SEO. These were public web-search snapshots without a controlled local device or Maps location. They do not measure keyword volumes, stable positions, traffic, or competitors’ conversion rates. Use geo-filtered Keyword Planner for directional estimates and Search Console for observed demand after verification. [Google Ads Keyword Planner](https://support.google.com/google-ads/answer/7337243)

| Existing page | Keyword families and intent | Page job |
| --- | --- | --- |
| [Home](https://websencestudio.com/) | Tacoma web design, small-business website design Tacoma, website development Tacoma | Start here for custom builds and redesigns. Show the ongoing relationship as the difference and link directly to the management section. |
| [Services](https://websencestudio.com/services) | Website management Tacoma, website maintenance Tacoma, website support Tacoma, small-business website updates, local SEO Tacoma | Primary ongoing support page. Explain maintenance and hosting, hands-on updates, SEO, and other services as parts of a customized monthly agreement. Work in Puyallup, Lakewood, Gig Harbor, and South Sound variants where context supports them. |
| [Work](https://websencestudio.com/work) | Websence portfolio, small-business website examples, Tacoma web design examples | Show real design evidence by industry. Preserve the stated project locations and keep performance outcomes and current engagements owner-verified. |
| [How It Works](https://websencestudio.com/how-it-works) | Monthly website management, ongoing website support agreement, how website maintenance works | Explain scope, proposal, onboarding, and ongoing support. Address buyer expectations about ownership and handoff. |
| [About](https://websencestudio.com/about) | Websence Tacoma, local website studio, Tacoma website partner | Resolve brand identity and explain who answers inquiries. Build confidence with authentic team and work evidence. |
| [Contact](https://websencestudio.com/contact) | Websence contact, website consultation Tacoma | Give visitors a clear way to call or request a consultation. |
| [Privacy](https://websencestudio.com/privacy-policy), [Terms](https://websencestudio.com/terms-of-service) | Branded legal navigation | Preserve discoverability without targeting commercial queries. |

Apply the geographic priority **Tacoma → Puyallup → Lakewood → Gig Harbor → South Sound**. In local keyword research, verify that “Lakewood” results refer to Washington. Use generic “near me” interest to evaluate local presence and relevance. Keep the phrase out of headings unless it naturally belongs in the copy.

## Competitor observations

These competitors surfaced in relevant public search samples. The credibility column records signals on their own sites, which should be treated as self-reported. The sample does not establish market share, Google local-pack position, or traffic.

| Competitor | Positioning and structure | Visible proof and search observation |
| --- | --- | --- |
| [InSite](https://insitehq.com/) | Tacoma website design, WordPress, Shopify, SEO, and maintenance. A homepage connects to specialized service content. | States a long local operating history and shows client work. Surfaced for Tacoma web design and maintenance intent. |
| [Tacoma Web Designers](https://tacomawebdesigners.com/services/website-updates-support-maintenance/) | Tacoma small-business websites, SEO, and hands-on support. Maintenance has its own page with specific tasks. | Publishes a contractor project example. Surfaced when the query emphasized updates, support, or maintenance. |
| [Liberty Fox](https://libertyfox.com/tacoma-puyallup-website-design-pricing/) | Puyallup and Tacoma WordPress designer. Separates design work from optional hosting and maintenance packages. | Publishes service details, package pricing, testimonials, and a portfolio. Surfaced in the Puyallup and Tacoma design and maintenance searches. |
| [Strategy 3](https://strategy3degrees.com/) | Tacoma marketing agency offering web, care, SEO, and advertising. Service and industry navigation covers a broader South Sound audience. | Shows a named team and describes its local office. Surfaced in Tacoma local web and SEO research, with Lakewood and Gig Harbor among the areas it names. |
| [Gig Harbor Design](https://gigharbordesign.com/) | Gig Harbor solo design and branding studio. Its homepage and about page emphasize local roots and design. | Publishes studio ownership and background. Surfaced in Gig Harbor design research. |
| [Puget Sound Web Pros](https://www.pugetsoundwebpros.com/web-design-puyallup/) | Contractor-oriented websites and local SEO in Pierce County. Uses a Puyallup-specific page and a service hub. | Its niche and dedicated pages surfaced in Puyallup and regional service research. A city-page footprint alone is not evidence of rank or quality. |

Websence can make scope and continuity easier to understand with a plain-language explanation of what it handles after launch, how clients request changes, and how proposals adapt. A concrete, approved example of ongoing work would strengthen that claim. Keep customer names, ongoing arrangements, and results subject to permission.

## Website and structured data

**Implemented in this PR**

- Give Home a natural Tacoma title. Give Services clear management and maintenance metadata and Contact a consultation-focused title. Keep the existing visible H1 hierarchy and contextualize Work image descriptions.
- Use one contextual link from Home to the Website management section in Services. Give each existing service group a stable anchor. Preserve the existing canonicals and remove the non-indexable 404’s canonical and graph.
- Link one homepage `LocalBusiness` to `WebSite` and route-specific `WebPage`, `AboutPage`, and `ContactPage` entities. The Services graph has six `Service` entries from the visible service groups and retains the visible questions as `FAQPage`. The build verifies IDs, references, anchors, FAQ text, metadata, canonical and preview directives.

`LocalBusiness` already provides Organization semantics. A second Organization record would duplicate the identity. Schema.org deprecated the generic `ProfessionalService` subtype. The address markup uses only the already-public Tacoma locality, state, and country. This is insufficient to assert eligibility for Google’s physical-location rich result. Keep private addresses out of markup and keep prices, operating hours, review data, and credentials out until verified. The current site has flat navigation and no useful breadcrumb hierarchy, so defer `BreadcrumbList`. FAQ markup describes visible answers without an expectation of Google FAQ rich results for a commercial studio. [Local business markup](https://developers.google.com/search/docs/appearance/structured-data/local-business) · [ProfessionalService](https://schema.org/ProfessionalService) · [FAQ eligibility](https://developers.google.com/search/blog/2023/08/howto-faq-changes) · [Breadcrumb guidance](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)

**Landing page decision:** Keep `/services` as the commercial hub now. First candidate to approve is a Tacoma-focused **Website Management and Maintenance** page if query data and actual inquiry patterns show distinct demand. Explain good-fit sites, what maintenance covers, how updates are requested, exactly how scope and handoff work, one approved ongoing client example, common questions, and the consultation CTA. Add a separate **Small Business Web Design** or **Local SEO** page only when it can answer a different purchase decision and has original, approved proof. Link it from Services and use a clear self-canonical. Keep monthly scope customized and use a single relevant regional service description across markets.

## Google Business Profile owner audit

| Field | Owner check and proposed treatment |
| --- | --- |
| Eligibility and visibility | Confirm Websence actually meets clients in person as part of doing business during its stated hours. Online-only businesses are ineligible. For a qualifying service-area business without a customer-facing storefront, hide the address and use one profile. Keep any residential address private. Confirm verification and any policy notices in the dashboard. |
| Name and categories | Use the real-world name **Websence**. Consider **Website designer** as primary if available and representative. Add a secondary category only for a genuine core service and only if the label is available in the editor. |
| Description | Draft for approval: “Websence is a Tacoma website studio that builds and looks after websites for small businesses. Services include custom websites, redesigns, hosting, maintenance, content updates, and local SEO. Ongoing work is scoped in a monthly agreement tailored to each business.” |
| Services and service areas | Confirm the existing site’s service groups and add the ones the owner approves. Enter actual served cities rather than a keyword list. Start with Tacoma, Puyallup, Lakewood, and Gig Harbor where eligible in-person coverage is real. Use only supported area names and stay within practical travel distance. |
| Website, phone, and consultation | Verify the public phone and canonical homepage. Use [the consultation form](https://websencestudio.com/contact#quote-heading) in the appointment or contact link field only if that feature is available and the link meets its eligibility. Test on mobile. |
| Photos and branding | Verify current logo, cover and public photos. Review the supplied [brand assets](../gbp/README.md), then approve a real team or working photo and selected project imagery. Obtain client permission where needed. Avoid stock or AI images. |
| Reviews and completeness | Ask genuine customers after launch or a meaningful support milestone using the official review link. Apply the same request to customers regardless of sentiment. Keep replies professional and omit client details. Avoid incentives, review gating, and manufactured reviews. Record the actual review count and fields available only after owner access. |

Google provides separate guidance for [eligibility](https://support.google.com/business/answer/13763036), [business representation](https://support.google.com/business/answer/3038177), [service areas](https://support.google.com/business/answer/9157481), [profile editing](https://support.google.com/business/answer/3039617), [links](https://support.google.com/business/answer/6218037), and [review requests](https://support.google.com/business/answer/3474122). All profile changes are for owner review.

## Prioritized citations

Review each listing for a public street address before claiming or importing it. Use the real phone, official domain, and consistent branding. Skip any directory that forces an inappropriate public address. Check for duplicates before creating entries.

| Priority | Opportunity | Cost and eligibility | Potential value and constraints |
| --- | --- | --- | --- |
| 1 | [Google Business Profile](https://www.google.com/business/) | Free. Requires verification and eligible in-person customer contact. | Primary Maps and business identity listing if eligible. Service areas and fields need maintenance. |
| 2 | [Bing Places](https://www.bing.com/forbusiness/help/frequentlyAskedQuestions) | Free. Claim and verify an eligible business and confirm the available service-area and address controls. | Bing local discovery and consistent identity. Review any imported fields before publishing. |
| 3 | [Apple Business Connect](https://businessconnect.apple.com/) | Free. Business verification required. Apple permits brand registration for businesses without physical locations. Confirm place-card eligibility separately. | Brand identity across Apple surfaces. Registering a brand does not establish a public Maps location. [Apple registration overview](https://businessconnect.apple.com/promote/assets/getting-started.pdf) |
| 4 | [Tacoma–Pierce County Chamber](https://www.tacomachamber.org/join.html) | Paid membership. Application required. The published entrepreneur tier is $550 for qualifying businesses with five or fewer employees. Confirm billing cadence and renewal. | Directory inclusion and local relationships. Consider only with a plan to participate. |
| 5 | [Puyallup Sumner Chamber](https://www.puyallupsumnerchamber.com/memberportal) | Paid membership. Apply and request current dues and eligibility. | Member directory and referrals in the secondary market. Confirm renewal and staff time. |
| 6 | [Lakewood Chamber](https://lakewood-chamber.org/the-chamber/membership-application/) | Paid membership. Apply and verify current dues and directory access. | Local membership and citations if Lakewood relationships justify the cost. Confirm renewal and public-address controls. |
| 7 | [Gig Harbor Chamber](https://www.gigharborchamber.net/membership-benefits) | Paid membership. Application and dues depend on membership context. Confirm requirements and renewal. | Directory and networking where there is a real local relationship. Review before any recurring commitment. |

## AI search visibility and roadmap

**Established practice.** Keep HTML crawlable, visible answers self-contained, services linked to the business, and the customized monthly model understandable in plain language. Use real projects and verified examples of ongoing support as evidence. Preserve current crawler permissions and review search access separately from optional model-training permissions. Google describes regular SEO practices for its search AI features. [Google AI Search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [OpenAI crawler roles](https://developers.openai.com/api/docs/bots)

**Experimental measurement.** Repeat a short, dated set of local buyer prompts in selected public AI search tools. Record the platform, locale, cited URL, and whether the answer accurately describes the offer. Results vary by session and retrieval. Treat mentions as qualitative observations, and avoid treating special AI files, generated city copy, or unverified backlinks as a route to placement.

| Timing | Owner checklist | Evidence to record |
| --- | --- | --- |
| 30 days | Verify Google and Bing ownership. Inspect Home, Services, Work, About and Contact first, then the other canonicals. Submit the sitemap. Approve rollout of the PR, confirm Google profile eligibility and private-address handling, and review the free citation options. Set up a simple inquiry-source tally. | Page indexing status and Google-selected canonical for each route, query and page impressions by non-brand versus brand, verified profile fields, baseline inquiry count. |
| 60 days | Compare 28-day query and page data. Review management and maintenance impressions against Home design intent. Start an approved review request process. Add one approved support example to the site or outline the management page if the data supports it. | Search Console exports, consent for project proof, listings with matching name, phone and domain, and consultation counts by self-reported source. |
| 90 days | Compare periods and decide whether to approve the first service page. Review any paid chamber application against actual networking value. Repeat the dated AI sample and check citation accuracy. | Indexed canonical coverage, non-brand queries and clicks, available profile interactions, qualified inquiries, approved next steps and renewal decisions. |

Before release, finish build and navigation validation and obtain approval to merge. Business Profile edits, directory submissions, paid memberships, new pages, and new public claims require separate owner decisions.
