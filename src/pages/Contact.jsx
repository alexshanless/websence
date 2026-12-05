import { contactPerson, site } from '../config/site';
import ConsultationForm from '../components/ConsultationForm';
import PhoneLink from '../components/PhoneLink';
import Seo from '../components/Seo';
import Steps from '../components/Steps';
import Testimonial from '../components/Testimonial';
import page from '../components/Page.module.css';
import styles from '../components/Contact.module.css';

// The first three steps of the process: everything that happens before
// anything is agreed. The full seven are on /how-it-works.
const steps = site.process.slice(0, 3);

function ContactPage() {
  return (
    <>
      <Seo
        title="Request a Website Consultation | Websence Tacoma"
        description="Talk with Websence about a new website, a redesign, or ongoing website support for your Tacoma-area business. Request a consultation online or call us."
        path="/contact"
      />
      <main id="main-content" tabIndex={-1} className={styles.contactPage}>
        <section className={`${page.page} ${page.light} ${styles.intro}`}>
          <div className={page.container}>
            <span className={page.kicker}>Contact</span>
            <div className={styles.introGrid}>
              <h1 className={page.headline}>Contact Websence in Tacoma</h1>
              <div className={styles.introSide}>
                <p className={styles.lede}>
                  Tell us about the business and what you need from your
                  website, whether that is a new site, fixing the one you have,
                  or someone to look after it. You will talk to{' '}
                  {contactPerson.name.split(' ')[0]}, not a sales team.
                </p>
                <Testimonial index={2} />
              </div>
            </div>

            {/* The two ways to reach a person, above the form, because a
                local buyer often wants to call rather than type. */}
            <dl className={styles.direct}>
              <div className={styles.directCell}>
                <dt className={styles.directLabel}>Call</dt>
                <dd className={styles.directValue}>
                  <PhoneLink className={styles.directLink} />
                </dd>
              </div>
              <div className={styles.directCell}>
                <dt className={styles.directLabel}>Email</dt>
                <dd className={styles.directValue}>
                  <a href={`mailto:${site.email}`} className={styles.directLink}>
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>

            <section className={styles.stepsSection}>
              <h2 className={styles.stepsTitle}>How it goes</h2>
              <Steps items={steps} />
            </section>
          </div>
        </section>

        <section
          className={styles.quoteSection}
          aria-labelledby="quote-heading"
        >
          <div className={styles.quoteInner}>
            <h2 id="quote-heading" className={styles.quoteHeading}>
              {site.ctaLabel}
            </h2>
            <p className={styles.quoteLede}>
              A few details are enough to start. There is no package to pick:
              every proposal is built around the business.
            </p>
            <ConsultationForm />
          </div>
        </section>
      </main>
    </>
  );
}

export default ContactPage;
