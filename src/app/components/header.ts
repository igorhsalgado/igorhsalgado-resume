import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { SiteContent } from '../content/model';
import { ThemeService } from '../services/theme.service';

/** Cabeçalho fixo: marca, navegação (com menu no celular), seletor PT|EN e tema. */
@Component({
  selector: 'header[app-header]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'mast' },
  template: `
    @let c = content();
    <div class="wrap mast-in">
      <a class="brand" [href]="c.base + c.home">Igor Salgado</a>
      <nav
        class="nav"
        id="nav-principal"
        [class.open]="menuOpen()"
        [attr.aria-label]="c.ui.mainNavLabel"
      >
        @for (item of c.nav; track item.id) {
          <a [href]="c.base + c.home + '#' + item.id" (click)="menuOpen.set(false)">{{ item.label }}</a>
        }
      </nav>
      <div class="mast-right">
        <nav class="langsw" [attr.aria-label]="c.ui.languageNavLabel">
          @if (c.lang === 'pt') {
            <span aria-current="page">PT</span>
            <a [href]="c.base + 'en/'" hreflang="en" lang="en">EN</a>
          } @else {
            <a [href]="c.base" hreflang="pt-BR" lang="pt-BR">PT</a>
            <span aria-current="page">EN</span>
          }
        </nav>
        <button
          class="toggle js-only"
          type="button"
          [attr.aria-label]="c.ui.themeToggleLabel"
          (click)="theme.toggle()"
        >
          <span class="i-sun" aria-hidden="true">☀</span><span class="i-moon" aria-hidden="true">☾</span>
        </button>
        <button
          class="toggle menu-btn js-only"
          type="button"
          aria-controls="nav-principal"
          [attr.aria-expanded]="menuOpen()"
          [attr.aria-label]="c.ui.menuLabel"
          (click)="menuOpen.update((open) => !open)"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            @if (menuOpen()) {
              <path d="M4 4l8 8M12 4l-8 8" />
            } @else {
              <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
            }
          </svg>
        </button>
      </div>
    </div>
  `,
})
export class Header {
  readonly content = input.required<SiteContent>();
  protected readonly theme = inject(ThemeService);
  protected readonly menuOpen = signal(false);
}
