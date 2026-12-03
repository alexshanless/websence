import { Link } from 'react-router-dom';
import { site } from '../config/site';
import Seo from './Seo';
import styles from './LegalPage.module.css';

const PrivacyPolicy = () => {
  return (
    <main id="main-content" tabIndex={-1} className={styles.legalPage}>
      <Seo
        title="Privacy Policy | Websence"
        description="How Websence collects, uses, and stores the information you send through the contact and consultation forms on this Tacoma website studio site."
        path="/privacy-policy"
      />
      <div className={styles.container}>
        <Link to="/" className={styles.backLink}>
          Back to home
        </Link>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.lastUpdated}>Last updated: {site.privacyUpdated}</p>

        <section className={styles.section}>
          <h2>1. Introduction</h2>
          <p>
            This site is run by {site.legalName} in {site.address.locality},{' '}
            {site.address.region}. This policy explains what we collect when you
            visit or send a message.
          </p>
        </section>

        <section className={styles.section}>
          <h2>2. Information we collect</h2>
          <p>If you use the consultation form, we collect:</p>
          <ul>
            <li>Name</li>
            <li>Business name</li>
            <li>Email</li>
            <li>Phone, if you include it</li>
            <li>What you tell us you need</li>
            <li>Your current website address, if you include it</li>
            <li>What you write about the business</li>
          </ul>
          <p>
            Netlify processes technical information needed to serve the site and
            limit abusive requests. Websence currently keeps Google Analytics disabled.
          </p>
        </section>

        <section className={styles.section}>
          <h2>3. How we use it</h2>
          <p>
            We use your submission to respond to your inquiry and review your current
            website if you share it.
          </p>
        </section>

        <section className={styles.section}>
          <h2>4. Sharing</h2>
          <p>
            We use Netlify Blobs to store consultation submissions and Resend to
            forward them to our business inbox. If either service is temporarily
            unavailable, the other may still receive your submission. Access is
            limited to people who handle inquiries and administer those services.
            We do not sell this information.
          </p>
        </section>

        <section className={styles.section}>
          <h2>5. Retention and deletion</h2>
          <p>
            We keep inquiry information while we handle your request and any related
            business or recordkeeping needs. You can contact us to ask about your
            information or request deletion.
          </p>
        </section>

        <section className={styles.section}>
          <h2>6. Contact</h2>
          <p>
            Questions: <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </section>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
