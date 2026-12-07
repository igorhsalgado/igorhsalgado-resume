import { SiteContent } from './model';
import { DAYSPOT_URL, EMAIL, GITHUB_URL, LINKEDIN_URL, MARKETFAESA_REPO, MARKETFAESA_URL } from './site';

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
          'Online booking for businesses: customers book at any time, and whoever runs the business follows everything from a dashboard.',
        facts: [
          { term: 'Role', value: 'Developer, team of 3' },
          { term: 'Stack', value: '.NET, Angular, EF Core, PostgreSQL' },
          { term: 'Status', value: 'In development · live demo' },
        ],
        blocks: [
          {
            heading: 'The idea',
            text: 'Make scheduling easy for businesses that work by appointment. Each one gets a public page where customers see open slots and book on their own, at any time, without creating an account.',
          },
          {
            heading: 'For the business',
            text: 'A dashboard with a full view of the schedule and appointments. Coming soon: WhatsApp reminders so customers don’t miss their booking.',
          },
          {
            heading: 'Under the hood',
            text: '.NET API with EF Core and PostgreSQL, Angular frontend. Many businesses share the same application, and each one’s data is isolated in the database itself with Row Level Security.',
          },
        ],
        live: { label: 'View live ↗', href: DAYSPOT_URL },
        privateSource: true,
      },
      {
        id: 'marketfaesa',
        number: '02',
        kind: 'University project',
        name: 'MarketFaesa',
        summary:
          'A campus marketplace for FAESA, where students from different courses showcase their skills, find opportunities and connect.',
        facts: [
          { term: 'Role', value: 'Backend developer and project resource manager' },
          { term: 'Stack', value: 'Java, Spring Boot, PostgreSQL, React' },
          { term: 'Status', value: 'In development · live demo' },
        ],
        blocks: [
          {
            heading: 'What it does',
            text: 'Students build a profile, post opportunities and skills, find peers from other courses and chat through messages, with notifications for connections and applications.',
          },
          {
            heading: 'My part',
            text: 'Built the backend: the Spring Boot API behind every screen, with JWT login and Spring Security, and a PostgreSQL database versioned with Flyway migrations. I was also in charge of the project’s resources.',
          },
        ],
        live: { label: 'View live ↗', href: MARKETFAESA_URL },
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
  },
  social: { github: GITHUB_URL, linkedin: LINKEDIN_URL },
};
