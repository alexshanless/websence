import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canonicalOrigin } from '../src/config/consultation.js';
import { analyticsConfig, startAnalytics } from '../src/lib/analytics.js';
import { submitConsultationRequest } from '../src/lib/submitContactForm.js';

test('analytics requires production, explicit enablement and consent, and conversions contain no personal data', async () => {
  const args = { production: true, deployContext: 'production', enabled: 'true', measurementId: 'G-TEST1' };
  assert.equal(analyticsConfig(), null);
  assert.equal(analyticsConfig({ ...args, deployContext: 'deploy-preview' }), null);
  assert.equal(analyticsConfig({ ...args, deployContext: 'branch-deploy' }), null);
  assert.equal(analyticsConfig({ ...args, production: false }), null);
  assert.equal(analyticsConfig({ ...args, enabled: 'false' }), null);
  assert.equal(analyticsConfig({ ...args, measurementId: 'bad' }), null);
  const scripts = [];
  const location = new URL(canonicalOrigin + '/contact?email=someone%40example.test#person');
  globalThis.window = { location: new URL('https://preview.example/contact') };
  globalThis.document = { createElement: () => ({}), head: { append: (el) => scripts.push(el) } };
  try {
    const config = analyticsConfig(args);
    startAnalytics(config, true);
    window.location = location;
    startAnalytics(config, false);
    assert.equal(scripts.length, 0);
    assert.equal(window.dataLayer, undefined);
    startAnalytics(config, true);
    startAnalytics(config, true);
    assert.equal(scripts.length, 1);
    const form = {
      name: 'Sample Name', email: 'someone@example.test', companyWebsite: '',
      message: 'Private text', currentWebsite: 'private.example', needId: 'new-site',
    };
    const requestId = 'a337e720-6051-4373-8bbe-d61560d07d14';
    for (const reply of [{ received: true, recorded: false }, { received: true, recorded: true }]) {
      await submitConsultationRequest(form, requestId, async (_, options) => {
        const payload = JSON.parse(options.body);
        assert.equal(payload.companyWebsite, '');
        assert.equal(payload.need, 'A new website');
        assert.equal(payload.requestId, requestId);
        return Response.json(reply);
      });
    }
    await assert.rejects(submitConsultationRequest(form, requestId, async () => Response.json({ error: 'private details' }, { status: 503 })), /Unable to send/);
    await assert.rejects(submitConsultationRequest(form, requestId, async () => Response.json({}, { status: 429 })), /Too many requests/);
    const conversion = window.dataLayer.filter(([command]) => command === 'event');
    assert.equal(conversion.length, 1);
    assert.deepEqual(Array.from(conversion[0]), ['event', 'generate_lead', {
      event_category: 'contact', event_label: 'consultation_form',
      page_location: canonicalOrigin + '/contact', page_referrer: '',
    }]);
  } finally {
    delete globalThis.window;
    delete globalThis.document;
  }
});
