<h1 align="center" style="font-weight: bold;">igorhsalgado-resume 💻</h1>

<p align="center">
 <a href="#tech">Tecnologias</a> •
 <a href="#started">Como rodar</a> •
 <a href="#colab">Colaboradores</a> •
 <a href="#contribute">Contribuir</a>
</p>

<p align="center">
    <b>Portfólio de Igor Hermann Salgado, desenvolvedor fullstack (.NET e Angular; Java, Go e PostgreSQL nos projetos). Site em Angular, pré-renderizado em HTML estático, em português e inglês.</b>
</p>

<h3 align="center">🌐 Site publicado: <a href="https://igorhsalgado.github.io/igorhsalgado-resume/">https://igorhsalgado.github.io/igorhsalgado-resume/</a></h3>

<p align="center">English: <a href="https://igorhsalgado.github.io/igorhsalgado-resume/en/">/en/</a></p>

<h2 id="tech">💻 Tecnologias</h2>

- [Angular](https://angular.dev) 22: componentes standalone, zoneless, signals
- Prerender estático no build (`outputMode: "static"`): `/` (pt-BR) e `/en/` (inglês) saem como HTML pronto, legível sem JavaScript; o JavaScript só cuida das interações (tema claro/escuro, copiar e-mail, menu no celular)
- Fontes Inter e JetBrains Mono self-hosted via [Fontsource](https://fontsource.org) (nenhuma requisição a terceiros em runtime)
- GitHub Actions + GitHub Pages

<h2 id="started">🚀 Como rodar</h2>

Precisa de Node.js 22.

```bash
git clone https://github.com/igorhsalgado/igorhsalgado-resume.git
cd igorhsalgado-resume
npm ci
npm start              # servidor de desenvolvimento em http://localhost:4200/igorhsalgado-resume/
```

Para conferir o build de produção como no GitHub Pages:

```bash
npm run build          # gera dist/portfolio/browser (HTML pré-renderizado + assets)
npm run serve:dist     # serve o build em http://localhost:4300/igorhsalgado-resume/
```

Com o `serve:dist` rodando, dá para repetir as checagens do CI:

```bash
npm run validate:html     # html-validate no HTML gerado
npm run test:a11y         # pa11y-ci (axe) em / e /en/
npm run test:lighthouse   # Lighthouse CI (performance, acessibilidade, boas práticas, SEO)
```

<h3>Conteúdo</h3>

Todo o texto do site fica em arquivos de dados tipados, um por idioma, com o mesmo modelo:

```text
src/app/content/model.ts   o formato do conteúdo (interfaces)
src/app/content/pt.ts      português (/)
src/app/content/en.ts      inglês (/en/)
```

Os componentes só desenham o que vem desses arquivos: Header (seletor PT|EN e tema) e Footer em `src/app/layout/`; Hero, About, ProjectCard, ExperienceTimeline, StackGroups e ContactBar em `src/app/home/`.

<h3>Currículo (botão "Baixar CV")</h3>

Coloque os PDFs em `public/cv/`:

- `public/cv/igor-salgado-cv.pdf` (português)
- `public/cv/igor-salgado-cv-en.pdf` (inglês)

O `npm run build` (e o `npm start`) confere quais arquivos existem (`scripts/check-cv.mjs`, que passa o resultado ao Angular com `--define`) e só mostra o botão no idioma cujo PDF está lá, para não publicar link quebrado. Rodando `ng build` ou `ng serve` direto, o botão não aparece.

<h3>SEO e imagem de compartilhamento</h3>

Title, description, canonical, hreflang (pt-BR, en, x-default), Open Graph e Twitter card são definidos por idioma no prerender (`src/app/shared/seo.ts`). `public/sitemap.xml` e `public/robots.txt` vão junto no build. A imagem `public/og.png` (1200x630) é gerada por `scripts/generate-og.cjs` com Playwright (`npm run og`, com o Playwright instalado).

<h3>Deploy e CI</h3>

- `.github/workflows/deploy.yml`: a cada push na `main` (ou manualmente em **Actions → Deploy (GitHub Pages) → Run workflow**), roda `npm ci` e `npm run build` e publica `dist/portfolio/browser` no GitHub Pages.
- `.github/workflows/ci.yml`: em pull requests, roda o build (com budgets de tamanho no `angular.json`), html-validate, lychee (links internos, offline), pa11y-ci e Lighthouse CI.
- `.github/dependabot.yml`: atualizações semanais de npm (Angular agrupado) e GitHub Actions.

Configuração necessária (uma vez só): **Settings → Pages → Build and deployment → Source: GitHub Actions**.

<h3>Estrutura</h3>

```text
src/app/
  app.ts                    raiz: escolhe o idioma e mostra a página
  app.config.ts             providers do navegador (hidratação)
  app.config.server.ts      providers do prerender
  app.routes.server.ts      rotas pré-renderizadas (/ e /en/)
  home/                     a página: home, hero, about, project-card,
                            experience-timeline, stack-groups, contact-bar
  layout/                   header, footer e theme (tema claro/escuro)
  shared/                   download-icon, seo e in-page-anchor
  content/                  model, pt, en, site (URLs e contatos) e cv-availability
src/styles.css       estilos globais
public/              arquivos copiados como estão (foto, favicon, og.png, sitemap, robots, cv/)
scripts/             check-cv, serve-dist e generate-og
```

<h2 id="colab">🤝 Colaboradores</h2>

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/igorhsalgado">
        <img src="https://avatars.githubusercontent.com/u/145609906?v=4" width="100px;" alt="Foto de Igor Hermann Salgado"/><br>
        <sub>
          <b>Igor Hermann Salgado</b>
        </sub>
      </a>
    </td>
  </tr>
</table>

<h2 id="contribute">📫 Contribuir</h2>

1. `git clone https://github.com/igorhsalgado/igorhsalgado-resume.git`
2. `git checkout -b feat/NOME`
3. Rode `npm run build` e, com `npm run serve:dist` no ar, `npm run validate:html` e `npm run test:a11y` antes de commitar (são as mesmas checagens do CI)
4. Abra um Pull Request explicando o que mudou; se houver mudança visual, inclua um print

<h3>Documentações que podem ajudar</h3>

[📝 Como criar um Pull Request](https://www.atlassian.com/br/git/tutorials/making-a-pull-request)

[💾 Padrão de commits](https://gist.github.com/joshbuchea/6f47e86d2510bce28f8e7f42ae84c716)
