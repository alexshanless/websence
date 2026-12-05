import {
  sectors,
  workFeatured,
  archiveProjects,
  getProjectMedia,
} from '../data/projects';
import ProjectImage from '../components/ProjectImage';
import QuoteActions from '../components/QuoteActions';
import Seo from '../components/Seo';
import page from '../components/Page.module.css';
import styles from './Work.module.css';

// Clients we still look after lead the page: the relationship is the
// product now, so it is what the page shows first. A project gains a
// `relationship` line only once Alex has confirmed it (see projects.js).
const ordered = [...workFeatured].sort(
  (a, b) => Boolean(b.relationship) - Boolean(a.relationship)
);
const hasOngoing = ordered.some((project) => project.relationship);

function WorkPage() {
  return (
    <>
      <Seo
        title="Our Work | Websites by Websence, Tacoma WA"
        description="Websites built by Websence in Tacoma for local businesses, including a sauna studio, a restaurant, a guide service, a freight carrier, and a solar company."
        path="/work"
      />
      <main id="main-content" tabIndex={-1} className={`${page.page} ${page.light}`}>
        <div className={page.container}>
          <span className={page.kicker}>Our Work</span>
          <h1 className={page.headline}>Websites we have built</h1>
          <p className={page.lede}>
            Real sites for real businesses, every one custom.
            {hasOngoing
              ? ' Where we still look after a site, it says what we do for it.'
              : ''}
          </p>

          {/* Every sector here comes from a real client's `sector` field. On
              this page rather than the home page: it is supporting detail for
              someone already exploring the work. */}
          <section className={styles.sectors} aria-labelledby="sectors-heading">
            <h2 id="sectors-heading" className={styles.sectorsHeading}>
              Industries we have built for
            </h2>
            <ul className={styles.sectorList}>
              {sectors.map((sector) => (
                <li key={sector} className={styles.sector}>
                  {sector}
                </li>
              ))}
            </ul>
          </section>

          <div className={styles.grid}>
            {ordered.map((project, index) => {
              const media = (
                <>
                  <div className={styles.imageWrapper}>
                    <ProjectImage
                      src={getProjectMedia(project)}
                      alt={`Website preview for ${project.name}`}
                      className={styles.image}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : undefined}
                      sizes="(max-width: 700px) calc(100vw - 48px), (max-width: 1200px) 48vw, 560px"
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <span className={styles.index}>
                      {String(index + 1).padStart(2, '0')}
                      {project.place ? ` · ${project.place}` : ''}
                    </span>
                    <h2 className={styles.name}>{project.name}</h2>
                    {project.outcome ? (
                      <p className={styles.outcome}>{project.outcome}</p>
                    ) : null}
                    {project.result ? (
                      <p className={styles.result}>{project.result}</p>
                    ) : null}
                    {project.relationship ? (
                      <p className={styles.relationship}>
                        {project.relationship}
                      </p>
                    ) : null}
                  </div>
                </>
              );

              if (!project.link) {
                return (
                  <article key={project.id} className={styles.card}>
                    {media}
                  </article>
                );
              }

              return (
                <a
                  key={project.id}
                  href={project.link}
                  className={styles.card}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {media}
                  <span className={styles.visit} aria-hidden="true">
                    Visit site &rarr;
                  </span>
                </a>
              );
            })}
          </div>

          {/* Name and industry only. No screenshots, no descriptions, no
              logos, and nothing is linked until the URLs are confirmed. */}
          <section className={styles.archive} aria-labelledby="archive-heading">
            <div className={styles.archiveHead}>
              <h2 id="archive-heading" className={styles.archiveHeading}>
                Also built
              </h2>
              <p className={styles.archiveNote}>Name and industry</p>
            </div>
            <ul className={styles.archiveList}>
              {archiveProjects.map((project) => (
                <li key={project.id} className={styles.archiveItem}>
                  <span className={styles.archiveName}>{project.name}</span>
                  <span className={styles.archiveIndustry}>
                    {project.industry}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <div className={page.ctaBand}>
            <div>
              <h2 className={page.ctaBandTitle}>
                Want a website someone looks after?
              </h2>
              <p className={page.priceNote}>
                Tell us about the business and what the website needs to do.
              </p>
            </div>
            <QuoteActions />
          </div>
        </div>
      </main>
    </>
  );
}

export default WorkPage;
