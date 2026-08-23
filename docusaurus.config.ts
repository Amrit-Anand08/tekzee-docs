import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Tekzee',
  tagline: 'Node.js backend scaffolding CLI',
  favicon: 'img/favicon.ico',

  // GitHub Pages URL
  url: 'https://amrit-anand08.github.io',
  baseUrl: '/tekzee-docs/',

  organizationName: 'Amrit-Anand08',  // GitHub org or username
  projectName: 'tekzee-docs',      // GitHub repo name
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/Amrit-Anand08/tekzee-docs/tree/main/',
          // showLastUpdateTime and showLastUpdateAuthor require git history;
          // uncomment after the repo has been pushed to GitHub:
          // showLastUpdateTime: true,
          // showLastUpdateAuthor: true,
        },
        blog: false, // Disable blog — not needed for a CLI docs site
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
        },
      } satisfies Preset.Options,
    ],
  ],

  // Local search — no Algolia key needed
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        docsRouteBasePath: '/docs',
      },
    ],
  ],

  themeConfig: {
    // Dark mode by default
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },

    // Open Graph / Twitter metadata
    image: 'img/tekzee-social-card.png',

    navbar: {
      title: 'Tekzee',
      logo: {
        alt: 'Tekzee Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          href: 'https://www.npmjs.com/package/tekzee',
          label: 'npm',
          position: 'right',
        },
        {
          href: 'https://github.com/tekzee-org/tekzee',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            { label: 'Getting Started', to: '/docs/intro' },
            { label: 'Installation', to: '/docs/installation' },
            { label: 'Usage', to: '/docs/usage' },
          ],
        },
        {
          title: 'Generators',
          items: [
            { label: 'Auth', to: '/docs/generators/auth' },
            { label: 'CRUD', to: '/docs/generators/crud' },
            { label: 'AI', to: '/docs/generators/ai' },
            { label: 'Payments', to: '/docs/generators/payment' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'GitHub', href: 'https://github.com/tekzee-org/tekzee' },
            { label: 'npm', href: 'https://www.npmjs.com/package/tekzee' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Tekzee. Built with Docusaurus.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript', 'javascript'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
