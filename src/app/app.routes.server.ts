import { Routes } from '@angular/router';
import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Rotas usadas só no prerender (servidor), para gerar / e /en/.
 * O navegador não carrega o Router: o idioma vem do <html lang> gravado no
 * prerender (ver app.ts), o que deixa o bundle inicial bem menor. Navegar
 * entre idiomas é um link comum, servido pelo HTML pré-renderizado.
 */
export const prerenderRoutes: Routes = [
  { path: '', children: [] },
  { path: 'en', children: [] },
];

/** Todas as rotas são pré-renderizadas no build (saída estática para o GitHub Pages). */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'en', renderMode: RenderMode.Prerender },
];
