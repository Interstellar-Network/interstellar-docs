import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'INTERSTELLAR Docs',
  tagline: 'Proof of Human Intent',
  favicon: 'img/Interstellar_Favicon_Black.png',

  future: {
    v4: true,
    faster: true,
  },

  url: 'https://docs.interstellar.network',
  baseUrl: '/',

  organizationName: 'Interstellar-Network',
  projectName: 'interstellar-docs',

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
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
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/Persistence_of_Vision_Slide.png',
    metadata: [
      {
        name: 'description',
        content:
          'Documentation for INTERSTELLAR | Human approval for high-risk actions across blockchains, payment rails, agentic applications...',
      },
    ],
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    navbar: {
      logo: {
        alt: 'INTERSTELLAR',
        src: 'img/Interstellar_Logo.svg',
        href: 'https://interstellar.network',
        target: '_blank',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'networkSidebar',
          position: 'left',
          label: 'INTERSTELLAR NETWORK',
        },
        {
          href: 'mailto:contact@interstellar.network',
          label: 'Contact',
          position: 'right',
        },
        {
          href: 'https://interstellar.network',
          label: 'Website',
          position: 'right',
        },
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
