import { randomUUID } from 'node:crypto';
import { getStore } from '@netlify/blobs';
import { canonicalOrigin, fieldLimits, isConsultationEmail, needOptions } from '../../src/config/consultation.js';

const LEGACY_PATH = '/.netlify/functions/quote';

export const config = {
  path: ['/api/consultation', '/.netlify/functions/quote'],
  rateLimit: { windowLimit: 8, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};

const RATELIMIT_MAX_CLIENTS = 4096;
const MAX_BODY_BYTES = 16 * 1024;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const NEEDS = new Set(['', 'Not given', ...needOptions.map(({ label }) => label)]);
const INVALID = 'Check the information you entered and try again.';
const UNAVAILABLE = 'Unable to send your request right now. Please try again or contact us by email.';
const RESPONSE_HEADERS = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };

const fail = (error, status = 400, headers = {}) =>
  Response.json({ error }, { status, headers: { ...RESPONSE_HEADERS, ...headers } });
const received = (recorded) => Response.json({ received: true, recorded }, { headers: RESPONSE_HEADERS });

async function readBody(request) {
  const declared = request.headers.get('content-length');
  if (declared !== null && (!/^\d+$/.test(declared) || Number(declared) > MAX_BODY_BYTES)) return { status: 413 };

  const reader = request.body?.getReader();
  if (!reader) return { status: 400 };
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let text = '';
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        void reader.cancel().catch(() => {});
        return { status: 413 };
      }
      text += decoder.decode(value, { stream: true });
    }
    return { payload: JSON.parse(text + decoder.decode()) };
  } catch {
    return { status: 400 };
  } finally {
    reader.releaseLock();
  }
}

function validate(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null;
  // Older cached clients include _subject and omit requestId. Ignore their
  // subject and accept their known category labels during rollout.
  const limits = { ...fieldLimits, _subject: 200, requestId: 36 };
  if (Object.entries(payload).some(([key, value]) =>
    !Object.hasOwn(limits, key) || typeof value !== 'string' || value.length > limits[key]
  )) return null;
  if (payload.companyWebsite?.trim()) return null;
  if (payload.requestId !== undefined && !UUID.test(payload.requestId)) return null;

  const fields = {};
  for (const key of Object.keys(fieldLimits)) {
    if (key === 'companyWebsite') continue;
    const value = payload[key]?.trim() ?? '';
    const singleLine = key !== 'message';
    // Allow ordinary multiline message formatting while rejecting controls.
    const visible = singleLine ? value : value.replaceAll(/[\t\r\n]/g, '');
    if ([...visible].some((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127)) return null;
    if (value) fields[key] = value;
  }
  if (!fields.name || !fields.email) return { error: 'Add your name and email so we can reply.' };
  if (!isConsultationEmail(fields.email)) return { error: 'That email does not look right. Check it and try again.' };
  if (!NEEDS.has(fields.need ?? '')) return null;
  return { fields, id: payload.requestId?.toLowerCase() ?? randomUUID() };
}

async function forward(fetchEmail, env, id, fields, log) {
  const { RESEND_API_KEY: apiKey, QUOTE_TO_EMAIL: to, QUOTE_FROM_EMAIL: from } = env;
  if (!apiKey || !to || !from) {
    log.warn('quote: delivery configuration incomplete');
    return false;
  }
  try {
    const response = await fetchEmail('https://api.resend.com/emails', {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `consultation/${id}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: fields.email,
        subject: 'Websence consultation request',
        text: [['Reference', id], ...Object.entries(fields)].map(([key, value]) => `${key}: ${value}`).join('\n'),
      }),
    });
    if (response.ok) return true;
    log.warn('quote: delivery rejected', response.status);
  } catch {
    log.warn('quote: delivery request failed');
  }
  return false;
}

// Netlify's edge rule is shared across instances. This bounded, ephemeral
// counter also rejects fast bursts within an instance while the edge settles.
function createBurstLimiter(now) {
  const counts = new Map();
  let window = -1;
  return (ip) => {
    const currentWindow = Math.floor(now() / (config.rateLimit.windowSize * 1000));
    if (currentWindow !== window) {
      counts.clear();
      window = currentWindow;
    }
    const count = counts.get(ip) ?? 0;
    if (count >= config.rateLimit.windowLimit) return false;
    if (count === 0 && counts.size >= RATELIMIT_MAX_CLIENTS) {
      counts.delete(counts.keys().next().value);
    }
    counts.set(ip, count + 1);
    return true;
  };
}

export function createQuoteHandler({
  openStore = () => getStore({
    name: 'quote-requests',
    consistency: 'strong',
    fetch: (url, options) => fetch(url, { ...options, signal: AbortSignal.timeout(4500) }),
  }),
  fetchEmail = fetch,
  env = process.env,
  log = console,
  now = Date.now,
} = {}) {
  const allowRequest = createBurstLimiter(now);
  return async (request, context) => {
    const requestUrl = new URL(request.url);
    if (requestUrl.pathname === LEGACY_PATH) {
      // Netlify's reserved prefix bypasses file-based redirects. Route cached
      // clients to the rate-limited path while preserving method and body.
      return new Response(null, {
        status: 307,
        headers: { ...RESPONSE_HEADERS, Location: config.path[0] },
      });
    }
    if (request.method !== 'POST') return fail('Method not allowed.', 405, { Allow: 'POST' });
    if (context?.ip && !allowRequest(context.ip)) {
      return fail('Too many requests. Wait a minute and try again.', 429, { 'Retry-After': '60' });
    }

    if (context?.deploy?.context !== 'production' || context.deploy.published === false ||
      requestUrl.origin !== canonicalOrigin) return fail(UNAVAILABLE, 503);
    const origin = request.headers.get('origin');
    if ((origin && origin !== canonicalOrigin) || request.headers.get('sec-fetch-site') === 'cross-site') {
      return fail('Request not allowed.', 403);
    }
    if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
      return fail('Send the request as JSON.', 415);
    }

    const { payload, status } = await readBody(request);
    if (status) return fail(status === 413 ? 'Your request is too large.' : 'Could not read that request.', status);
    const submission = validate(payload);
    if (!submission || submission.error) return fail(submission?.error ?? INVALID);
    const { id, fields } = submission;
    const key = `request-${id}`;

    let store;
    let stored = false;
    let alreadyExists = false;
    let etag;
    const record = { ...fields, receivedAt: new Date().toISOString() };
    try {
      store = openStore();
      const write = await store.setJSON(key, record, {
        onlyIfNew: true,
        metadata: { notification: 'pending' },
      });
      stored = write.modified;
      etag = write.etag;
      if (!stored) {
        alreadyExists = true;
        const existing = await store.get(key, { type: 'json' });
        if (!existing) return fail(UNAVAILABLE, 503);
        const matches = Object.keys(fieldLimits).every((field) => existing[field] === fields[field]);
        return matches ? received(false) : fail('This request reference was already used.', 409);
      }
    } catch {
      log.error('quote: storage request failed');
      if (alreadyExists) return fail(UNAVAILABLE, 503);
    }

    const emailed = await forward(fetchEmail, env, id, fields, log);
    if (stored && emailed && etag) {
      try {
        await store.setJSON(key, record, { onlyIfMatch: etag, metadata: { notification: 'forwarded' } });
      } catch {
        log.warn('quote: delivery status update failed');
      }
    }
    return stored || emailed ? received(true) : fail(UNAVAILABLE, 503);
  };
}

export default createQuoteHandler();
