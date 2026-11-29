import { site } from '../config/site';

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', eventName, params);
}

// Conversion event. Still generate_lead, so the GA4 key event and its history
// carry over; what the visitor needs rides along in place of the old package.
export function trackConsultationRequest(payload) {
  trackEvent('generate_lead', {
    event_category: 'contact',
    event_label: 'consultation_form',
    need: payload.need,
    has_current_site: Boolean(payload.currentWebsite),
  });
}

export function trackClickToCall() {
  trackEvent('click_to_call', {
    event_category: 'engagement',
    event_label: site.phone,
  });
}
