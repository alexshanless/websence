import { site, telHref } from '../config/site';
import { faqItems } from '../data/faq';

const homepage = `${site.url}/`;
const business = { '@id': `${homepage}#business` };
const website = { '@id': `${homepage}#website` };

function businessSchema() {
  const profiles = [site.googleBusinessProfile, ...site.socialProfiles].filter(Boolean);
  return {
    ...business,
    '@type': 'LocalBusiness',
    name: site.legalName,
    url: homepage,
    description: site.tagline,
    ...(site.phone ? { telephone: telHref(site.phone).slice(4) } : {}),
    ...(profiles.length ? { sameAs: profiles } : {}),
    areaServed: site.serviceArea,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
  };
}

function servicesSchema(url) {
  return site.services.map(({ id, name, summary }) => ({
    '@id': `${url}#${id}`,
    '@type': 'Service',
    url: `${url}#${id}`,
    name,
    description: summary,
    provider: business,
    areaServed: site.serviceArea,
  }));
}

// The question and answer text comes from the same source as the visible FAQ.
function faqSchema(url) {
  return {
    '@id': `${url}#faq-heading`,
    '@type': 'FAQPage',
    isPartOf: { '@id': `${url}#webpage` },
    mainEntity: faqItems.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

const pageTypes = { '/about': 'AboutPage', '/contact': 'ContactPage' };

export function pageSchema({ path, url, title, description }) {
  const page = {
    '@type': pageTypes[path] ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: website,
  };
  const graph = [page];

  if (path === '/') {
    page.mainEntity = business;
    graph.push({
      ...website,
      '@type': 'WebSite',
      url: homepage,
      name: site.legalName,
      publisher: business,
    }, businessSchema());
  } else if (path === '/services') {
    const services = servicesSchema(url);
    const faq = faqSchema(url);
    page.about = services.map((service) => ({ '@id': service['@id'] }));
    page.hasPart = { '@id': faq['@id'] };
    graph.push(...services, faq);
  } else if (path === '/about' || path === '/contact') {
    page.about = business;
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
