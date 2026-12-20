// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Jeevan Joshi',
  tagline: 'Good Code Documents Itself...!!!',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://g1joshi.dev',
  baseUrl: '/blogs/',

  organizationName: 'G1Joshi',
  projectName: 'blogs',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-blog',
      {
        id: 'git',
        path: 'git',
        routeBasePath: 'git',
        postsPerPage: 'ALL',
        blogSidebarCount: 'ALL',
        blogSidebarTitle: 'All Posts',
        showReadingTime: true,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/logo.png',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Blogs',
        logo: {
          alt: 'Blogs',
          src: 'img/logo.png',
        },
        items: [
          {
            href: 'https://g1joshi.dev',
            label: 'Portfolio',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Blogs',
            items: [
              {
                label: 'Git',
                to: 'git',
              },
            ],
          },
          {
            title: 'Social',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/G1Joshi',
              },
              {
                label: 'LinkedIn',
                href: 'https://linkedin.com/in/G1Joshi',
              },
              {
                label: 'X',
                href: 'https://x.com/G1Joshii',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Docs',
                href: 'https://g1joshi.dev/docs',
              },
            ],
          },
        ],
        copyright: 'Code with 💙 by G1',
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['dart', 'bash', 'swift', 'ruby'],
      },
    }),
};

export default config;
