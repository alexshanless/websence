import { site } from '../config/site';
import styles from './Testimonial.module.css';

// One real client quote, beside a consultation button. Renders nothing until
// site.testimonials has an entry; `index` picks which one, so pages can show
// different quotes once there are several.
function Testimonial({ index = 0 }) {
  const item = site.testimonials[index % (site.testimonials.length || 1)];
  if (!item) {
    return null;
  }

  return (
    <figure className={styles.testimonial}>
      <blockquote className={styles.quote}>
        <p>&ldquo;{item.quote}&rdquo;</p>
      </blockquote>
      <figcaption className={styles.who}>
        {item.name}, {item.business}
      </figcaption>
    </figure>
  );
}

export default Testimonial;
