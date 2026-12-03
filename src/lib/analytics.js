import { canonicalOrigin } from '../config/consultation.js';
import { staticRoutes } from '../routes.js';

export function analyticsConfig({ production, deployContext, enabled, measurementId } = {}) {
  if (!production || deployContext !== 'production' || enabled !== 'true' ||
    !/^G-[A-Z0-9]+$/.test(measurementId ?? '')) return null;
  return { measurementId };
}

let active = false;

export function startAnalytics(config, consentGranted) {
  if (!consentGranted || !config || active || window.location.origin !== canonicalOrigin) return;

  const { measurementId } = config;
  window.dataLayer ||= [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_referrer: '',
  });

  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
  active = true;
}

function trackEvent(name, fields) {
  if (!active) return;
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (!staticRoutes.includes(path)) return;
  window.gtag('event', name, {
    ...fields,
    page_location: canonicalOrigin + path,
    page_referrer: '',
  });
}

export function trackConsultationRequest() {
  trackEvent('generate_lead', { event_category: 'contact', event_label: 'consultation_form' });
}

export function trackClickToCall() {
  trackEvent('click_to_call', { event_category: 'engagement', event_label: 'phone_link' });
}
