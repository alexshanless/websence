import { useState } from 'react';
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

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  // No <form> element, per the standing convention, so submission and
  // validation are both explicit handlers.
  const handleSubmit = async () => {
    // Silently succeed for bots: telling them why they failed helps them.
    if (formData.companyWebsite) {
      setFormData(initialFormData);
      setStatus('success');
      return;
    }

    if (!formData.name.trim() || !formData.email.trim()) {
      setStatus('error');
      setErrorMessage('Add your name and email so we can reply.');
      return;
    }

    // A <form> would have done this with type="email". Deliberately loose:
    // enough to catch a typo, not so strict it rejects a valid address.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      setStatus('error');
      setErrorMessage('That email does not look right. Check it and try again.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      await submitConsultationRequest(formData);
      setFormData(initialFormData);
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to send your request right now.'
      );
    }
  };

  // Enter submits from any single line field, which a <form> would have done
  // natively. Textareas keep Enter for line breaks.
  const handleKeyDown = (event) => {
    if (event.key !== 'Enter' || event.target.tagName === 'TEXTAREA') {
      return;
    }
    event.preventDefault();
    handleSubmit();
  };

  return (
    <div className={styles.consult}>
      <div className={styles.fields} onKeyDown={handleKeyDown}>
        <div className={styles.row}>
          <label className={styles.field}>
            <span className={styles.label}>Name</span>
            <input
              type="text"
              name="name"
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
            value={formData.message}
            onChange={handleChange}
            className={`${styles.input} ${styles.textarea}`}
            rows="5"
          />
        </label>
      </div>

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
          type="button"
          className={styles.submit}
          onClick={handleSubmit}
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
    </div>
  );
}

export default ConsultationForm;
