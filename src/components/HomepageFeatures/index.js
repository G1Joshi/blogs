import clsx from 'clsx';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Git',
    Svg: require('@site/static/img/git.svg').default,
    description: (
      <>
        Git is a distributed version control system. It is designed to handle
        everything from small to very large projects with speed and efficiency.
      </>
    ),
    link: 'git',
  },
];

function Feature({Svg, title, description, link}) {
  return (
    <div className={clsx('col col--4 margin-bottom--lg', styles.featureCard)}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
      <div className={clsx('text--center', styles.featureCta)}>
        <Link className="button button--primary button--lg" to={link}>
          Read More
        </Link>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={clsx('row', styles.featuresRow)}>
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
