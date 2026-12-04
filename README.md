# igorhsalgado-resume

Portfólio pessoal de Igor Hermann Salgado, desenvolvedor fullstack (.NET e Angular). Site em Angular, pré-renderizado em HTML estático, em português e inglês.

**Site:** <https://igorhsalgado.github.io/igorhsalgado-resume/> (português) · [/en/](https://igorhsalgado.github.io/igorhsalgado-resume/en/) (inglês)

## O que tem no site

Uma página só, com as mesmas seções nos dois idiomas:

- **Início**: apresentação, links e botão "Baixar CV" (quando o PDF existe)
- **Sobre**
- **Projetos**: Dayspot e MarketFaesa, com índice no topo da página
- **Experiência**: trabalho e formação, em linha do tempo
- **Stack**: tecnologias agrupadas
- **Contato**: e-mail (com botão de copiar), GitHub e LinkedIn

Extras: tema claro/escuro (segue o sistema até o visitante escolher; a escolha fica no `localStorage`), seletor PT | EN e animações de entrada ao rolar, desligadas com `prefers-reduced-motion`.

## Stack

- [Angular](https://angular.dev) 22: componentes standalone, zoneless, signals
- Prerender estático no build (`outputMode: "static"` no `angular.json`): `/` e `/en/` saem como HTML pronto, legível sem JavaScript; o JavaScript só cuida das interações
- TypeScript 6
- Fontes Inter e JetBrains Mono self-hosted via [Fontsource](https://fontsource.org), sem requisições a terceiros em runtime
- GitHub Actions + GitHub Pages

## Como rodar

Precisa de Node.js 22.

```bash
npm ci
npm start             # dev server em http://localhost:4200/igorhsalgado-resume/
```

Build de produção, igual ao publicado:

```bash
npm run build         # gera dist/portfolio/browser
npm run serve:dist    # serve o build em http://localhost:4300/igorhsalgado-resume/
```

Com o `serve:dist` rodando, as mesmas checagens do CI:

```bash
npm run validate:html     # html-validate no HTML gerado
npm run test:a11y         # pa11y-ci (axe, WCAG 2 AA) em / e /en/, inclusive no tema escuro
npm run test:lighthouse   # Lighthouse CI
```

## Onde editar o conteúdo

Todo o texto fica em arquivos TypeScript tipados, um por idioma, com o mesmo formato:

| Arquivo                    | O que tem                                                  |
| -------------------------- | ---------------------------------------------------------- |
| `src/app/content/model.ts` | o formato do conteúdo (interfaces)                         |
| `src/app/content/pt.ts`    | textos em português (`/`)                                  |
| `src/app/content/en.ts`    | textos em inglês (`/en/`)                                  |
| `src/app/content/site.ts`  | URL do site, e-mail, GitHub, LinkedIn e links dos projetos |

Os componentes só desenham o que vem desses arquivos: `src/app/home/` (página e seções), `src/app/layout/` (header, footer, tema) e `src/app/shared/` (SEO, animação de entrada, utilitários).

**Currículo:** os PDFs ficam em `public/cv/` (`igor-salgado-cv.pdf` e `igor-salgado-cv-en.pdf`). O `npm start` e o `npm run build` passam por `scripts/check-cv.mjs`, que confere quais existem e só mostra o botão "Baixar CV" no idioma cujo PDF está lá. Rodando `ng serve` ou `ng build` direto, o botão não aparece.

**SEO:** title, description, canonical, hreflang, Open Graph e Twitter card são definidos por idioma em `src/app/shared/seo.ts`. `public/sitemap.xml` e `public/robots.txt` vão junto no build. A imagem de compartilhamento `public/og.png` é gerada com `npm run og` (precisa do Playwright instalado).

## Deploy

`.github/workflows/deploy.yml` roda a cada push na `main` e também manualmente (**Actions → Deploy (GitHub Pages) → Run workflow**): instala as dependências, roda `npm run build` e publica `dist/portfolio/browser` no GitHub Pages. O build usa `baseHref` `/igorhsalgado-resume/`.

No repositório, **Settings → Pages → Source** precisa estar em **GitHub Actions**.

## CI

`.github/workflows/ci.yml` roda em todo pull request:

1. `npm run build`, que falha se o bundle passar dos budgets do `angular.json` (300 kB no bundle inicial)
2. html-validate no HTML gerado
3. lychee nos links internos (offline)
4. pa11y-ci com axe
5. Lighthouse CI (nota mínima de 0,9 em performance, boas práticas e SEO; 0,95 em acessibilidade)

O Dependabot (`.github/dependabot.yml`) abre PRs semanais de npm, com Angular agrupado, e de GitHub Actions.
