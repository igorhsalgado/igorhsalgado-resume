<h1 align="center" style="font-weight: bold;">igorhsalgado-resume 💻</h1>

<p align="center">
 <a href="#trabalho">Trabalho C1</a> •
 <a href="#tech">Tecnologias</a> •
 <a href="#started">Como abrir</a> •
 <a href="#colab">Colaboradores</a> •
 <a href="#contribute">Contribuir</a>
</p>

<p align="center">
    <b>Portfólio de Igor Hermann Salgado, desenvolvedor fullstack (.NET e Angular; Go, Java e PostgreSQL nos projetos). Site de uma página feito só com HTML semântico, escrito à mão, sem CSS, sem JavaScript e sem build.</b>
</p>

<h3 align="center">🌐 Site publicado: <a href="https://igorhsalgado.github.io/igorhsalgado-resume/">https://igorhsalgado.github.io/igorhsalgado-resume/</a></h3>

<h2 id="trabalho">📋 Trabalho C1 — Portfólio Pessoal em HTML</h2>

| Critério | Como o projeto atende |
| --- | --- |
| Estrutura e validação | `site/index.html` com `<!doctype html>`, `lang="pt-BR"`, `charset`, `viewport`, `title` e `description`; validado no W3C Nu HTML Checker com 0 erros e 0 avisos. |
| Semântica | `header`, `nav`, `main`, `section`, `article`, `footer`, `figure`, `dl`, `table`, `address` e `time`; um único `h1`, sem pular níveis de título, `alt` na foto e link para pular ao conteúdo. |
| Conteúdo | Sobre, Experiência, Projetos, Formação, Stack, GitHub e Contato. |
| Versionamento | Histórico no Git com commits descritivos e mudanças feitas por Pull Request, com checagem automática no CI. |
| Publicação | GitHub Pages, publicado pelo workflow `deploy.yml` a cada push na `main`. |

<h2 id="layout">🧱 Estrutura da página</h2>

- Uma página só: cabeçalho com nome, foto e navegação; seções Sobre, Experiência, Projetos, Formação, Stack, GitHub e Contato; rodapé.
- Sem CSS e sem JavaScript: a página usa só a aparência padrão do navegador, e a organização vem da estrutura semântica do HTML.

<h2 id="tech">💻 Tecnologias</h2>

- HTML semântico (sem CSS e sem JavaScript)
- GitHub Actions + GitHub Pages

<h2 id="started">🚀 Como abrir</h2>

Não precisa instalar nada. Clone o repositório e abra `site/index.html` no navegador (duplo clique serve: a página usa só caminhos relativos e funciona direto do disco, via `file://`).

```bash
git clone https://github.com/igorhsalgado/igorhsalgado-resume.git
cd igorhsalgado-resume
```

Se preferir um servidor local, qualquer um serve, por exemplo `python3 -m http.server -d site 8080` e depois `http://localhost:8080`.

<h3>Dados congelados</h3>

Os dados vindos do GitHub (data do último push e estrelas dos cards, linguagens e total de repositórios da seção GitHub, e a foto, que é o avatar) estão **congelados em 21/10/2026**: estão escritos no HTML e em `site/img/`, e **não se atualizam sozinhos**. Para mudar qualquer texto, edite `site/index.html`.

A versão anterior do site gerava a página com React e buscava esses dados a cada build. Essa automação saiu nesta versão e deve voltar depois; o código antigo continua no histórico do git.

<h3>Deploy</h3>

O workflow `.github/workflows/deploy.yml` publica a pasta `site/` no GitHub Pages como ela está, sem build:

- a cada push na branch `main`;
- manualmente, em **Actions → Deploy (GitHub Pages) → Run workflow**.

Pull requests passam pelo `.github/workflows/ci.yml`, que roda `python3 .github/scripts/verificar_site.py site`: confere tags fechadas, ids repetidos, links internos (`#...`), arquivos locais citados no HTML, e falha se aparecer qualquer CSS ou JavaScript (arquivos `.css`/`.js`, `<style>`, `<script>`, `style=""` ou `<link rel="stylesheet">`). Dá para rodar o mesmo comando localmente (só precisa de Python 3).

Configuração necessária (uma vez só): **Settings → Pages → Build and deployment → Source: GitHub Actions**.

<h3>Estrutura</h3>

```text
site/index.html     a página inteira (todo o conteúdo está aqui)
site/favicon.svg    ícone da aba
site/img/           foto (avatar do GitHub em 144 e 288 px)
.github/workflows/  ci.yml (checagem em PRs) e deploy.yml (GitHub Pages)
.github/scripts/    verificar_site.py, a checagem usada no CI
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
3. Abra `site/index.html` no navegador para conferir, rode `python3 .github/scripts/verificar_site.py site` antes de commitar (é a mesma checagem do CI) e valide o HTML em [validator.w3.org/nu](https://validator.w3.org/nu/)
4. Abra um Pull Request explicando o que mudou; se houver mudança visual, inclua um print

<h3>Documentações que podem ajudar</h3>

[📝 Como criar um Pull Request](https://www.atlassian.com/br/git/tutorials/making-a-pull-request)

[💾 Padrão de commits](https://gist.github.com/joshbuchea/6f47e86d2510bce28f8e7f42ae84c716)
