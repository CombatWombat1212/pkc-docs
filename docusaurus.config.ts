import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'PKC Docs',
  tagline: 'How-to guides for Pickleball Kelowna Club',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  // Preview deploy on Vercel. TODO: set to the real docs domain at launch
  url: 'https://pkc-docs.vercel.app',
  baseUrl: '/',

  onBrokenLinks: 'throw',

  // Preview deploy: keep search engines out until launch. Remove at launch.
  noIndex: true,

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // Brand fonts (same as the PKC website): Paytone One for headings,
  // Plus Jakarta Sans for body text.
  headTags: [
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'}},
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Paytone+One&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap',
      },
    },
  ],

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/', // Docs-only: the docs live at the site root
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      logo: {
        alt: 'Pickleball Kelowna Club',
        src: 'img/pkc-logo.svg',
        height: 44,
      },
      items: [
        {
          href: 'https://framer.com/projects/5QMZI7lsoiGeH4VT5MwL',
          label: 'Open in Framer',
          position: 'right',
          className: 'pkc-btn pkc-btn--secondary',
        },
        {
          href: 'https://wandering-square-939841.framer.app', // TODO: swap for the live club domain
          label: 'Visit website',
          position: 'right',
          className: 'pkc-btn pkc-btn--primary',
        },
      ],
    },
    docs: {
      sidebar: {
        hideable: false,
      },
    },
    // One light theme only, no toggle.
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    prism: {
      theme: prismThemes.github,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
