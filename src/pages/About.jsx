import { Link } from 'react-router-dom';
import { contactPerson, serviceAreaSentence, site } from '../config/site';
import QuoteActions from '../components/QuoteActions';
import Seo from '../components/Seo';
import Team from '../components/Team';
import page from '../components/Page.module.css';

// Alex's brand principles, each written as what it means for a client. Plain
// statements of how the studio works, not claims about results.
const principles = [
  {
    title: 'Affordable to start',
    body: 'Getting a good website should not take a large bill up front.',
  },
  {
    title: 'Built around you',
    body: 'Services are chosen for the business, so you do not pay for ones you do not use.',
  },
  {
    title: 'Clear from the start',
    body: 'You see the scope, the price, and what is included in writing before anything is agreed.',
  },
  {
    title: 'One person to call',
    body: `${contactPerson.name.split(' ')[0]} is your contact from the first conversation onward.`,
  },
  {
    title: 'Still here after launch',
    body: 'Most of the work happens after the site goes live, keeping it current, secure, and found.',
  },
  {
    title: 'Local',
    body: `Based in ${site.address.locality}, working with businesses in ${serviceAreaSentence}.`,
  },
];

function AboutPage() {
  return (
    <>
      <Seo
        title="About Websence | Website Partner in Tacoma, WA"
        description={`Websence is a Tacoma website studio that builds, hosts, and looks after websites for local businesses. Sites built for ${site.clientCount} businesses.`}
        path="/about"
      />
      <main id="main-content" tabIndex={-1} className={`${page.page} ${page.light}`}>
        <div className={page.container}>
          <span className={page.kicker}>About</span>
          <h1 className={page.headline}>A website partner in Tacoma</h1>
          <p className={page.lede}>
            {site.legalName} builds websites for local businesses and then
            looks after them, so the people running those businesses can get on
            with it. We have built sites for {site.clientCount} businesses, from
            here in Tacoma to the UK and Australia.{' '}
            <Link to="/work" className={page.inlineLink}>
              See the work
            </Link>
          </p>

          <section className={page.section} aria-labelledby="how-heading">
            <h2 id="how-heading" className={page.sectionTitle}>
              How we work
            </h2>
            <ul className={page.numGrid}>
              {principles.map((item, index) => (
                <li key={item.title} className={page.numItem}>
                  <span className={page.numNum}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className={page.numTitle}>{item.title}</h3>
                  <p className={page.numBody}>{item.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={page.section} aria-labelledby="team-heading">
            <h2 id="team-heading" className={page.sectionTitle}>
              Who you will work with
            </h2>
            <Team />
          </section>

          <div className={page.ctaBand}>
            <div>
              <h2 className={page.ctaBandTitle}>Tell us about the business</h2>
            </div>
            <QuoteActions />
          </div>
        </div>
      </main>
    </>
  );
}

export default AboutPage;
