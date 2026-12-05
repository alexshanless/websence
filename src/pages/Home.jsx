import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contactPerson, serviceAreaSentence, site } from '../config/site';
import { proofNames, resultProjects } from '../data/projects';
import ClientMarquee from '../components/ClientMarquee';
import Hero from '../components/Hero';
import QuoteActions from '../components/QuoteActions';
import Seo from '../components/Seo';
import Team from '../components/Team';
import Testimonial from '../components/Testimonial';
import Works from '../components/Works';
import page from '../components/Page.module.css';
import styles from './Home.module.css';

const firstName = contactPerson.name.split(' ')[0];

// Two ways of having a website: a one-off project, and the partnership.
// The left column describes how a project-based engagement is structured,
// not how anyone does it badly: no implied overcharging, neglect, or
// lock-in. The right column is only ever a standing term from site.js.
const comparison = [
  ['One larger payment up front', 'An affordable start, then a monthly agreement'],
  ['Scope agreed once, at the start', 'Services adjusted as the business grows'],
  ['Upkeep handled separately after launch', 'Hosting, updates, and fixes handled for you'],
  ['The engagement ends at launch', `${firstName} stays your contact after launch`],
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
        title="Tacoma Web Design for Small Businesses | Websence"
        description="Run your business. We take care of your website. Website design, hosting, and ongoing management for Tacoma businesses, built around what you actually need."
        path="/"
      />
      <main id="main-content" tabIndex={-1}>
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
                    answer the phone. Explore our{' '}
                    <Link to="/services#management" reloadDocument>
                      ongoing website management
                    </Link>.
                  </p>
                  {/* The hero's button, just above, already carries the
                      proof line. */}
                  <QuoteActions proof={false} />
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
            className={styles.worksEnd}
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
              Getting a website online is one thing. Keeping it updated,
              running smoothly, and useful for your business is another.
            </p>
            <p className={styles.pitchBody}>
              That&rsquo;s where we come in. We build your website, take care
              of the technical side, and stay involved as your business grows.
            </p>
          </div>

          {/* A real table, so the comparison reads as paired facts to a
              crawler as well as to a visitor. */}
          <table className={styles.compare}>
            <caption className={styles.visuallyHidden}>
              A one-off website project, compared with an ongoing partnership
              with {site.legalName}
            </caption>
            <thead>
              <tr>
                <th scope="col" className={styles.compareHeadOld}>
                  A one-off project
                </th>
                <th scope="col" className={styles.compareHeadNew}>
                  An ongoing partnership
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([before, after]) => (
                <tr key={before}>
                  <td className={styles.compareOld}>{before}</td>
                  <td className={styles.compareNew}>{after}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles.closer}>
            <div>
              <p className={styles.priceNote}>
                No templates, and no packages to squeeze into. Every proposal
                is built around what the business actually needs.
              </p>
            </div>
            {/* The proof line under the button links to the work, so the
                row needs no separate "See work" link. */}
            <QuoteActions tone="onDark" />
          </div>
        </div>
      </section>

      {/* Results and the guarantee. Both render only once Alex has supplied
          real figures and terms, and the whole section with them, so an
          empty band never reaches the page. */}
      {resultProjects.length || site.guarantee ? (
        <section className={styles.clients} aria-label="Results">
          <div className={styles.clientsInner}>
            {resultProjects.length ? (
              <ul className={styles.results}>
                {resultProjects.map((project) => (
                  <li key={project.id} className={styles.result}>
                    <span className={styles.resultFigure}>{project.result}</span>
                    <span className={styles.resultClient}>
                      {project.name}, {project.industry}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}

            {site.guarantee ? (
              <p className={styles.guarantee}>{site.guarantee}</p>
            ) : null}
          </div>
        </section>
      ) : null}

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
              <Testimonial index={1} />
            </div>
            {/* The line beside it already gives the count and the work, and
                the team above names Alex, so no proof line here. */}
            <QuoteActions proof={false} />
          </div>
        </div>
      </section>
      </main>
    </>
  );
}

export default HomePage;
