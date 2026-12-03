/** Modelo de conteúdo do site: um único formato, preenchido em pt.ts e en.ts. */

export type Lang = 'pt' | 'en';

export interface Link {
  label: string;
  href: string;
}

export interface Seo {
  title: string;
  description: string;
  /** Caminho da página relativo ao base href ('' para a raiz, 'en/' para o inglês). */
  path: string;
  ogLocale: string;
  ogLocaleAlternate: string;
  ogImageAlt: string;
}

export interface Ui {
  skipToContent: string;
  mainNavLabel: string;
  languageNavLabel: string;
  themeToggleLabel: string;
  menuLabel: string;
  downloadCv: string;
  copy: string;
  copied: string;
  sectionLabel: string;
  privateSource: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface Hero {
  kicker: string;
  name: string;
  headline: string;
  dek: string;
  statusLabel: string;
  status: string;
  primaryCta: Link;
  photoAlt: string;
}

export interface ProjectFact {
  term: string;
  value: string;
}

export interface ProjectBlock {
  heading: string;
  text: string;
}

export interface Project {
  id: string;
  number: string;
  kind: string;
  name: string;
  summary: string;
  facts: ProjectFact[];
  blocks: ProjectBlock[];
  /** Nota técnica destacada, exibida depois do primeiro bloco. */
  note?: { label: string; text: string };
  /** Link principal em forma de botão (ex.: demo online). */
  live?: Link;
  /** Link de texto para o repositório. */
  repo?: Link;
  /** Mostra o selo "código privado". */
  privateSource?: boolean;
}

export interface Role {
  title: string;
  meta: string;
  current?: boolean;
  bullets: string[];
  tags: string[];
}

export interface WorkItem {
  type: 'work';
  kind: string;
  org: string;
  meta: string;
  roles: Role[];
}

export interface EducationItem {
  type: 'education';
  kind: string;
  course: string;
  meta: string;
  status: string;
}

export type TimelineItem = WorkItem | EducationItem;

export interface StackGroup {
  label: string;
  items: string[];
}

export interface SiteContent {
  lang: Lang;
  htmlLang: string;
  /**
   * Base href do site (ex.: '/igorhsalgado-resume/'), preenchido em app.ts a partir do <base>.
   * Os links internos são absolutos (base + caminho) para funcionar com ou sem o <base>.
   */
  base: string;
  /** Caminho da página relativo à base ('' para português, 'en/' para inglês). */
  home: string;
  cvFile: string;
  seo: Seo;
  ui: Ui;
  nav: NavItem[];
  hero: Hero;
  projectIndexLabel: string;
  about: { title: string; text: string };
  projects: { title: string; aside: string; items: Project[] };
  experience: { title: string; aside: string; items: TimelineItem[] };
  stack: { title: string; groups: StackGroup[] };
  contact: { title: string; label: string; email: string };
  footer: { copyright: string; builtWith: string; c1: Link };
  social: { github: string; linkedin: string };
}
