import { SiteContent } from './model';
import { DAYSPOT_URL, EMAIL, GITHUB_URL, LINKEDIN_URL, MARKETFAESA_REPO } from './shared';

export const EN: SiteContent = {
  lang: 'en',
  htmlLang: 'en',
  base: '',
  home: 'en/',
  cvFile: 'cv/igor-salgado-cv-en.pdf',
  seo: {
    title: 'Igor Salgado · Full-Stack Developer, .NET & Angular',
    description:
      'Igor Hermann Salgado, full-stack .NET and Angular developer at Prosperi, based in Vitória, Brazil. Projects, experience, stack and contact.',
    path: 'en/',
    ogLocale: 'en_US',
    ogLocaleAlternate: 'pt_BR',
    ogImageAlt: 'Igor Hermann Salgado, Full-Stack Developer, .NET & Angular',
  },
  ui: {
    skipToContent: 'Skip to content',
    mainNavLabel: 'Main',
    languageNavLabel: 'Language',
    themeToggleLabel: 'Toggle light or dark theme',
    menuLabel: 'Menu',
    downloadCv: 'Download CV',
    copy: 'copy',
    copied: 'copied ✓',
    sectionLabel: 'Section',
    privateSource: 'private source',
  },
  nav: [
    { id: 'sobre', label: 'About' },
    { id: 'projetos', label: 'Projects' },
    { id: 'experiencia', label: 'Experience' },
    { id: 'stack', label: 'Stack' },
    { id: 'contato', label: 'Contact' },
  ],
  hero: {
    kicker: 'Full-Stack Developer · Prosperi',
    name: 'Igor Hermann Salgado',
    headline: 'Full-Stack Developer · .NET & Angular',
    dek: 'Full-stack .NET and Angular developer at Prosperi. In my own projects, I build APIs and backend systems with .NET, Java and PostgreSQL.',
    statusLabel: 'Currently:',
    status: 'Full-stack .NET + Angular at Prosperi',
    primaryCta: { label: 'View projects', href: '#projetos' },
    photoAlt: 'Photo of Igor Hermann Salgado',
  },
  projectIndexLabel: 'Projects',
  about: {
    title: 'About',
    text: 'I’m a full-stack developer at Prosperi, working with .NET and Angular, and a fourth-semester Systems Analysis and Development student at FAESA. In personal and university projects I focus on the backend: .NET and Java, PostgreSQL and service integration, with a particular interest in multi-tenant systems. Before being hired full-time, I was a Power Platform developer intern and shipped a production app end to end, from requirements to deployment.',
  },
  projects: {
    title: 'Projects',
    aside: '2 case studies',
    items: [
      {
        id: 'dayspot',
        number: '01',
        kind: 'Team project',
        name: 'Dayspot',
        summary:
          'A scheduling platform where each business gets a public page and customers book without creating an account.',
        facts: [
          { term: 'Role', value: 'Developer, team of 3' },
          { term: 'Stack', value: '.NET, Angular, EF Core, PostgreSQL' },
          { term: 'Status', value: 'In development · live demo' },
        ],
        blocks: [
          {
            heading: 'The problem',
            text: 'Many businesses share the same application and the same database. One tenant’s data must never be visible to another.',
          },
          {
            heading: 'How it’s built',
            text: '.NET API with EF Core on PostgreSQL and an Angular frontend. The public booking flow requires no sign-up from end customers.',
          },
        ],
        note: {
          label: 'Technical note',
          text: 'Tenant isolation is enforced in the database with Row Level Security.',
        },
        live: { label: 'View live ↗', href: DAYSPOT_URL },
        privateSource: true,
      },
      {
        id: 'marketfaesa',
        number: '02',
        kind: 'University project',
        name: 'MarketFaesa',
        summary: 'A campus marketplace for FAESA students.',
        facts: [
          { term: 'Role', value: 'Backend' },
          { term: 'Stack', value: 'Java, Spring Boot, PostgreSQL, React' },
          { term: 'Status', value: 'In development' },
        ],
        blocks: [
          {
            heading: 'My part',
            text: 'Built the backend foundation: a Spring Boot API with JWT authentication, Spring Security and Flyway database migrations.',
          },
        ],
        repo: { label: 'Repository on GitHub →', href: MARKETFAESA_REPO },
      },
    ],
  },
  experience: {
    title: 'Experience',
    aside: 'work and education · most recent first',
    items: [
      {
        type: 'work',
        kind: 'Work',
        org: 'Prosperi',
        meta: '10 mos · Vitória, Brazil',
        roles: [
          {
            title: 'Full-Stack Developer (.NET + Angular)',
            meta: 'Full-time · Nov 2026 – Present · 2 mos',
            current: true,
            bullets: [
              'Hired full-time after the internship to work on full-stack development with .NET and Angular.',
            ],
            tags: ['.NET', 'C#', 'Angular', 'TypeScript'],
          },
          {
            title: 'Power Platform Developer — Intern',
            meta: 'Internship · Mar 2026 – Nov 2026 · 9 mos',
            bullets: [
              'Contributed to the development of a Capex project management app for a hospital network.',
              'Implemented the business rules and network-specific adaptations so users could run Capex project management inside the app.',
            ],
            tags: ['Power Apps', 'SharePoint', 'Power Automate'],
          },
        ],
      },
      {
        type: 'education',
        kind: 'Education',
        course: 'Systems Analysis and Development',
        meta: 'FAESA · 4th semester',
        status: 'in progress',
      },
    ],
  },
  stack: {
    title: 'Stack',
    groups: [
      { label: 'Work', items: ['.NET (C#)', 'Angular', 'TypeScript', 'EF Core'] },
      { label: 'Projects', items: ['Java', 'Spring Boot'] },
      { label: 'Data', items: ['PostgreSQL'] },
      { label: 'Tools', items: ['Git', 'Docker'] },
      { label: 'Also', items: ['Go', 'React', 'Power Platform'] },
    ],
  },
  contact: { title: 'Contact', label: 'Contact', email: EMAIL },
  footer: {
    copyright: '© 2026 Igor Hermann Salgado',
    builtWith: 'built with Angular',
    c1: { label: 'C1 version (HTML only)', href: 'c1/' },
  },
  social: { github: GITHUB_URL, linkedin: LINKEDIN_URL },
};
