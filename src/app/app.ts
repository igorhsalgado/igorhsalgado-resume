import { DOCUMENT, PlatformLocation, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject } from '@angular/core';
import { EN } from './content/en';
import { PT } from './content/pt';
import { Home } from './home/home';

/** /en, /en/ ou /en/index.html. */
const EN_PATH = /\/en(\/(index\.html)?)?$/;

@Component({
  selector: 'app-root',
  imports: [Home],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<app-home [content]="content" />',
})
export class App {
  private readonly location = inject(PlatformLocation);

  protected readonly content = {
    ...(this.isEnglish() ? EN : PT),
    base: this.location.getBaseHrefFromDOM() ?? '/',
  };

  /**
   * No navegador vale o idioma que o prerender gravou em <html lang>, que não
   * depende de como a URL foi escrita. No prerender, vale o caminho da rota.
   */
  private isEnglish(): boolean {
    if (isPlatformBrowser(inject(PLATFORM_ID))) {
      return inject(DOCUMENT).documentElement.lang === EN.htmlLang;
    }
    return EN_PATH.test(this.location.pathname);
  }
}
