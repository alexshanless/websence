import { site } from '../config/site.js';
import { trackConsultationRequest } from './analytics.js';

const UNAVAILABLE = 'Unable to send your request right now. Please try again or contact us by email.';

export async function submitConsultationRequest(formData, requestId, send = fetch) {
  const { needId, ...fields } = formData;
  const need = site.needOptions.find((option) => option.id === needId)?.label ?? '';
  let response;
  try {
    response = await send(site.contactFormEndpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...fields, need, requestId }),
    });
  } catch {
    throw new Error(UNAVAILABLE);
  }

  if (response.status === 429) throw new Error('Too many requests. Wait a minute and try again.');
  const reply = await response.json().catch(() => null);
  if (!response.ok || reply?.received !== true) {
    const validationError = response.status === 400 && typeof reply?.error === 'string';
    throw new Error(validationError ? reply.error : UNAVAILABLE);
  }
  if (reply.recorded === true) trackConsultationRequest();
}
