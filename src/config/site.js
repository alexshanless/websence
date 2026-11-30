// Defaults to the Netlify function in this repo. Set
// VITE_CONTACT_FORM_ENDPOINT only to point somewhere else.
const contactFormEndpoint =
  import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '/.netlify/functions/quote';
const gaMeasurementId = import.meta.env.VITE_GA4_MEASUREMENT_ID ?? '';

export const site = {
  name: 'WEBSENCE',
  // Must match the Google Business Profile listing exactly. The profile does
  // not carry "LLC", so neither does the NAP block or the schema name.
  legalName: 'Websence',
  tagline: 'Run your business. We will take care of your website.',
  url: 'https://websencestudio.com',
  email: 'hello@websencestudio.com',
  // The business line. A 564 number, supplied before launch.
  // Fill this one value and every place the number appears follows it: the footer
  // NAP block on every page, the contact page, LocalBusiness schema, click to call.
  // Use this format and only this format: (564) 123-4567
  phone: '(564) 225-2639',
  // The team, on the home page and /about. Render order is Alex, Anna, Stan.
  //
  // Role words: follow up 3 approved "developer", "client support", "design"
  // and banned Head of / Lead / Senior / Director / Manager / Chief. So
  // "lead dev" became "founder" (a fact about the business, not a seniority
  // title) and "frontend dev" became "developer".
  team: [
    {
      id: 'alex',
      name: 'Alex B',
      role: 'founder',
      line:
        'Your point of contact, from the first call through every month after launch.',
      photo: '/assets/team/alex.jpg',
      photoWidth: 230,
      photoHeight: 288,
    },
    {
      id: 'anna',
      name: 'Anna E',
      role: 'client support',
      line:
        'Handles content updates and day-to-day requests after launch.',
      photo: '/assets/team/anna.jpg',
      photoWidth: 992,
      photoHeight: 1280,
    },
    {
      id: 'stan',
      name: 'Stan P',
      role: 'developer',
      line:
        'Handles front end development across the builds.',
      photo: '/assets/team/stan.jpg',
      photoWidth: 800,
      photoHeight: 1000,
    },
  ],
  address: {
    street: '',
    locality: 'Tacoma',
    region: 'WA',
    postalCode: '',
    country: 'US',
  },
  // Named towns, used for both the footer service-area line and the
  // LocalBusiness areaServed. Keeping one list means the copy and the schema
  // can never name different places.
  serviceArea: ['Tacoma', 'Puyallup', 'Lakewood', 'Gig Harbor', 'South Sound'],
  // The business model, in place of published pricing. There are no tiers,
  // no package names, and no figures anywhere on the site: every price comes
  // in a proposal written for that business. Do not reintroduce a number in
  // copy, meta, or schema without a decision from Alex.
  //
  // The six groups are Alex's own service list. Each item is a capability
  // the studio delivers today; do not pad a group or add one that is not.
  services: [
    {
      id: 'development',
      name: 'Website development',
      summary:
        'A new site, a redesign of the one you have, or a single landing page.',
      items: [
        'New websites',
        'Website redesigns',
        'Landing pages',
        'Website migrations',
      ],
    },
    {
      id: 'hosting',
      name: 'Hosting and maintenance',
      summary: 'The technical side, handled, so the site stays up and safe.',
      items: [
        'Hosting management',
        'Security and backups',
        'Technical maintenance',
        'Troubleshooting',
      ],
    },
    {
      id: 'management',
      name: 'Website management',
      summary: 'Changes made for you, so the site keeps up with the business.',
      items: [
        'Content updates',
        'New pages and features',
        'Design improvements',
        'Performance optimization',
      ],
    },
    {
      id: 'seo',
      name: 'SEO and local visibility',
      summary: 'Getting found by the people nearby who are looking for you.',
      items: [
        'Local SEO',
        'Keyword monitoring',
        'On-page optimization',
        'Google Business Profile support',
        'Search performance reporting',
      ],
    },
    {
      id: 'analytics',
      name: 'Analytics and growth',
      summary: 'Knowing what the site brings in, and what to change next.',
      items: [
        'Website analytics',
        'Conversion tracking',
        'User experience improvements',
        'Ongoing recommendations',
      ],
    },
    {
      id: 'integrations',
      name: 'Integrations and automation',
      summary: 'Connecting the site to the tools the business already runs on.',
      items: [
        'Booking systems',
        'CRM integrations',
        'Contact forms',
        'Third-party tools',
        'Business process automation',
      ],
    },
  ],
  // The customer journey, in order. Rendered on /how-it-works and, in short,
  // on /contact.
  process: [
    {
      title: 'Initial consultation',
      body: 'A conversation about the business, what the website needs to do, and what is getting in the way now.',
    },
    {
      title: 'Business and website assessment',
      body: 'We look at your current site, if there is one, and at how customers find you, so the proposal is built on what you actually need.',
    },
    {
      title: 'Personalized proposal',
      body: 'A written proposal: the work, what it costs, and what the monthly agreement covers. No package to pick from.',
    },
    {
      title: 'Agreement and onboarding',
      body: 'The scope and terms are agreed in writing before any work starts.',
    },
    {
      title: 'Build or improve',
      body: 'We build the new site, or improve the one you have.',
    },
    {
      title: 'Ongoing management and support',
      body: 'Hosting, updates, and fixes are handled for you. You send the request, and it gets done.',
    },
    {
      title: 'Continuous evaluation and growth',
      body: 'We keep an eye on how the site performs and recommend what to change as the business grows.',
    },
  ],
  // How the monthly agreement works. Terms, not marketing: every line here
  // must stay true for every client.
  agreement: [
    'Built around the services you actually use, not a fixed package.',
    'Adjusted as the business grows or its needs change.',
    'Anything outside the agreed scope is quoted before any work starts.',
  ],
  // The exit, stated plainly. A monthly commitment needs this more than a
  // one-time project did. Hosting sits on our account; never say the client
  // owns it, never suggest they are locked in. The domain is always theirs.
  noLockIn:
    'Your domain stays in your name. If you ever decide to leave, we hand over the site files and help you move.',
  // Client testimonials, shown beside the consultation buttons. Each is the
  // client's own words, verbatim, added only with their written permission.
  // Trim for length if needed, never reword. Nothing renders while empty.
  // Shape: { quote: '...', name: 'First Last', business: 'Business name' }
  testimonials: [],
  // A results guarantee, in Alex's exact words. Empty until he has decided
  // terms he will honour for every client, and nothing renders while it is.
  // Never paraphrase, soften, or strengthen it anywhere it appears.
  guarantee: '',
  // Clients do not edit the site. Never promise a CMS, dashboard, editor
  // login, or self-serve editing anywhere on the site.
  editing:
    'You do not need to log in to anything or learn a CMS. You tell us what to change, and we change it.',
  ctaLabel: 'Request a consultation',
  // What the consultation form asks first. Starts the conversation rather
  // than selecting a product, so "Not sure yet" is a full answer.
  needOptions: [
    { id: 'new-site', label: 'A new website' },
    { id: 'improve', label: 'Improve my current website' },
    { id: 'ongoing', label: 'Ongoing help with my website' },
    { id: 'not-sure', label: 'Not sure yet' },
  ],
  // Total businesses built for, as stated by Alex. The work page lists only
  // the ones with something to show, so this is larger than that list.
  clientCount: '40+',
  contactFormEndpoint: contactFormEndpoint.trim(),
  gaMeasurementId: gaMeasurementId.trim(),
  legalUpdated: 'November 29, 2026',
  // Google Business Profile URL. Footer link and LocalBusiness sameAs.
  // Google's own share link for the profile. It redirects to a Google search
  // carrying kgmid=/g/11q96w93gg, the stable Knowledge Graph id for the
  // business. If the shortener is ever retired, this is the durable form:
  // https://www.google.com/search?kgmid=/g/11q96w93gg
  googleBusinessProfile: 'https://share.google/CekJqWzTnKLePG9iw',
  // Social and directory profiles, for LocalBusiness sameAs. This is the
  // corroboration an answer engine looks for: the same business name, in the
  // same town, confirmed somewhere that is not this site. Add a URL only once
  // the profile exists and carries the same name, address, and phone as the
  // footer NAP block — a sameAs pointing at an empty or mismatched profile is
  // worse than none. Instagram, LinkedIn, Facebook, Yelp, and the local
  // chamber or directory listings all belong here.
  socialProfiles: [],
  // Google Search Console verification. Verification method still to be
  // confirmed with Alex; a DNS TXT record needs nothing here, the HTML tag
  // method needs the token pasted below.
  searchConsoleToken: '',
};

// The one phone format used across the site: (564) 123-4567
export const phoneFormat = /^\(\d{3}\) \d{3}-\d{4}$/;

export function telHref(phone) {
  const digits = phone.replace(/\D/g, '');
  if (!digits) {
    return '';
  }
  // E.164. A bare ten digit string dials on a US handset but is ambiguous to
  // some dialers and to anyone calling from abroad.
  return digits.length === 10 ? `tel:+1${digits}` : `tel:+${digits}`;
}

// The one named point of contact. Reliability is a brand principle, and a
// named person is what makes it concrete.
export const contactPerson = site.team[0];

// Named towns as a sentence: "Tacoma, Puyallup, Lakewood, Gig Harbor, and the
// South Sound". Derived, so the footer line and the schema cannot disagree.
export const serviceAreaSentence = `${site.serviceArea
  .slice(0, -1)
  .join(', ')}, and the ${site.serviceArea.at(-1)}`;

export const navItems = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Our Work' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];
