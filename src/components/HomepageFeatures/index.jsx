import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    badge: 'HV',
    title: 'High-Velocity Engine',
    description:
      "Experience sub-millisecond latency for node communication across global regions. Snowkit's optimized protocol reduces overhead by 40%.",
    variant: 'primary',
    className: 'md:col-span-8',
  },
  {
    badge: 'SD',
    title: 'Secure by Default',
    description:
      'End-to-end encryption with zero-trust architecture baked into every node interaction.',
    variant: 'default',
    className: 'md:col-span-4',
  },
];

function Feature({badge, title, description, variant = 'default', className}) {
  const isPrimary = variant === 'primary';

  return (
    <article
      className={clsx(
        styles.card,
        isPrimary ? styles.cardPrimary : styles.cardDefault,
        className,
      )}>
      <div className={clsx(styles.badge, isPrimary ? styles.badgePrimary : styles.badgeDefault)}>
        {badge}
      </div>
      <Heading as="h3" className={clsx(styles.title, isPrimary ? styles.titlePrimary : styles.titleDefault)}>
        {title}
      </Heading>
      <p className={clsx(styles.description, isPrimary ? styles.descriptionPrimary : styles.descriptionDefault)}>
        {description}
      </p>
    </article>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.grid}>
          {FeatureList.map((props) => (
            <Feature key={props.title} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
