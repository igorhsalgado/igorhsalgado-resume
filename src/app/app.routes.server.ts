import { RenderMode, ServerRoute } from '@angular/ssr';

/** Todas as rotas são pré-renderizadas no build (saída estática para o GitHub Pages). */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'en', renderMode: RenderMode.Prerender },
];
