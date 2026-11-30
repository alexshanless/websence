import { site } from '../config/site';
import QuoteActions from './QuoteActions';
import styles from './Hero.module.css';

function Hero({ isSticky }) {
  const containerClasses = `
    ${styles.heroContainer}
    ${isSticky ? styles.heroSticky : styles.heroNotSticky}
  `;

  return (
    <section id="hero" className={containerClasses} aria-label={site.name}>
      {/* Fills the space above the offer, so the lockup sits centred in what
          is left rather than in the whole screen. */}
      <div className={styles.lockupArea}>
        <div className={styles.contentWrapper}>
          <span className={`${styles.annotation} ${styles.annotationAbove}`}>
            this is
          </span>
          <p className={styles.mainHeadline}>{site.name}.</p>
          <span className={`${styles.annotation} ${styles.annotationBelow}`}>
            your website <br />
            partner
          </span>
        </div>
      </div>

      {/* The offer, in the same screen as the name. In normal flow, so a
          short window pushes the hero taller instead of overlapping the two. */}
      <div className={styles.offer}>
        {/* The promise first, then the supporting line, deliberately
            quieter: affordability backs the offer, it does not lead it. */}
        <div className={styles.offerText}>
          <p className={styles.offerLine}>
            Run your business. We&rsquo;ll take care of your website.
          </p>
          <p className={styles.offerSupport}>
            Affordable to start. Flexible monthly support tailored to your
            business.
          </p>
        </div>
        <QuoteActions />
      </div>
    </section>
  );
}

export default Hero;
