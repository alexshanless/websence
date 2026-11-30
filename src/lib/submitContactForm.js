import { site } from '../config/site';
import { trackConsultationRequest } from './analytics';

function buildPayload(formData) {
  const need = site.needOptions.find((option) => option.id === formData.needId);

  return {
    name: formData.name,
    businessName: formData.businessName,
    email: formData.email,
    phone: formData.phone,
    need: need ? need.label : 'Not given',
    currentWebsite: formData.currentWebsite,
    message: formData.message,
    _subject: `Websence consultation request from ${formData.name}`,
  };
}

export async function submitConsultationRequest(formData) {
  const payload = buildPayload(formData);

  try {
    const response = await fetch(site.contactFormEndpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      // The function replies with a readable message; fall back if it did not.
      const detail = await response.json().catch(() => null);
      throw new Error(detail?.error || 'Unable to send your request right now.');
    }

    trackConsultationRequest(payload);
  } catch (error) {
    // Surface the real reason rather than silently doing something else.
    throw error instanceof Error
      ? error
      : new Error('Unable to send your request right now.');
  }
}
