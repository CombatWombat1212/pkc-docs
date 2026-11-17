import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * One flat list of single pages, no dropdowns.
 * Each entry is a file name in /docs (without .mdx). Reorder the lines to reorder the sidebar.
 * To add a page: create docs/my-page.mdx, then add 'my-page' to this list.
 */
const sidebars: SidebarsConfig = {
  docsSidebar: [
    'getting-started',
    'framer-basics',
    'restoring-a-backup',
    'section-guide',
    'creating-pages',
    'editing-pages',
    'editing-content',
    'navigation-and-footer',
    'seo-settings',
    'membership-plans-and-pricing',
    'registration-updates',
    'membership-capacity-launch',
    'new-location-launch',
  ],
};

export default sidebars;
