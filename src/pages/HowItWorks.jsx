import { site } from '../config/site';
import QuoteActions from '../components/QuoteActions';
import Seo from '../components/Seo';
import Steps from '../components/Steps';
import page from '../components/Page.module.css';
import styles from './HowItWorks.module.css';

// The six ongoing services in the middle of the flow, by the short names
// Alex's own diagram uses. They summarise the service groups in
// src/config/site.js; change one and check the other.
const agreementServices = [
  'Hosting',
  'Maintenance',
  'Content updates',
  'SEO',
  'Analytics',
  'Automation',
];

// The model, top to bottom. Real text in real elements, not an image, so a
// crawler reads it the same way a visitor does.
function Flow() {
  return (
    <ol className={styles.flow} aria-label="How working with Websence works">
      <li className={styles.start}>
        <span className={styles.nodeTitle}>Your business</span>
        <span className={styles.nodeBody}>With a new or an existing website</span>
      </li>
      <li className={styles.node}>
        <span className={styles.nodeTitle}>Consultation and assessment</span>
        <span className={styles.nodeBody}>
          Understanding what the business actually needs
        </span>
      </li>
      <li className={styles.node}>
        <span className={styles.nodeTitle}>An affordable start</span>
        <span className={styles.nodeBody}>
          A new website, or improvements to the one you have
        </span>
      </li>
      <li className={styles.node}>
        <span className={styles.nodeTitle}>A monthly agreement built for you</span>
        <ul className={styles.services}>
          {agreementServices.map((name) => (
            <li key={name} className={styles.service}>
              {name}
            </li>
          ))}
        </ul>
      </li>
      <li className={styles.end}>
        <span className={styles.nodeTitle}>A long-term partner</span>
        <span className={styles.nodeBody}>
          Support that keeps going as the business grows
        </span>
      </li>
    </ol>
  );
}

function HowItWorksPage() {
  return (
    <>
      <Seo
        title="How It Works | Websence, Tacoma Website Partner"
        description="How working with Websence works: a consultation, an assessment of your website, a personalized proposal, and a monthly agreement built around what your Tacoma business needs."
        path="/how-it-works"
      />
      <main id="main-content" tabIndex={-1} className={`${page.page} ${page.light}`}>
        <div className={page.container}>
          <span className={page.kicker}>How It Works</span>
          <h1 className={page.headline}>How working with us works</h1>
          <p className={page.lede}>
            It starts with a conversation, not a package. We learn what the
            business needs, build or improve the website, and then keep looking
            after it.
          </p>

          <Flow />

          <section className={page.section} aria-labelledby="steps-heading">
            <h2 id="steps-heading" className={page.sectionTitle}>
              Step by step
            </h2>
            <Steps items={site.process} className={styles.steps} />
          </section>

          <section className={page.section} aria-labelledby="terms-heading">
            <h2 id="terms-heading" className={page.sectionTitle}>
              The monthly agreement
            </h2>
            <ul className={page.list}>
              {site.agreement.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li>{site.noLockIn}</li>
            </ul>
          </section>

          <div className={page.ctaBand}>
            <div>
              <h2 className={page.ctaBandTitle}>Start with a conversation</h2>
              <p className={page.priceNote}>
                Nothing is committed until you have seen a proposal and agreed
                to it.
              </p>
            </div>
            <QuoteActions />
          </div>
        </div>
      </main>
    </>
  );
}

export default HowItWorksPage;
