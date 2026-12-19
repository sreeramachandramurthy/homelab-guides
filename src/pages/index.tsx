import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

import OperatingSystemIcon from '/img/operating-system.png';
import ToolsIcon from '/img/tools.png';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link 
            className={`button button--secondary button--lg ${styles.link}`} 
            to="/docs/category/operating-system"
          >
            <img src={OperatingSystemIcon} alt="" style={{ width: '32px', height: '32px' }} />
            <span>Operating System</span>
          </Link>

          <Link 
            className={`button button--secondary button--lg ${styles.link}`} 
            to="/docs/category/tools"
          >
            <img src={ToolsIcon} alt="" style={{ width: '32px', height: '32px' }} />
            <span>Tools</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
