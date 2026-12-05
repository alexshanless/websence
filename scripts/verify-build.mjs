import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { canonicalOrigin } from '../src/config/consultation.js';
import { site, telHref } from '../src/config/site.js';
import { faqItems } from '../src/data/faq.js';
import { staticRoutes } from '../src/routes.js';

const output = new URL('../dist/client/', import.meta.url);
const read = (file) => readFile(new URL(file, output), 'utf8');
const preview = Boolean(process.env.CONTEXT && process.env.CONTEXT !== 'production');
const hostConfig = await readFile(new URL('../netlify.toml', import.meta.url), 'utf8');
const titles = new Set();
const descriptions = new Set();
const entityIds = new Set();
const references = new Set();
const businessId = canonicalOrigin + '/#business';
const websiteId = canonicalOrigin + '/#website';

function collectReferences(value) {
  if (Array.isArray(value)) {
    value.forEach(collectReferences);
  } else if (value && typeof value === 'object') {
    if (Object.keys(value).length === 1 && value['@id']) references.add(value['@id']);
    Object.values(value).forEach(collectReferences);
  }
}

function single(html, pattern, label) {
  const matches = [...html.matchAll(pattern)];
  assert.equal(matches.length, 1, label);
  return matches[0][1];
}

for (const route of staticRoutes) {
  const html = await read(route === '/' ? 'index.html' : route.slice(1) + '/index.html');
  const canonical = canonicalOrigin + route;
  const title = single(html, /<title>([^<]+)<\/title>/g, route + ' title');
  const description = single(html, /<meta name="description" content="([^"]+)"/g, route + ' description');
  assert(title.trim() && !titles.has(title), route + ' duplicate title');
  assert(description.trim() && !descriptions.has(description), route + ' duplicate description');
  titles.add(title);
  descriptions.add(description);
  assert.equal(single(html, /<link rel="canonical" href="([^"]+)"/g, route + ' canonical'), canonical);
  assert.equal(single(html, /<meta property="og:url" content="([^"]+)"/g, route + ' og:url'), canonical);
  assert.equal(single(html, /<meta name="robots" content="([^"]+)"/g, route + ' robots'),
    preview ? 'noindex, follow' : 'index, follow, max-image-preview:large');
  assert.doesNotMatch(html, /<script[^>]+googletagmanager|window\.dataLayer/);
  assert.match(html, /<main\b[\s\S]*?<h1[\s>][\s\S]*?<\/main>/);
  assert.equal([...html.matchAll(/<h1[\s>]/g)].length, 1, route + ' H1');
  assert.match(html, /href="\/contact/);

  const image = single(html, /<meta property="og:image" content="([^"]+)"/g, route + ' og:image');
  assert.equal(single(html, /<meta name="twitter:image" content="([^"]+)"/g, route + ' twitter:image'), image);
  assert.equal(new URL(image).origin, canonicalOrigin);
  const jpeg = await readFile(new URL(new URL(image).pathname.slice(1), output));
  assert.equal(jpeg.readUInt16BE(0), 0xffd8, 'Social image must be a published JPEG');

  const schema = JSON.parse(single(html, /<script type="application\/ld\+json">([\s\S]+?)<\/script>/g, route + ' schema'));
  assert.equal(schema['@context'], 'https://schema.org');
  const graph = schema['@graph'];
  for (const node of graph) {
    assert(!entityIds.has(node['@id']), 'Duplicate schema entity');
    assert.equal(new URL(node['@id']).origin, canonicalOrigin);
    entityIds.add(node['@id']);
    collectReferences(node);
  }
  const page = graph.find((node) => node['@id'] === canonical + '#webpage');
  assert.equal(page.url, canonical);
  assert.equal(page['@type'], route === '/about' ? 'AboutPage' : route === '/contact' ? 'ContactPage' : 'WebPage');
  assert.equal(page.isPartOf['@id'], websiteId);
  if (route === '/') {
    const business = graph.find((node) => node['@type'] === 'LocalBusiness');
    const website = graph.find((node) => node['@type'] === 'WebSite');
    assert.equal(business['@id'], businessId);
    assert.equal(website['@id'], websiteId);
    assert.equal(business.url, canonical);
    assert.equal(website.url, canonical);
    assert.equal(website.publisher['@id'], businessId);
    assert.equal(page.mainEntity['@id'], businessId);
    assert.equal(business.name, site.legalName);
    assert.equal(business.telephone, telHref(site.phone).slice(4));
    assert.deepEqual(business.areaServed, site.serviceArea);
    assert(!('streetAddress' in business.address) && !('postalCode' in business.address));
    assert(html.includes('href="/services#management"'));
  }
  if (route === '/services') {
    const faq = graph.find((node) => node['@type'] === 'FAQPage');
    const services = graph.filter((node) => node['@type'] === 'Service');
    assert.deepEqual(services.map((node) => node.name), site.services.map((group) => group.name));
    for (const [index, group] of site.services.entries()) {
      const service = services[index];
      assert.equal(service.url, canonical + '#' + group.id);
      assert.equal(service.description, group.summary);
      assert.equal(service.provider['@id'], businessId);
      assert(html.includes('id="' + group.id + '"'), 'Missing service anchor');
    }
    assert.equal(page.hasPart['@id'], faq['@id']);
    assert(html.includes('id="faq-heading"'));
    assert.deepEqual(faq.mainEntity.map(({ name, acceptedAnswer }) => [name, acceptedAnswer.text]),
      faqItems.map(({ question, answer }) => [question, answer]));
  }
  if (route !== '/') {
    assert(hostConfig.includes(`from = "${route}"\n  to = "${route}/index.html"\n  status = 200\n  force = true`),
      route + ' host rewrite');
  }
}

for (const id of references) assert(entityIds.has(id), 'Undefined schema reference ' + id);

const missing = await read('404.html');
assert.match(missing, /<main\b[\s\S]*?<h1[\s>]/);
assert.match(missing, /name="robots" content="noindex/);
assert.doesNotMatch(missing, /rel="canonical"|application\/ld\+json/);
assert(!hostConfig.includes('to = "/index.html"'), 'Do not rewrite missing URLs to the homepage');

const sitemap = [...(await read('sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.deepEqual([...sitemap].sort(), staticRoutes.map((route) => canonicalOrigin + route).sort());
assert.match(await read('robots.txt'), /Sitemap: https:\/\/websencestudio\.com\/sitemap\.xml/);
const headers = await read('_headers').catch((error) => {
  if (error.code !== 'ENOENT') throw error;
  return '';
});
assert.equal(headers.includes('X-Robots-Tag: noindex'), preview);
assert.match(hostConfig, /for = "\/build-assets\/\*"[\s\S]+?immutable/);

for (const file of await readdir(new URL('build-assets/', output))) {
  if (!file.endsWith('.js')) continue;
  const script = await read('build-assets/' + file);
  for (const name of ['RESEND_API_KEY', 'QUOTE_TO_EMAIL', 'QUOTE_FROM_EMAIL']) {
    assert(!script.includes(name), 'Function configuration leaked into the browser bundle');
  }
  // Recipient and sender values can legitimately be the public contact address.
  if (process.env.RESEND_API_KEY?.length >= 12) {
    assert(!script.includes(process.env.RESEND_API_KEY), 'A function credential entered the browser bundle');
  }
}

console.log(`Verified 8 prerendered routes, metadata, structured data, assets, preview indexing, 404 and function credential isolation (${preview ? 'preview' : 'production'}).`);
