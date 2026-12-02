export const canonicalOrigin = 'https://websencestudio.com';
export const consultationPath = '/api/consultation';

export const needOptions = [
  { id: 'new-site', label: 'A new website' },
  { id: 'improve', label: 'Improve my current website' },
  { id: 'ongoing', label: 'Ongoing help with my website' },
  { id: 'not-sure', label: 'Not sure yet' },
];

export const fieldLimits = {
  name: 100,
  businessName: 160,
  email: 254,
  phone: 40,
  need: 80,
  currentWebsite: 500,
  message: 2000,
  companyWebsite: 500,
};

// Accept common mailbox syntax with a public domain, including subaddressing.
export function isConsultationEmail(email) {
  const parts = email.split('@');
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  return local.length <= 64
    && /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i.test(local)
    && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(domain);
}
