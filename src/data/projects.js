// BuildCore is a private, pre-launch client product. It must not appear here,
// on any services page, or as an example anywhere on the site.
//
// `relationship` is one line on what we still do for the client after launch,
// e.g. "Hosting and monthly updates since 2024". Optional, and only ever set
// once Alex has confirmed it: it is a claim about a live client. Projects
// that carry one lead the /work page.
//
// `result` is one measured outcome, e.g. "27 new leads in the first month".
// Optional, and only ever a real figure from the client's own analytics,
// confirmed by Alex. Unset, nothing renders: no placeholder, no "coming soon".
//
// `sector` is the plain-language industry, used for the "who we work with"
// row. Every sector listed there exists because a real client carries it.
//
// `place` is where the client is. "Local" is reserved for the studio's own
// market; everything else is named plainly, so no out-of-area client reads as
// a Tacoma one.

export const projects = [
  {
    id: 'jna',
    logo: '/assets/logos/jna.png',
    logoWidth: 393,
    logoHeight: 133,
    name: 'JNA Group',
    featuredTitle: 'JNA',
    industry: 'structural engineering consultancy',
    sector: 'Professional services',
    place: 'Australia',
    outcome:
      'A site that shows their structural consulting work to homeowners and businesses.',
    image: '/assets/projects/jna.jpg',
    slideImage: '/assets/screenshots/JNA-slide.jpg',
    link: 'https://www.jnagroup.net.au/',
    marquee: true,
    workOrder: 4,
  },
  {
    id: 'embr',
    logo: '/assets/logos/embr.png',
    logoWidth: 300,
    logoHeight: 336,
    name: 'EMBR Solar',
    featuredTitle: 'EMBR',
    industry: 'residential solar',
    sector: 'Solar and home services',
    place: 'California',
    outcome: 'A solar company site that puts the offer and next step up front.',
    image: '/assets/projects/embr.jpg',
    slideImage: '/assets/screenshots/embr-slider.jpg',
    link: 'https://www.embrsolar.com/',
    marquee: true,
  },
  {
    id: 'cs-media',
    logo: '',
    name: 'C.S. Media',
    featuredTitle: 'CS MEDIA',
    industry: 'marketing and creative agency',
    sector: 'Agencies',
    place: 'California',
    outcome:
      'A marketing studio site that explains the process in plain language.',
    image: '/assets/projects/cs-media.jpg',
    slideImage: '/assets/screenshots/c.smedia-slide.jpg',
    link: 'https://www.csmediaoc.com/',
    marquee: true,
  },
  {
    id: 'marjorie',
    logo: '/assets/logos/marjorie.svg',
    logoWidth: 200,
    logoHeight: 63,
    name: 'Marjorie',
    featuredTitle: 'MARJORIE',
    industry: 'restaurant',
    sector: 'Restaurants',
    place: 'Seattle',
    outcome:
      'A restaurant site built around the brand and local search, with reservations one tap away.',
    image: '/assets/projects/marjorie.jpg',
    slideImage: '/assets/screenshots/marjorie-slide.jpg',
    link: 'https://www.marjorierestaurant.com/',
    marquee: true,
    workOrder: 2,
  },
  {
    id: 'lustre',
    logo: '/assets/logos/lustre.png',
    logoWidth: 140,
    logoHeight: 75,
    name: 'Lustre',
    featuredTitle: 'LUSTRE',
    industry: 'infrared sauna wellness studio',
    sector: 'Wellness studios',
    place: 'Local',
    outcome: 'A studio site for infrared sauna and recovery services.',
    image: '/assets/projects/lustre.jpg',
    slideImage: '/assets/screenshots/lustre-slide.jpg',
    link: 'https://www.lustreinfraredsauna.com/',
    marquee: true,
    workOrder: 1,
  },
  {
    id: 'musclebees',
    logo: '/assets/logos/musclebees.png',
    logoWidth: 212,
    logoHeight: 76,
    name: 'Muscle Bees',
    featuredTitle: 'MUSCLE BEES',
    industry: 'sports nutrition ecommerce',
    sector: 'Online stores',
    place: 'UK',
    outcome:
      'An online store for a sports nutrition retailer, built to move people to checkout.',
    image: '',
    slideImage: '/assets/screenshots/musclebees-slide.jpg',
    link: 'https://www.musclebees.co.uk/',
    marquee: true,
    workOrder: 5,
  },
  {
    id: 'fowldrake',
    logo: '',
    name: 'The Fowl Drake',
    featuredTitle: 'FOWL DRAKE',
    industry: 'waterfowl guide service and shop',
    sector: 'Outdoor and guide services',
    place: 'Wisconsin',
    outcome: 'A guide service and gear shop running on one site.',
    image: '',
    slideImage: '/assets/screenshots/fowldrake-slide.jpg',
    link: 'https://fowldrake.com/',
    marquee: true,
    workOrder: 3,
  },
  {
    id: 'beyondtheguidebook',
    logo: '/assets/logos/beyondtheguidebook.png',
    logoWidth: 658,
    logoHeight: 222,
    name: 'Beyond the Guidebook',
    featuredTitle: 'BEYOND THE GUIDEBOOK',
    industry: 'small group travel and bookings',
    sector: 'Travel and tours',
    place: 'US',
    outcome: 'A travel company site for small group tours.',
    image: '',
    slideImage: '/assets/screenshots/beyondtheguidebook-slide.jpg',
    link: 'https://www.beyondtheguidebooktours.com/',
    marquee: true,
  },
  {
    id: 'heven',
    logo: '',
    name: 'Heven',
    featuredTitle: 'HEVEN',
    industry: 'SMB advisory and investment',
    sector: 'Professional services',
    place: 'Australia',
    outcome:
      'An advisory and investment firm site aimed at small businesses ready to scale.',
    image: '',
    slideImage: '/assets/screenshots/heven-slide.jpg',
    link: 'https://www.heven.com.au/',
    marquee: true,
  },
  {
    id: 'nordstar',
    logo: '',
    name: 'NordStar Freight',
    featuredTitle: 'NORDSTAR',
    industry: 'freight and trucking',
    sector: 'Freight and trucking',
    place: 'Minneapolis',
    outcome:
      'A freight carrier site built around lane quotes and driver recruitment.',
    image: '',
    slideImage: '/assets/screenshots/nordstar-slide.jpg',
    link: 'https://nordstarfreightmn.com/',
    marquee: true,
    workOrder: 6,
  },
];

// Part 2 of /work. Name and industry only — no screenshots, no descriptions,
// no logos, and no links until Alex supplies URLs. Order is the render order.
// Big Health is name and industry only, with no detail about the work.
export const archiveProjects = [
  {
    id: 'cs-media',
    name: 'C.S. Media',
    industry: 'marketing and creative agency',
  },
  { id: 'embr', name: 'EMBR Solar', industry: 'residential solar' },
  { id: 'edxeno', name: 'EdXeno', industry: 'college prep edtech' },
  { id: 'adhero', name: 'Adhero', industry: 'UGC creative agency' },
  {
    id: 'dogbandanaco',
    name: 'Dog Bandana Co',
    industry: 'pet accessories ecommerce',
  },
  { id: 'materially', name: 'Materially', industry: 'aggregates procurement' },
  { id: 'bighealth', name: 'Big Health', industry: 'digital therapeutics' },
  {
    id: 'educationadvanced',
    name: 'Education Advanced',
    industry: 'K-12 edtech',
  },
  { id: 'heven', name: 'Heven', industry: 'SMB advisory and investment' },
  {
    id: 'beyondtheguidebook',
    name: 'Beyond the Guidebook',
    industry: 'small group travel and bookings',
  },
  { id: 'valorem', name: 'Valorem', industry: 'enterprise procurement' },
  { id: 'robadamson', name: 'Rob Adamson', industry: 'artist portfolio' },
];

// Home page slider. Lustre and Marjorie lead. Lustre is local to the studio.
// Marjorie is a Seattle restaurant. The rest are work from elsewhere.
const proofIds = ['lustre', 'marjorie', 'fowldrake', 'nordstar', 'embr'];

export const proofProjects = proofIds.flatMap((id) => {
  const project = projects.find((item) => item.id === id);
  return project ? [project] : [];
});

// Part 1 of /work. Lustre leads, then Marjorie. Blur was
// dropped: it was never launched, so there is nothing to show and nothing to link.
export const workFeatured = projects
  .filter((project) => typeof project.workOrder === 'number')
  .sort((a, b) => a.workOrder - b.workOrder);

// Home page marquee. A client with no logo file falls back to its name as a
// wordmark, so a missing asset never leaves a gap in the row.
export const marqueeClients = projects.filter((project) => project.marquee);

export const proofNames = marqueeClients.map((project) => project.name);

export function getProjectMedia(project) {
  return project.slideImage || project.image || '';
}

// "Who we work with": each sector once, local clients first, so the row only
// ever names industries the studio has actually built for.
export const sectors = [...new Set(
  [...proofProjects, ...projects].map((project) => project.sector).filter(Boolean)
)];

// Projects with a confirmed result. Empty until Alex supplies real figures,
// and every section that reads it renders nothing while it is.
export const resultProjects = projects.filter((project) => project.result);
