import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { canonicalOrigin } from '../src/config/consultation.js';
import { faqItems } from '../src/data/faq.js';
import { staticRoutes } from '../src/routes.js';

const output = new URL('../dist/client/', import.meta.url);
const read = (file) => readFile(new URL(file, output), 'utf8');
const preview = Boolean(process.env.CONTEXT && process.env.CONTEXT !== 'production');
const hostConfig = await readFile(new URL('../netlify.toml', import.meta.url), 'utf8');
const titles = new Set();
const descriptions = new Set();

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
  assert.match(html, /href="\/contact/);

  const image = single(html, /<meta property="og:image" content="([^"]+)"/g, route + ' og:image');
  assert.equal(single(html, /<meta name="twitter:image" content="([^"]+)"/g, route + ' twitter:image'), image);
  assert.equal(new URL(image).origin, canonicalOrigin);
  const jpeg = await readFile(new URL(new URL(image).pathname.slice(1), output));
  assert.equal(jpeg.readUInt16BE(0), 0xffd8, 'Social image must be a published JPEG');

  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]));
  const expected = route === '/' ? ['LocalBusiness'] : route === '/services' ? ['FAQPage'] : [];
  assert.deepEqual(schemas.map((item) => item['@type']), expected, route);
  for (const item of schemas) assert.equal(item['@context'], 'https://schema.org');
  if (route === '/') {
    const [business] = schemas;
    assert.equal(business.url, canonical);
    assert(business.name && business.telephone && business.address.addressLocality);
  }
  if (route === '/services') {
    assert.deepEqual(schemas[0].mainEntity.map(({ name, acceptedAnswer }) => [name, acceptedAnswer.text]),
      faqItems.map(({ question, answer }) => [question, answer]));
  }
  if (route !== '/') {
    assert(hostConfig.includes(`from = "${route}"\n  to = "${route}/index.html"\n  status = 200\n  force = true`),
      route + ' host rewrite');
  }
}

const missing = await read('404.html');
assert.match(missing, /<main\b[\s\S]*?<h1[\s>]/);
assert.match(missing, /name="robots" content="noindex/);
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
