import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'nossh',
  tagline: 'A pure Nolang SSH-2 client',
  favicon: 'img/favicon.svg',

  url: 'https://lizongying.github.io',
  baseUrl: '/nossh/',

  organizationName: 'lizongying',
  projectName: 'nossh',

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'en'],
    localeConfigs: {
      'zh-Hans': { label: '简体中文' },
      en: { label: 'English' },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/lizongying/nossh/tree/main/docs/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'nossh',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docSidebar',
          position: 'left',
          label: '文档',
        },
        {
          to: '/docs/intro',
          position: 'left',
          label: '快速开始',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/lizongying/nossh',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            { label: '项目介绍', to: '/docs/intro' },
            { label: '使用指南', to: '/docs/usage' },
            { label: '更新日志', to: '/docs/history' },
          ],
        },
        {
          title: '资源',
          items: [
            {
              label: 'GitHub 仓库',
              href: 'https://github.com/lizongying/nossh',
            },
            {
              label: 'Nolang 语言',
              href: 'https://github.com/lizongying/nolang',
            },
            {
              label: 'nohub 包页面',
              href: 'https://lizongying.github.io/nohub/?package=nossh:tatest@github.com/lizongying/nossh',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} lizongying. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
