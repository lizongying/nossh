import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import { translate } from '@docusaurus/Translate';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import styles from './index.module.css';

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/intro">
            {translate({ message: '开始使用' })}
          </Link>
          <Link
            className={clsx('button button--outline button--lg', styles.secondaryButton)}
            href="https://github.com/lizongying/nossh">
            GitHub
          </Link>
        </div>
      </div>
    </header>
  );
}

function QuickStart() {
  return (
    <section className={styles.quickStart}>
      <div className="container">
        <div className="row">
          <div className="col col--6">
            <Heading as="h2">{translate({ message: '一行安装' })}</Heading>
            <p>
              {translate({
                message:
                  '从 GitHub Release 下载与当前平台匹配的二进制，并在本机建立可用命令。',
              })}
            </p>
            <pre className={styles.codeBlock}>
              <code>{`no install nossh@github.com/lizongying/nossh`}</code>
            </pre>
            <p>
              <Link to="/docs/usage">
                {translate({ message: '阅读完整安装与用法文档' })} →
              </Link>
            </p>
          </div>
          <div className="col col--6">
            <Heading as="h2">{translate({ message: '开箱即用' })}</Heading>
            <p>
              {translate({
                message:
                  '像 OpenSSH 一样连接、执行命令、转发端口；认证、主机密钥与配置全部内置。',
              })}
            </p>
            <pre className={styles.codeBlock}>
              <code>{`nossh -i ~/.ssh/id_ed25519 user@example.com 'uname -a'
nossh -N -D 1080 user@example.com`}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description={translate({
        message: '基于 Nolang 的纯 Nolang SSH-2 客户端，支持认证、会话、端口转发与 ProxyJump。',
      })}>
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <QuickStart />
      </main>
    </Layout>
  );
}
