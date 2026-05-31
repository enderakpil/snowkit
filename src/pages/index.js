import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import styles from './index.module.css';

const breadcrumb = {
  parent: 'Documentation',
  current: 'Getting Started',
};

const hero = {
  title: 'Introduction to Snowkit Tech',
  description:
    "Build, deploy, and scale your arctic-ready infrastructure using the Snowkit Framework. The primitive building blocks for distributed systems in high-latency environments.",
};

function HomepageHeader() {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link className={styles.breadcrumbLink} to="/docs/intro">
            {breadcrumb.parent}
          </Link>
          <span className={styles.breadcrumbSeparator} aria-hidden="true">
            ›
          </span>
          <span className={styles.breadcrumbCurrent}>{breadcrumb.current}</span>
        </div>

        <div className={styles.heroCopy}>
          <Heading as="h1" className={clsx(styles.heroTitle, 'hero__title')}>
            {hero.title}
          </Heading>
          <p className={styles.heroDescription}>{hero.description}</p>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <main className={styles.page}>
        <HomepageHeader />
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
