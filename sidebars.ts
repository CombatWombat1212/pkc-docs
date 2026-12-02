import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * Topics in the sidebar, each with its own pages (one video per page).
 * Each item is a file path in /docs without .mdx, e.g. 'updating-content/edit-pages'.
 * To add a page: create docs/<topic>/my-page.mdx, then add '<topic>/my-page' to that topic's items.
 */

// test

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'getting-started',
    {
      type: 'category',
      label: 'Basics',
      items: [
        'basics/framer-basics',
        'basics/section-guide',
      ],
    },
    {
      type: 'category',
      label: 'Updating Content',
      items: [
        'updating-content/edit-pages',
        'updating-content/navigation-and-footer',
        'updating-content/announcement-banner',
      ],
    },
    {
      type: 'category',
      label: 'Updating the Business',
      items: [
        'updating-the-business/registration',
        'updating-the-business/member-capacity',
        'updating-the-business/plans-and-pricing',
        'updating-the-business/new-location',
        'updating-the-business/coaches',
        'updating-the-business/board-members',
      ],
    },
    {
      type: 'category',
      label: 'Advanced',
      items: [
        'advanced/create-pages',
        'advanced/seo-settings',
      ],
    },
  ],
};

export default sidebars;
