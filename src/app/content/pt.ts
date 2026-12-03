import { SiteContent } from './model';
import { DAYSPOT_URL, EMAIL, GITHUB_URL, LINKEDIN_URL, MARKETFAESA_REPO } from './shared';

export const PT: SiteContent = {
  lang: 'pt',
  htmlLang: 'pt-BR',
  base: '',
  home: '',
  cvFile: 'cv/igor-salgado-cv.pdf',
  seo: {
    title: 'Igor Salgado · Desenvolvedor Fullstack .NET e Angular',
    description:
      'Igor Hermann Salgado, desenvolvedor fullstack .NET e Angular na Prosperi, em Vitória (ES). Projetos, experiência, stack e contato.',
    path: '',
    ogLocale: 'pt_BR',
    ogLocaleAlternate: 'en_US',
    ogImageAlt: 'Igor Hermann Salgado, Desenvolvedor Fullstack .NET e Angular',
  },
  ui: {
    skipToContent: 'Pular para o conteúdo',
    mainNavLabel: 'Principal',
    languageNavLabel: 'Idioma',
    themeToggleLabel: 'Alternar tema claro ou escuro',
    menuLabel: 'Menu',
    downloadCv: 'Baixar CV',
    copy: 'copiar',
    copied: 'copiado ✓',
    sectionLabel: 'Seção',
    privateSource: 'código privado',
  },
  nav: [
    { id: 'sobre', label: 'Sobre' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'experiencia', label: 'Experiência' },
    { id: 'stack', label: 'Stack' },
    { id: 'contato', label: 'Contato' },
  ],
  hero: {
    kicker: 'Desenvolvedor Fullstack · Prosperi',
    name: 'Igor Hermann Salgado',
    headline: 'Desenvolvedor Fullstack · .NET e Angular',
    dek: 'Desenvolvedor fullstack .NET e Angular na Prosperi. Nos meus projetos, construo APIs e sistemas backend com .NET, Java e PostgreSQL.',
    statusLabel: 'Atualmente:',
    status: 'Fullstack .NET + Angular na Prosperi',
    primaryCta: { label: 'Ver projetos', href: '#projetos' },
    photoAlt: 'Foto de Igor Hermann Salgado',
  },
  projectIndexLabel: 'Projetos',
  about: {
    title: 'Sobre',
    text: 'Sou desenvolvedor fullstack na Prosperi, onde trabalho com .NET e Angular, e estudante do 4º período de Análise e Desenvolvimento de Sistemas na FAESA. Nos projetos pessoais e da faculdade, meu foco é backend com .NET e Java, bancos PostgreSQL e integração entre serviços, com interesse especial em sistemas multi-tenant. Antes da efetivação, fui estagiário Desenvolvedor Power Platform e entreguei um app em produção do levantamento ao deploy.',
  },
  projects: {
    title: 'Projetos',
    aside: '2 estudos de caso',
    items: [
      {
        id: 'dayspot',
        number: '01',
        kind: 'Projeto em equipe',
        name: 'Dayspot',
        summary:
          'Plataforma de agendamentos em que cada empresa tem sua página pública e o cliente agenda sem criar conta.',
        facts: [
          { term: 'Papel', value: 'Desenvolvedor, time de 3' },
          { term: 'Stack', value: '.NET, Angular, EF Core, PostgreSQL' },
          { term: 'Status', value: 'Em desenvolvimento · demo online' },
        ],
        blocks: [
          {
            heading: 'O problema',
            text: 'Várias empresas dividem a mesma aplicação e o mesmo banco. Os dados de uma não podem aparecer para outra.',
          },
          {
            heading: 'Como foi construído',
            text: 'API em .NET com EF Core sobre PostgreSQL, frontend em Angular. O fluxo público de agendamento dispensa cadastro do cliente final.',
          },
        ],
        note: {
          label: 'Nota técnica',
          text: 'O isolamento entre empresas é garantido no banco, com Row Level Security.',
        },
        live: { label: 'Ver online ↗', href: DAYSPOT_URL },
        privateSource: true,
      },
      {
        id: 'marketfaesa',
        number: '02',
        kind: 'Projeto da faculdade',
        name: 'MarketFaesa',
        summary: 'Marketplace universitário para alunos da FAESA.',
        facts: [
          { term: 'Papel', value: 'Backend' },
          { term: 'Stack', value: 'Java, Spring Boot, PostgreSQL, React' },
          { term: 'Status', value: 'Em desenvolvimento' },
        ],
        blocks: [
          {
            heading: 'Minha parte',
            text: 'Construí a base do backend: API em Spring Boot com autenticação JWT, Spring Security e migrações de banco com Flyway.',
          },
        ],
        repo: { label: 'Repositório no GitHub →', href: MARKETFAESA_REPO },
      },
    ],
  },
  experience: {
    title: 'Experiência',
    aside: 'trabalho e formação · mais recente primeiro',
    items: [
      {
        type: 'work',
        kind: 'Trabalho',
        org: 'Prosperi',
        meta: '10 meses · Vitória (ES)',
        roles: [
          {
            title: 'Desenvolvedor Fullstack (.NET + Angular)',
            meta: 'Efetivo · nov/2026 – atual · 2 meses',
            current: true,
            bullets: ['Efetivado após o estágio, no desenvolvimento fullstack com .NET e Angular.'],
            tags: ['.NET', 'C#', 'Angular', 'TypeScript'],
          },
          {
            title: 'Desenvolvedor Power Platform — Estágio',
            meta: 'Estágio · mar/2026 – nov/2026 · 9 meses',
            bullets: [
              'Participei do desenvolvimento de um app de gestão de projetos Capex para uma rede hospitalar.',
              'Regras de negócio e adaptações específicas da rede, para que os usuários conduzam a gestão dos projetos Capex dentro do app.',
            ],
            tags: ['Power Apps', 'SharePoint', 'Power Automate'],
          },
        ],
      },
      {
        type: 'education',
        kind: 'Formação',
        course: 'Análise e Desenvolvimento de Sistemas',
        meta: 'FAESA · 4º período',
        status: 'em curso',
      },
    ],
  },
  stack: {
    title: 'Stack',
    groups: [
      { label: 'Trabalho', items: ['.NET (C#)', 'Angular', 'TypeScript', 'EF Core'] },
      { label: 'Projetos', items: ['Java', 'Spring Boot'] },
      { label: 'Dados', items: ['PostgreSQL'] },
      { label: 'Ferramentas', items: ['Git', 'Docker'] },
      { label: 'Também', items: ['Go', 'React', 'Power Platform'] },
    ],
  },
  contact: { title: 'Contato', label: 'Contato', email: EMAIL },
  footer: {
    copyright: '© 2026 Igor Hermann Salgado',
    builtWith: 'feito com Angular',
    c1: { label: 'versão C1 (só HTML)', href: 'c1/' },
  },
  social: { github: GITHUB_URL, linkedin: LINKEDIN_URL },
};
