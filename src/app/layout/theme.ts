import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, effect, inject, signal } from '@angular/core';

export type ColorScheme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

/**
 * Tema claro/escuro. Sem escolha salva, vale o prefers-color-scheme (só CSS).
 * A escolha do usuário vai para data-theme no <html> e para o localStorage.
 * Um script inline no index.html aplica o tema salvo antes da primeira pintura.
 */
@Injectable({ providedIn: 'root' })
export class Theme {
  private readonly doc = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /** Tema escolhido explicitamente; null = seguir o sistema. */
  readonly theme = signal<ColorScheme | null>(this.readStored());

  constructor() {
    effect(() => {
      const theme = this.theme();
      if (!this.isBrowser) return;
      const root = this.doc.documentElement;
      if (theme) root.dataset['theme'] = theme;
      else delete root.dataset['theme'];
      try {
        if (theme) localStorage.setItem(STORAGE_KEY, theme);
        else localStorage.removeItem(STORAGE_KEY);
      } catch {
        // localStorage indisponível (modo privado, bloqueado): o tema vale só nesta visita.
      }
    });
  }

  toggle(): void {
    this.theme.set(this.effectiveTheme() === 'dark' ? 'light' : 'dark');
  }

  private effectiveTheme(): ColorScheme {
    const explicit = this.theme();
    if (explicit) return explicit;
    const prefersDark = this.doc.defaultView?.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  private readStored(): ColorScheme | null {
    if (!this.isBrowser) return null;
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }
}
