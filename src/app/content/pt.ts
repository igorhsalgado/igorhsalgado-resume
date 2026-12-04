import { SiteContent } from './model';
import { DAYSPOT_URL, EMAIL, GITHUB_URL, LINKEDIN_URL, MARKETFAESA_REPO, MARKETFAESA_URL } from './site';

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
          'Agendamento online para estabelecimentos: o cliente marca horário a qualquer hora e quem contrata o serviço acompanha tudo por um painel.',
        facts: [
          { term: 'Papel', value: 'Desenvolvedor, time de 3' },
          { term: 'Stack', value: '.NET, Angular, EF Core, PostgreSQL' },
          { term: 'Status', value: 'Em desenvolvimento · demo online' },
        ],
        blocks: [
          {
            heading: 'A proposta',
            text: 'Facilitar a agenda de quem atende com horário marcado. Cada estabelecimento ganha uma página pública onde o cliente vê os horários livres e agenda sozinho, a qualquer momento, sem criar conta.',
          },
          {
            heading: 'Para o estabelecimento',
            text: 'Um painel com visão completa da agenda e dos atendimentos, e lembretes enviados pelo WhatsApp para o cliente não esquecer o horário.',
          },
          {
            heading: 'Por baixo',
            text: 'API em .NET com EF Core e PostgreSQL, frontend em Angular. Vários estabelecimentos dividem a mesma aplicação, e os dados de cada um ficam isolados no próprio banco, com Row Level Security.',
          },
        ],
        live: { label: 'Ver online ↗', href: DAYSPOT_URL },
        privateSource: true,
      },
      {
        id: 'marketfaesa',
        number: '02',
        kind: 'Projeto da faculdade',
        name: 'MarketFaesa',
        summary:
          'Marketplace universitário da FAESA, onde estudantes de cursos diferentes divulgam habilidades, encontram oportunidades e se conectam.',
        facts: [
          { term: 'Papel', value: 'Dev backend e gestor de recursos do projeto' },
          { term: 'Stack', value: 'Java, Spring Boot, PostgreSQL, React' },
          { term: 'Status', value: 'Em desenvolvimento · demo online' },
        ],
        blocks: [
          {
            heading: 'O que faz',
            text: 'Cada aluno monta seu perfil, publica oportunidades e habilidades, busca colegas de outros cursos e conversa por mensagens, com notificações de conexões e candidaturas.',
          },
          {
            heading: 'Minha parte',
            text: 'Desenvolvi o backend: a API em Spring Boot que atende todas as telas, com login por JWT e Spring Security, e o banco PostgreSQL versionado por migrations do Flyway. Também fiquei responsável pelos recursos do projeto.',
          },
        ],
        live: { label: 'Ver online ↗', href: MARKETFAESA_URL },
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
  },
  social: { github: GITHUB_URL, linkedin: LINKEDIN_URL },
};
