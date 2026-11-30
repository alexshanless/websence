import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contactPerson, serviceAreaSentence, site } from '../config/site';
import { proofNames } from '../data/projects';
import { localBusinessSchema } from '../lib/schema';
import ClientMarquee from '../components/ClientMarquee';
import Hero from '../components/Hero';
import QuoteActions from '../components/QuoteActions';
import Seo from '../components/Seo';
import Team from '../components/Team';
import Works from '../components/Works';
import page from '../components/Page.module.css';
import styles from './Home.module.css';

const firstName = contactPerson.name.split(' ')[0];

// The partnership, in four lines: an affordable way in, a monthly agreement
// built around the business, the work handled, one person throughout.
const outcomes = [
  {
    id: '01',
    title: 'An affordable start',
    body: 'A new website, or the one you have made better, without a large bill up front.',
  },
  {
    id: '02',
    title: 'Built around what you use',
    body: 'A monthly agreement that covers the services the business actually needs, and changes as it grows.',
  },
  {
    id: '03',
    title: 'Handled for you',
    body: 'Hosting, updates, fixes, and search visibility, taken care of. You send the request, and it gets done.',
  },
  {
    id: '04',
    title: 'One person who knows your site',
    body: `${firstName} is your contact from the first call onward. No handoffs to someone new.`,
  },
];

// Every line here is a standing term from src/config/site.js, true for every
// client. No reviews, ratings, or client quotes until there are real ones.
const trustPoints = [
  {
    title: 'Your name on it',
    body: site.noLockIn,
  },
  {
    title: 'Nothing to learn',
    body: site.editing,
  },
];

function HomePage() {
  const [isHeroSticky, setIsHeroSticky] = useState(true);
  const worksEndRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroSticky(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0,
      }
    );

    const currentRef = worksEndRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <Seo
        title="Web Design Tacoma for Small Businesses | Websence"
        description="Run your business. We take care of your website. Website design, hosting, and ongoing management for Tacoma businesses, built around what you actually need."
        path="/"
        schema={localBusinessSchema()}
      />
      <main>
        {/* Bounds the sticky hero: it releases at the end of this block,
            not at the end of the page. */}
        <div className={styles.stickyRegion}>
          <Hero isSticky={isHeroSticky} />
          <section className={styles.intro} aria-labelledby="home-heading">
            <div className={styles.introInner}>
              <div className={styles.introGrid}>
                <h1 id="home-heading" className={styles.introHeadline}>
                  Website design for Tacoma businesses
                </h1>
                <div className={styles.introSide}>
                  <p className={styles.introBody}>
                    New websites, and better versions of the ones you have,
                    looked after month to month. Built in Tacoma by people who
                    answer the phone.
                  </p>
                  <QuoteActions />
                </div>
              </div>

            </div>
          </section>
          <section className={styles.proof} aria-label="Recent clients">
            <div className={styles.proofInner}>
              <div className={styles.proofHead}>
                <p className={styles.proofLabel}>Recent work</p>
                <Link to="/work" className={styles.proofLink}>
                  See the work
                </Link>
              </div>
              <ClientMarquee />
              {/* The marquee is decorative, so the names still exist as text. */}
              <p className={styles.visuallyHidden}>{proofNames.join(', ')}</p>
            </div>
          </section>

          <Works />
          <div
            ref={worksEndRef}
            style={{ height: '1px', pointerEvents: 'none' }}
          ></div>

        </div>

      {/* The pitch comes before the team: what the partnership is, then who
          you would be working with. */}
      <section className={styles.pitch}>
        <div className={styles.pitchInner}>
          <div className={styles.pitchHead}>
            <p className={styles.kicker}>Tacoma, WA</p>
            <h2 className={styles.pitchHeadline}>
              A website partner, not a one-off project.
            </h2>
            <p className={styles.pitchBody}>
              Most local websites are built once and left alone. Then the
              hours change, the photos go stale, something breaks, and nobody
              is quite sure who to call. That is the part we take on.
            </p>
          </div>

          <ul className={styles.outcomeGrid}>
            {outcomes.map((item) => (
              <li key={item.id} className={styles.outcome}>
                <span className={styles.outcomeNum}>{item.id}</span>
                <h3 className={styles.outcomeTitle}>{item.title}</h3>
                <p className={styles.outcomeBody}>{item.body}</p>
              </li>
            ))}
          </ul>

          <div className={styles.closer}>
            <div>
              <p className={styles.priceNote}>
                No templates, and no packages to squeeze into. Every proposal
                is built around what the business actually needs.
              </p>
            </div>
            <QuoteActions tone="onDark">
              <Link to="/work" className={styles.secondaryLink}>
                See work
              </Link>
            </QuoteActions>
          </div>
        </div>
      </section>

      <section className={styles.studio} aria-labelledby="studio-heading">
        <div className={styles.studioInner}>
          <h2 id="studio-heading" className={styles.studioHeading}>
            The whole company is on this page
          </h2>
          <p className={styles.studioLead}>
            You deal with {firstName} directly, from the first conversation
            through every month after launch. No handoffs, no account manager
            you have never met.
          </p>
          <Team />

          {/* Trust, stated as facts that are true today. No reviews, ratings,
              or client quotes until there are real ones to show. */}
          <section className={styles.trust} aria-labelledby="trust-heading">
            <h2 id="trust-heading" className={styles.trustHeading}>
              What you can count on
            </h2>
            <dl className={styles.trustGrid}>
              {trustPoints.map((point) => (
                <div key={point.title} className={styles.trustItem}>
                  <dt className={styles.trustTitle}>{point.title}</dt>
                  <dd className={styles.trustBody}>{point.body}</dd>
                </div>
              ))}
              <div className={styles.trustItem}>
                <dt className={styles.trustTitle}>Based in Tacoma</dt>
                <dd className={styles.trustBody}>
                  Serving {serviceAreaSentence}.{' '}
                  <a
                    href={site.googleBusinessProfile}
                    className={styles.trustLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Websence on Google
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          {/* With the team last, the page still ends on a way to start. */}
          <div className={page.ctaBand}>
            <div>
              <h2 className={page.ctaBandTitle}>
                Tell us about the business
              </h2>
              {/* Local first, then the reach. Both ends are on the work page. */}
              <p className={page.priceNote}>
                Sites built for {site.clientCount} businesses, from Tacoma and
                Seattle to the UK and Australia.{' '}
                <Link to="/work" className={page.inlineLink}>
                  See the work
                </Link>
              </p>
            </div>
            <QuoteActions />
          </div>
        </div>
      </section>
      </main>
    </>
  );
}

export default HomePage;
