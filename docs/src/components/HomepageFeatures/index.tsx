import type { ReactNode } from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import { translate } from '@docusaurus/Translate';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  description: string;
};

const FeatureList: FeatureItem[] = [
  {
    title: translate({ message: '完整 SSH-2 协议栈' }),
    description: translate({
      message: '传输层、密钥交换、主机密钥校验与通道帧均由 Nolang 实现。',
    }),
  },
  {
    title: translate({ message: '多种认证方式' }),
    description: translate({
      message: '支持公钥、口令与 keyboard-interactive，兼容 ssh_config 与 known_hosts。',
    }),
  },
  {
    title: translate({ message: '会话与端口转发' }),
    description: translate({
      message: 'exec、shell、pty、subsystem，以及本地、远程和 SOCKS5 动态转发。',
    }),
  },
  {
    title: translate({ message: '跳板机与跨平台' }),
    description: translate({
      message: '单跳 ProxyJump；Linux、macOS 与 Windows 的 amd64 / arm64 二进制。',
    }),
  },
];

function Feature({ title, description }: FeatureItem) {
  return (
    <div className={clsx('col col--6', styles.feature)}>
      <div className="padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
