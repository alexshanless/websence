import { useRef, useState } from 'react';
import { fieldLimits, isConsultationEmail } from '../config/consultation';
import { contactPerson, site } from '../config/site';
import { submitConsultationRequest } from '../lib/submitContactForm';
import styles from './ConsultationForm.module.css';

const initialFormData = {
  name: '',
  businessName: '',
  email: '',
  phone: '',
  needId: '',
  currentWebsite: '',
  message: '',
  // Honeypot. Must stay empty; anything here means a bot filled it.
  companyWebsite: '',
};

// Starts a conversation rather than selling a package: no package picker, no
// estimate. The current-site field feeds the assessment step of the process.
function ConsultationForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const requestId = useRef(null);
  const submitting = useRef(false);

  const handleChange = (event) => {
    requestId.current = null;
    setFormData((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const invalid = !formData.name.trim() ? 'name'
      : !isConsultationEmail(formData.email.trim()) ? 'email'
      : null;
    if (invalid) {
      setStatus('error');
      setErrorMessage(!formData.name.trim() || !formData.email.trim()
        ? 'Add your name and email so we can reply.'
        : 'That email does not look right. Check it and try again.');
      form.elements[invalid].focus();
      return;
    }

    submitting.current = true;
    setStatus('submitting');
    setErrorMessage('');

    try {
      requestId.current ??= crypto.randomUUID();
      await submitConsultationRequest(formData, requestId.current);
      requestId.current = null;
      setFormData(initialFormData);
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(error.message);
    } finally {
      submitting.current = false;
    }
  };

  return (
    <form
      className={styles.consult}
      method="post"
      action={site.contactFormEndpoint}
      noValidate
      onSubmit={handleSubmit}
      aria-busy={status === 'submitting'}
    >
      <fieldset className={styles.fields} disabled={status === 'submitting'} aria-label="Consultation details">
        <div className={styles.row}>
          <label className={styles.field}>
            <span className={styles.label}>Name</span>
            <input
              type="text"
              name="name"
              maxLength={fieldLimits.name}
              required
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
              autoComplete="name"
            />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>Business name</span>
            <input
              type="text"
              name="businessName"
              maxLength={fieldLimits.businessName}
              value={formData.businessName}
              onChange={handleChange}
              className={styles.input}
              autoComplete="organization"
            />
          </label>
        </div>

        <div className={styles.row}>
          <label className={styles.field}>
            <span className={styles.label}>Email</span>
            <input
              type="email"
              name="email"
              maxLength={fieldLimits.email}
              required
              value={formData.email}
              onChange={handleChange}
              className={styles.input}
              autoComplete="email"
            />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>
              Phone <span className={styles.optional}>optional</span>
            </span>
            <input
              type="tel"
              name="phone"
              maxLength={fieldLimits.phone}
              value={formData.phone}
              onChange={handleChange}
              className={styles.input}
              autoComplete="tel"
            />
          </label>
        </div>

        <fieldset className={styles.group}>
          <legend className={styles.label}>What do you need</legend>
          <div className={styles.choices}>
            {site.needOptions.map((option) => (
              <label key={option.id} className={styles.choice}>
                <input
                  type="radio"
                  name="needId"
                  value={option.id}
                  checked={formData.needId === option.id}
                  onChange={handleChange}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={styles.field}>
          <span className={styles.label}>
            Current website <span className={styles.optional}>optional</span>
          </span>
          <input
            type="url"
            name="currentWebsite"
            maxLength={fieldLimits.currentWebsite}
            value={formData.currentWebsite}
            onChange={handleChange}
            className={styles.input}
            autoComplete="url"
            placeholder="yourbusiness.com"
          />
        </label>

        {/* Honeypot. Hidden from sight and from assistive tech, and skipped
            by the tab order, so only an automated filler ever reaches it. */}
        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor="company-website">Company website</label>
          <input
            id="company-website"
            type="text"
            name="companyWebsite"
            maxLength={fieldLimits.companyWebsite}
            value={formData.companyWebsite}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <label className={styles.field}>
          <span className={styles.label}>Tell us about the business</span>
          <textarea
            name="message"
            maxLength={fieldLimits.message}
            value={formData.message}
            onChange={handleChange}
            className={`${styles.input} ${styles.textarea}`}
            rows="5"
          />
        </label>
      </fieldset>

      <div className={styles.side}>
        <div className={styles.note}>
          <p className={styles.noteLabel}>What happens next</p>
          <p className={styles.noteBody}>
            {contactPerson.name.split(' ')[0]} reads every request and gets back
            to you to set up a first conversation. Nothing is committed by
            sending this.
          </p>
        </div>

        <button
          type="submit"
          className={styles.submit}
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? 'Sending...' : site.ctaLabel}
        </button>

        {status === 'success' && (
          <p className={styles.success} role="status">
            Thanks. We will be in touch.
          </p>
        )}
        {status === 'error' && (
          <p className={styles.error} role="alert">
            {errorMessage}
          </p>
        )}
      </div>
    </form>
  );
}

export default ConsultationForm;
