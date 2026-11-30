import { Link, useLocation } from 'react-router-dom';
import { contactPerson, site } from '../config/site';
import CtaButton from './CtaButton';
import PhoneLink from './PhoneLink';
import styles from './QuoteActions.module.css';

const firstName = contactPerson.name.split(' ')[0];

// Proof at the moment of the click, from facts that are already true: who
// answers, how many businesses we have built for, and the work itself. No
// reviews, ratings, or quotes here: those render only from real ones (see
// site.testimonials and the Testimonial component).
function ProofLine({ onDark }) {
  const { pathname } = useLocation();

  return (
    <p className={`${styles.proof} ${onDark ? styles.proofOnDark : ''}`}>
      {contactPerson.photo ? (
        <img
          src={contactPerson.photo}
          alt=""
          className={styles.avatar}
          width={contactPerson.photoWidth}
          height={contactPerson.photoHeight}
          loading="lazy"
          decoding="async"
        />
      ) : null}
      <span>
        You&rsquo;ll talk to {firstName} directly
        <span aria-hidden="true"> · </span>
        Sites built for {site.clientCount} businesses
        {/* No link to the page you are already on. */}
        {pathname.replace(/\/$/, '') === '/work' ? null : (
          <>
            <span aria-hidden="true"> · </span>
            <Link to="/work" className={styles.proofLink}>
              See the work
            </Link>
          </>
        )}
      </span>
    </p>
  );
}

// Consultation stays the primary action, the call sits beside it, and the
// proof line sits under both. `tone` is the background it sits on; `proof`
// is off only where the same line is already in view.
function QuoteActions({ tone = 'onLight', proof = true, children }) {
  const onDark = tone === 'onDark';

  return (
    <div className={styles.actions}>
      <div className={styles.row}>
        <CtaButton to="/contact" variant={onDark ? 'light' : 'dark'}>
          {site.ctaLabel}
        </CtaButton>
        <PhoneLink
          className={onDark ? styles.linkOnDark : styles.linkOnLight}
          prefix="Call"
        />
        {children}
      </div>
      {proof ? <ProofLine onDark={onDark} /> : null}
    </div>
  );
}

export default QuoteActions;
