// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { readFileSync } from 'node:fs';
import { themes as prismThemes } from 'prism-react-renderer';

// KATEX: https://docusaurus.io/docs/3.0.1/markdown-features/math-equations#self-hosting-katex-assets
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// https://github.com/show-docs/rehype-extended-table
import { rehypeExtendedTable } from 'rehype-extended-table';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const SITE_TITLE = 'The Golden Forest';

// impeccable live-mode overlay. Gated by the top-level `scripts:` line below,
// which is the manual ON/OFF switch for live mode:
//   - enabled  -> uncomment `scripts: impeccableLiveScripts()` and restart `yarn start`
//   - disabled -> comment it back out before committing (never commit it enabled)
// Config changes are not hot-reloaded, and the helper mints a token per run, so
// restart the dev server after toggling and after restarting `impeccable live-server`.
function impeccableLiveScripts() {
  if (process.env.NODE_ENV !== 'development') return [];
  try {
    const { token } = JSON.parse(readFileSync('./.impeccable/live/server.json', 'utf8'));
    return [{ src: `http://localhost:8400/live.js?token=${token}`, async: true }];
  } catch {
    return [];
  }
}

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: SITE_TITLE,
  tagline: 'Digital garden',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://www.lorien.cloud',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  // baseUrl: '/',
  // For PR reviews if using GH actions then use BASE_URL path
  baseUrl: process.env.GITHUB_ACTIONS ? `${process.env.BASE_URL}/` : "/",
  trailingSlash: true,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'sdelrio', // Usually your GitHub org/user name.
  projectName: 'golden-forest', // Usually your repo name.

  onBrokenLinks: 'throw',
  //onBrokenMarkdownLinks: 'warn',
  // [WARNING] The `siteConfig.onBrokenMarkdownLinks` config option is deprecated and will be removed in Docusaurus v4.
  //Please migrate and move this option to `siteConfig.markdown.hooks.onBrokenMarkdownLinks` instead.

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [
    // DocSearch v5 (keyword search only). Replaces the v4 search theme that
    // preset-classic loads whenever the legacy algolia config key exists,
    // so the two must never coexist.
    '@docsearch/docusaurus-adapter',
    // ... Your other plugins.
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'tutorial-intro',
        path: 'tutorial',
        routeBasePath: 'tutorial',
        //sidebarPath: require.resolve('./sidebars.js'),
        sidebarPath: './sidebars-tutorial.js',
        // ... other options
        breadcrumbs: true,
        remarkPlugins: [remarkMath],
        rehypePlugins: [
          rehypeKatex,
          rehypeExtendedTable,
        ],
      },
    ],
    // Webpack configuration to handle random-js's dependency on Node.js crypto
    () => ({
      name: 'webpack-config',
      configureWebpack() {
        return {
          resolve: {
            fallback: {
              crypto: false,
              url: false,
            },
          },
          ignoreWarnings: [
            {
              module: /vscode-languageserver-types/,
              message: /Critical dependency: require function is used/,
            },
          ],
        };
      },
    }),
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: 'docs',
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: 'https://github.com/sdelrio/golden-forest/edit/master/',
          remarkPlugins: [remarkMath],
          rehypePlugins: [
            rehypeKatex,
            rehypeExtendedTable,
          ],
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/sdelrio/golden-forest/edit/master/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'ignore'
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  stylesheets: [],

  // scripts: impeccableLiveScripts(), // impeccable live mode, disabled for release

  clientModules: [
    require.resolve('./src/client/theme-transition.js'),
    require.resolve('./src/client/mist-toggle.js'),
    require.resolve('./src/bones/registry.js'),
    require.resolve('./src/client/bookmark-button.js'),
    require.resolve('./src/client/fallback-search.js'),
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      mermaid: {
        // Palette and per-mode variables: src/theme/mermaidTheme.js, swapped
        // by the swizzled src/theme/Mermaid. Never author colours in articles.
        theme: {
          light: 'base',
          dark: 'base',
        },
      },
      docsearch: {
        // The application ID provided by Algolia
        appId: '5VR022LUD5',

        // Public API key: it is safe to commit it
        apiKey: 'df83999fe52871d81bab9de4ef15dcba',

        indices: [{ name: 'loriencloud' }],

        // Optional: see doc section below
        contextualSearch: true,

        // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
        externalUrlRegex: 'www.lorien.cloud',

        // Optional: path for search page. Default path is 'search',
        // which preserves the existing /search URL.
        searchPage: {},

        //... other DocSearch params
      },
      // Replace with your project's social card
      image: 'img/tree.png',
      navbar: {
        title: SITE_TITLE,
        logo: {
          alt: 'Logo',
          src: 'img/tree.svg',
        },
        hideOnScroll: true,
        items: [
          {
            type: 'doc',
            docId: 'docs-intro',
            position: 'left',
            label: 'Documents',
          },
          {
            to: '/docs/tags/',
            position: 'left',
            label: 'Tags',
          },
          {
            to: '/tutorial/tutorial-intro',
            //type: 'doc',
            docId: 'tutorial-intro',
            position: 'left',
            label: 'Add content',
          },
          /*
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Tutorial',
          },
          */
          // { to: '/blog', label: 'Blog', position: 'left' },
          {
            type: 'html',
            position: 'right',
            value: '<button class="mist-toggle" type="button" aria-pressed="true" aria-label="Lift the mist" title="Lift the mist"><svg class="mist-toggle-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 8.5h18M5 12.5h14M8 16.5h8"/></svg><span class="mist-toggle-label">Mist on</span></button>',
          },
          {
            href: 'https://github.com/sdelrio/golden-forest',
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'GitHub repository',
          },
        ],
      },
      footer: {
        // style: 'dark',
        links: [
          {
            title: 'Documents',
            items: [
              {
                label: 'Tutorial',
                to: '/docs/docs-intro',
              },
              {
                label: 'Create a document',
                to: '/tutorial/tutorial-basics/create-a-document'
              },
              {
                label: 'Markdown features',
                to: '/tutorial/tutorial-basics/markdown-features',
              }
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/sdelrio/golden-forest',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Blog',
                to: '/blog',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} ${SITE_TITLE} project. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['docker'],
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        }
      },
      tutorial: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        }
      },
    }),

  themes: ['@docusaurus/theme-mermaid'],

  // In order for Mermaid code blocks in Markdown to work,
  // you also need to enable the Remark plugin with this option
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn'
    },
  },

  // Add Faster project https://docusaurus.io/blog/releases/3.6#docusaurus-faster
  // Worker threads https://docusaurus.io/blog/releases/3.8#worker-threads
  // CSS Cascade layers https://docusaurus.io/blog/releases/3.8#css-cascade-layers
  future: {
    v4: {
      removeLegacyPostBuildHeadAttribute: true,
      useCssCascadeLayers: true,
    },
    faster: true,
  },
  /*
  future: {
    experimental_faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: true,
      lightningCssMinimizer: true,
      rspackBundler: true,
      mdxCrossCompilerCache: true,
    },
  },
  */
};

export default config;
