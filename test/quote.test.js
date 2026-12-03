import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canonicalOrigin, consultationPath } from '../src/config/consultation.js';
import { config, createQuoteHandler } from '../netlify/functions/quote.js';

const env = { RESEND_API_KEY: 'mock_key', QUOTE_TO_EMAIL: 'owner@example.test', QUOTE_FROM_EMAIL: 'from@example.test' };
const production = { deploy: { context: 'production', published: true } };
const contact = {
  name: '  Test Visitor ', email: 'test+consultation@example.test',
  need: 'A new website', message: 'First line\nSecond line', companyWebsite: '',
  requestId: 'a337e720-6051-4373-8bbe-d61560d07d14',
};
const request = (payload = contact, overrides = {}) => new Request(canonicalOrigin + consultationPath, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
  ...overrides,
});

function fixture({ storage = true, email = true, environment = env, updateFails = false } = {}) {
  const data = new Map();
  const messages = [];
  const store = {
    async setJSON(key, record, options) {
      if (!storage || (options.onlyIfMatch && updateFails)) throw new Error('mock upstream detail');
      const current = data.get(key);
      if ((options.onlyIfNew && current) || (options.onlyIfMatch && options.onlyIfMatch !== current?.etag)) {
        return { modified: false };
      }
      const etag = current ? 'etag-2' : 'etag-1';
      data.set(key, { record, etag, metadata: options.metadata });
      return { modified: true, etag };
    },
    async get(key) { return data.get(key)?.record; },
  };
  const handler = createQuoteHandler({
    openStore: () => store,
    fetchEmail: async (url, options) => {
      messages.push({ url, options });
      if (email === 'network') throw new Error('mock upstream detail');
      return new Response('mock upstream detail', { status: email ? 200 : 500 });
    },
    env: environment,
    log: { warn() {}, error() {} },
  });
  return { handler, messages, data };
}

for (const storage of [true, false]) {
  for (const email of [true, false]) {
    test(`storage ${storage}, email ${email}`, async () => {
      const { handler, data, messages } = fixture({ storage, email });
      const response = await handler(request(), production);
      assert.equal(response.status, storage || email ? 200 : 503);
      assert.equal(response.headers.get('cache-control'), 'no-store');
      const body = await response.json();
      if (storage || email) assert.deepEqual(body, { received: true, recorded: true });
      else assert.deepEqual(Object.keys(body), ['error']);
      assert.doesNotMatch(JSON.stringify(body), /mock|resend|stored|emailed|delivery|RESEND_API_KEY/i);
      assert.equal(data.size, Number(storage));
      const saved = data.values().next().value;
      if (saved) {
        assert.equal(saved.record.name, 'Test Visitor');
        assert.equal(saved.record.companyWebsite, undefined);
        assert.equal(saved.metadata.notification, email ? 'forwarded' : 'pending');
      }
      assert.equal(messages.length, 1);
      assert.equal(messages[0].options.headers['Idempotency-Key'], 'consultation/' + contact.requestId);
      assert.equal(JSON.parse(messages[0].options.body).reply_to, contact.email);
    });
  }
}

test('missing or partial email configuration does not affect storage receipts', async () => {
  for (const storage of [true, false]) {
    const { handler, messages } = fixture({ storage, environment: { RESEND_API_KEY: 'mock_key' } });
    const response = await handler(request(), production);
    assert.equal(response.status, storage ? 200 : 503);
    assert.equal(messages.length, 0);
  }
});

test('Resend network failure still leaves a recoverable stored inquiry', async () => {
  const { handler, data } = fixture({ email: 'network' });
  assert.equal((await handler(request(), production)).status, 200);
  assert.equal(data.values().next().value.metadata.notification, 'pending');
});

test('loss of notification metadata does not change the receipt', async () => {
  const { handler, data } = fixture({ updateFails: true });
  assert.equal((await handler(request(), production)).status, 200);
  assert.equal(data.values().next().value.metadata.notification, 'pending');
});

test('concurrent retries store once, notify once and return a safe replay response', async () => {
  const { handler, data, messages } = fixture();
  const responses = await Promise.all([handler(request(), production), handler(request(), production)]);
  assert.deepEqual((await Promise.all(responses.map(async (res) => (await res.json()).recorded))).sort(), [false, true]);
  const conflict = await handler(request({ ...contact, name: 'Different' }), production);
  assert.equal(conflict.status, 409);
  assert.equal(data.size, 1);
  assert.equal(messages.length, 1);
});

test('email-only retries reuse the same provider idempotency key and body', async () => {
  const { handler, messages } = fixture({ storage: false });
  await handler(request(), production);
  await handler(request(), production);
  assert.equal(messages[0].options.headers['Idempotency-Key'], messages[1].options.headers['Idempotency-Key']);
  assert.equal(messages[0].options.body, messages[1].options.body);
});

test('older cached frontend retains the legacy category but cannot set the subject', async () => {
  const { handler, data, messages } = fixture();
  const response = await handler(request({ name: 'Test', email: contact.email, need: 'Not given', _subject: 'Ignore this' }), production);
  assert.equal(response.status, 200);
  assert.equal(data.values().next().value.record._subject, undefined);
  assert.equal(JSON.parse(messages[0].options.body).subject, 'Websence consultation request');
});

test('malformed, oversized, invalid or spam submissions have no side effects', async () => {
  const { handler, data, messages } = fixture();
  const cases = [
    [request(null), 400], [request([]), 400], [request('bad'), 400],
    [request(contact, { body: '{' }), 400],
    [request({ ...contact, companyWebsite: 'filled' }), 400],
    [request({ ...contact, name: { foo: 'bar' } }), 400],
    [request({ ...contact, businessName: null }), 400],
    [request({ ...contact, email: 'x..y@example.test' }), 400],
    [request({ ...contact, email: 'x@example.test\nX-Injected: value' }), 400],
    [request({ ...contact, need: 'unknown' }), 400],
    [request({ ...contact, message: 'a'.repeat(2001) }), 400],
    [request({ ...contact, unexpected: true }), 400],
    [request({ ...contact, requestId: 'not-a-uuid' }), 400],
    [request(contact, { body: 'x'.repeat(16385) }), 413],
    [request(contact, { headers: { 'content-type': 'application/json', 'content-length': '16385' } }), 413],
    [request(contact, { headers: { 'content-type': 'text/plain' } }), 415],
    [request(contact, { headers: { 'content-type': 'application/json', origin: 'https://elsewhere.example' } }), 403],
    [new Request(canonicalOrigin + consultationPath), 405],
  ];
  for (const [input, expected] of cases) assert.equal((await handler(input, production)).status, expected);
  assert.equal(messages.length, 0);
  assert.equal(data.size, 0);
});

test('unpublished and preview deployment requests cannot write or send', async () => {
  const { handler, data, messages } = fixture();
  for (const deploy of [{ context: 'deploy-preview' }, { context: 'production', published: false }]) {
    assert.equal((await handler(request(), { deploy })).status, 503);
  }
  assert.equal(messages.length, 0);
  assert.equal(data.size, 0);
  assert.equal(config.path[0], consultationPath);
  assert.deepEqual(config.rateLimit, { windowLimit: 8, windowSize: 60, aggregateBy: ['ip', 'domain'] });
});


test('legacy endpoint redirects cached clients without processing their payload', async () => {
  const { handler, data, messages } = fixture();
  const response = await handler(new Request(canonicalOrigin + config.path[1], {
    method: 'POST',
    body: JSON.stringify(contact),
  }), production);
  assert.equal(response.status, 307);
  assert.equal(response.headers.get('location'), consultationPath);
  assert.equal(data.size, 0);
  assert.equal(messages.length, 0);
});


test('function burst protection uses the platform IP and resets after one minute', async () => {
  let time = 0;
  const handler = createQuoteHandler({ now: () => time });
  const preview = { deploy: { context: 'deploy-preview' }, ip: '192.0.2.1' };
  for (let i = 0; i < 8; i++) {
    assert.equal((await handler(request({}), preview)).status, 503);
  }
  const forged = request({}, {
    headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': '192.0.2.2' },
  });
  const blocked = await handler(forged, preview);
  assert.equal(blocked.status, 429);
  assert.equal(blocked.headers.get('retry-after'), '60');
  assert.equal((await handler(request({}), { ...preview, ip: '192.0.2.2' })).status, 503);
  time = 60000;
  assert.equal((await handler(request({}), preview)).status, 503);
});
