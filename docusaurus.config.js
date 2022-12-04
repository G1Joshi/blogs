// @ts-check

const lightCodeTheme = require('prism-react-renderer/themes/github')
const darkCodeTheme = require('prism-react-renderer/themes/dracula')

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Jeevan Joshi',
  tagline: 'Good Code Documents Itself...!!!',
  url: 'https://g1joshi.dev',
  baseUrl: '/blogs/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/favicon.ico',

  organizationName: 'G1Joshi',
  projectName: 'blogs',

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
          customCss: require.resolve('./src/css/custom.css'),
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
                label: 'Twitter',
                href: 'https://twitter.com/G1Joshii',
              },
            ],
          },
        ],
        copyright: 'Code with 💙 by G1',
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
      colorMode: {
        defaultMode: 'dark',
      },
    }),
}

module.exports = config
