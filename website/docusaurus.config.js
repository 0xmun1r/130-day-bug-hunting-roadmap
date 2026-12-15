// @ts-check
const { themes } = require('prism-react-renderer');
const repo = process.env.GITHUB_REPOSITORY || '0xmun1r/130-day-bug-hunting-roadmap';

/** @type {import('@docusaurus/types').Config} */
module.exports = {
  title: '130 Day Bug Hunting Roadmap',
  tagline: 'A free, step-by-step path from beginner to bug hunter.',
  favicon: 'img/favicon.svg',
  url: process.env.SITE_URL || 'https://0xmun1r.github.io',
  baseUrl: process.env.BASE_URL || '/130-day-bug-hunting-roadmap/',
  onBrokenLinks: 'warn',
  markdown: { format: 'detect', hooks: { onBrokenMarkdownLinks: 'warn' } },
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    ['classic', {
      docs: {
        path: '..',
        routeBasePath: 'learn',
        sidebarPath: require.resolve('./sidebars.js'),
        include: ['days/**/*.md', 'weeks/**/*.md', 'resources/**/*.md', 'ROADMAP.md', 'RESOURCES.md', 'CONTRIBUTING.md', 'ETHICS.md', 'CODE_OF_CONDUCT.md'],
        editUrl: `https://github.com/${repo}/edit/main/`,
      },
      blog: false,
      theme: { customCss: require.resolve('./src/css/custom.css') },
    }],
  ],
  themes: [
    [require.resolve('@easyops-cn/docusaurus-search-local'), {
      hashed: true, docsRouteBasePath: 'learn', docsDir: '..', indexBlog: false, highlightSearchTermsOnTargetPage: true,
    }],
  ],
  themeConfig: {
    colorMode: { defaultMode: 'light', respectPrefersColorScheme: true },
    navbar: {
      title: 'Bug Hunting Roadmap',
      logo: { alt: '130 Day Bug Hunting Roadmap', src: 'img/logo.svg', srcDark: 'img/logo-dark.svg' },
      items: [
        { to: '/learn/ROADMAP', label: 'Roadmap', position: 'left' },
        { to: '/learn/days/day-001', label: 'Start (Day 1)', position: 'left' },
        { to: '/learn/resources', label: 'Topics', position: 'left' },
        { to: '/learn/CONTRIBUTING', label: 'Contribute', position: 'left' },
        { href: `https://github.com/${repo}`, label: 'GitHub', position: 'right' },
      ],
    },
    docs: { sidebar: { hideable: true, autoCollapseCategories: true } },
    footer: {
      style: 'light',
      links: [
        { title: 'Learn', items: [{ label: 'Roadmap', to: '/learn/ROADMAP' }, { label: 'Day 001', to: '/learn/days/day-001' }, { label: 'Free resource list', to: '/learn/RESOURCES' }] },
        { title: 'Community', items: [{ label: 'Add a resource', to: '/learn/CONTRIBUTING' }, { label: 'Ethics & legal use', to: '/learn/ETHICS' }, { label: 'Code of Conduct', to: '/learn/CODE_OF_CONDUCT' }] },
        { title: 'More', items: [{ label: 'GitHub', href: `https://github.com/${repo}` }, { label: 'PortSwigger Academy', href: 'https://portswigger.net/web-security' }] },
      ],
      copyright: 'Created and designed by 0xmun1r. MIT licensed. Not affiliated with PortSwigger, TryHackMe, Hack The Box or OWASP. Practice only where you have permission.',
    },
    prism: { theme: themes.github, darkTheme: themes.vsDark },
  },
};
