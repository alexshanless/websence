import { site } from '../config/site';
import Faq from '../components/Faq';
import QuoteActions from '../components/QuoteActions';
import Seo from '../components/Seo';
import Testimonial from '../components/Testimonial';
import { faqSchema } from '../lib/schema';
import page from '../components/Page.module.css';
import styles from './Services.module.css';

function ServicesPage() {
  return (
    <>
      <Seo
        title="Website Design and Management for Tacoma Businesses | Websence"
        description="Website design, hosting, maintenance, local SEO, and ongoing management for Tacoma businesses. A monthly agreement built around what you actually need."
        path="/services"
        // Every question in this schema is rendered below by <Faq />, which is
        // the condition for marking it up at all.
        schema={faqSchema()}
      />
      <main id="main-content" tabIndex={-1} className={styles.services}>
        <section className={`${page.page} ${page.light} ${styles.intro}`}>
          <div className={page.container}>
            <span className={page.kicker}>Services</span>
            <h1 className={page.headline}>
              Website design and management for Tacoma businesses
            </h1>
            <p className={page.lede}>
              A new website, a better version of the one you have, and someone
              to look after it afterwards. You choose what you need. There is
              no package to fit into.
            </p>
          </div>
        </section>

        {/* Dark band. The six groups are listed as plain text, not as tiers:
            nothing here is a product to select, and nothing has a price. */}
        <section className={styles.band} aria-labelledby="services-heading">
          <div className={styles.bandInner}>
            <p className={styles.kicker}>Tacoma, WA</p>
            <h2 id="services-heading" className={styles.bandHeading}>
              What we do
            </h2>
            <ul className={styles.groupGrid}>
              {site.services.map((group) => (
                <li key={group.id} className={styles.group}>
                  <h3 className={styles.groupName}>{group.name}</h3>
                  <p className={styles.groupSummary}>{group.summary}</p>
                  <ul className={styles.groupItems}>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className={`${page.page} ${page.light} ${styles.agreement}`}
          aria-labelledby="agreement-heading"
        >
          <div className={page.container}>
            <h2 id="agreement-heading" className={page.sectionTitle}>
              How the monthly agreement works
            </h2>
            <ul className={styles.terms}>
              {site.agreement.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li>{site.noLockIn}</li>
            </ul>
          </div>
        </section>

        <Faq />

        <section className={`${page.page} ${page.light} ${styles.closing}`}>
          <div className={page.container}>
            <div className={page.ctaBand}>
              <div>
                <h2 className={page.ctaBandTitle}>
                  Tell us what the website needs to do
                </h2>
                <Testimonial index={0} />
              </div>
              <QuoteActions />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default ServicesPage;
