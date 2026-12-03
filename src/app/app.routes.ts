import { Routes } from '@angular/router';

/**
 * Rotas usadas só no prerender (servidor), para gerar / e /en/.
 * O navegador não carrega o Router: a página é escolhida pelo caminho da URL
 * (ver app.ts), o que deixa o bundle inicial bem menor. Navegar entre idiomas
 * é um link comum, servido pelo HTML pré-renderizado.
 */
export const prerenderRoutes: Routes = [
  { path: '', children: [] },
  { path: 'en', children: [] },
];
